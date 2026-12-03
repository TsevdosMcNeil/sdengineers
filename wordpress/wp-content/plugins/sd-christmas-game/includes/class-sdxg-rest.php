<?php
/**
 * Public endpoints the bridge script talks to:
 *   POST /wp-json/sdxg/v1/<instance>/player       player signed up (form submitted)
 *   POST /wp-json/sdxg/v1/<instance>/attempt      player finished an attempt
 *   GET  /wp-json/sdxg/v1/<instance>/leaderboard  top 10, in the shape the game expects
 *
 * There's no login, so the endpoints check the request comes from this site, validate every
 * field, and rate limit by IP. No nonce: the game page is cached by WP Engine, and a cached
 * nonce would expire and silently break saving.
 */

defined( 'ABSPATH' ) || exit;

final class SDXG_REST {

	const NS             = 'sdxg/v1';
	const RATE_LIMIT     = 120;  // Requests… (generous: a client's whole office may share one IP)
	const RATE_WINDOW    = 600;  // …per 10 minutes per IP and instance.
	const BOARD_CACHE_S  = 60;

	public static function init() {
		add_action( 'rest_api_init', array( __CLASS__, 'routes' ) );
	}

	public static function routes() {
		$instance = '(?P<instance>[a-z0-9-]{1,40})';
		register_rest_route(
			self::NS,
			'/' . $instance . '/player',
			array(
				'methods'             => 'POST',
				'callback'            => array( __CLASS__, 'player' ),
				'permission_callback' => '__return_true',
			)
		);
		register_rest_route(
			self::NS,
			'/' . $instance . '/attempt',
			array(
				'methods'             => 'POST',
				'callback'            => array( __CLASS__, 'attempt' ),
				'permission_callback' => '__return_true',
			)
		);
		register_rest_route(
			self::NS,
			'/' . $instance . '/leaderboard',
			array(
				'methods'             => 'GET',
				'callback'            => array( __CLASS__, 'leaderboard' ),
				'permission_callback' => '__return_true',
			)
		);
	}

	/** Shared checks for the two POST endpoints. Returns the instance array or a WP_Error. */
	private static function guard( WP_REST_Request $req ) {
		$slug = $req['instance'];
		$inst = SDXG_Instances::get( $slug );
		if ( ! $inst ) {
			return new WP_Error( 'sdxg_not_found', 'Unknown game.', array( 'status' => 404 ) );
		}

		$origin = $req->get_header( 'origin' );
		$origin = $origin ? $origin : $req->get_header( 'referer' );
		if ( $origin ) {
			$home_host = wp_parse_url( home_url(), PHP_URL_HOST );
			if ( strtolower( (string) wp_parse_url( $origin, PHP_URL_HOST ) ) !== strtolower( (string) $home_host ) ) {
				return new WP_Error( 'sdxg_origin', 'Not allowed.', array( 'status' => 403 ) );
			}
		}

		if ( ! SDXG_Instances::is_open( $inst ) ) {
			return new WP_Error( 'sdxg_closed', 'The game is closed.', array( 'status' => 403 ) );
		}

		$ip  = isset( $_SERVER['REMOTE_ADDR'] ) ? sanitize_text_field( wp_unslash( $_SERVER['REMOTE_ADDR'] ) ) : '';
		$key = 'sdxg_rl_' . md5( $slug . '|' . $ip );
		$hit = (int) get_transient( $key );
		if ( $hit >= self::RATE_LIMIT ) {
			return new WP_Error( 'sdxg_rate', 'Too many requests. Please try again later.', array( 'status' => 429 ) );
		}
		set_transient( $key, $hit + 1, self::RATE_WINDOW );

		return $inst;
	}

	/** Reads and validates the player fields. Returns an array or a WP_Error. */
	private static function player_fields( WP_REST_Request $req, array $inst ) {
		$email = sanitize_email( (string) $req->get_param( 'email' ) );
		$name  = sanitize_text_field( (string) $req->get_param( 'name' ) );
		$job   = sanitize_text_field( (string) $req->get_param( 'job' ) );

		if ( ! is_email( $email ) || strlen( $email ) > 190 ) {
			return new WP_Error( 'sdxg_email', 'A valid email address is required.', array( 'status' => 400 ) );
		}
		if ( '' === $name ) {
			return new WP_Error( 'sdxg_name', 'A name is required.', array( 'status' => 400 ) );
		}

		// Leaderboard consent only counts on instances that have a leaderboard.
		$consent = $inst['leaderboard'] && rest_sanitize_boolean( $req->get_param( 'consent' ) );

		return array(
			'email'        => strtolower( $email ),
			'name'         => mb_substr( $name, 0, 120 ),
			'job_title'    => mb_substr( $job, 0, 120 ),
			'consent'      => $consent,
			'consent_text' => mb_substr( sanitize_text_field( (string) $req->get_param( 'consent_text' ) ), 0, 1000 ),
		);
	}

	public static function player( WP_REST_Request $req ) {
		$inst = self::guard( $req );
		if ( is_wp_error( $inst ) ) {
			return $inst;
		}
		$p = self::player_fields( $req, $inst );
		if ( is_wp_error( $p ) ) {
			return $p;
		}
		SDXG_DB::upsert_entry( $req['instance'], $p );
		delete_transient( 'sdxg_board_' . $req['instance'] );
		return self::no_cache( new WP_REST_Response( array( 'ok' => true ), 200 ) );
	}

	public static function attempt( WP_REST_Request $req ) {
		$inst = self::guard( $req );
		if ( is_wp_error( $inst ) ) {
			return $inst;
		}
		$p = self::player_fields( $req, $inst );
		if ( is_wp_error( $p ) ) {
			return $p;
		}

		$total = (float) $req->get_param( 'total_seconds' );
		if ( $total <= 0 || $total > 86400 ) {
			return new WP_Error( 'sdxg_time', 'Invalid time.', array( 'status' => 400 ) );
		}

		$globes = $req->get_param( 'globes' );
		$clean  = array();
		if ( is_array( $globes ) ) {
			foreach ( array_slice( $globes, 0, 20, true ) as $k => $v ) {
				$clean[ substr( sanitize_key( $k ), 0, 30 ) ] = round( (float) $v, 1 );
			}
		}

		$finished = substr( preg_replace( '/[^0-9TZ:.+-]/', '', (string) $req->get_param( 'finished_at' ) ), 0, 32 );
		if ( '' === $finished ) {
			$finished = gmdate( 'Y-m-d\TH:i:s\Z' );
		}

		$entry_id = SDXG_DB::upsert_entry( $req['instance'], $p );
		SDXG_DB::add_attempt(
			$req['instance'],
			$entry_id,
			array(
				'attempt_no'    => min( 65535, max( 0, (int) $req->get_param( 'attempt' ) ) ),
				'counted'       => rest_sanitize_boolean( $req->get_param( 'counted' ) ),
				'total_seconds' => round( $total, 1 ),
				'globes'        => wp_json_encode( $clean ),
				'finished_at'   => $finished,
			)
		);
		delete_transient( 'sdxg_board_' . $req['instance'] );
		return self::no_cache( new WP_REST_Response( array( 'ok' => true ), 200 ) );
	}

	/** Top 10 in HubDB's response shape, so the game's existing leaderboard code can read it. */
	public static function leaderboard( WP_REST_Request $req ) {
		$slug = $req['instance'];
		$inst = SDXG_Instances::get( $slug );
		if ( ! $inst || ! $inst['leaderboard'] ) {
			return new WP_Error( 'sdxg_no_board', 'No leaderboard for this game.', array( 'status' => 404 ) );
		}

		$rows = get_transient( 'sdxg_board_' . $slug );
		if ( false === $rows ) {
			$rows = array();
			foreach ( SDXG_DB::standings( $slug, 10 ) as $i => $r ) {
				$rows[] = array(
					'values' => array(
						'rank' => $i + 1,
						'name' => SDXG_DB::public_name( $r['name'] ),
						'time' => SDXG_DB::fmt_time( $r['best'] ),
					),
				);
			}
			set_transient( 'sdxg_board_' . $slug, $rows, self::BOARD_CACHE_S );
		}
		return self::no_cache( new WP_REST_Response( array( 'results' => $rows ), 200 ) );
	}

	private static function no_cache( WP_REST_Response $res ) {
		$res->header( 'Cache-Control', 'no-store, max-age=0' );
		return $res;
	}
}
