<?php
/**
 * Game instances (e.g. "public" and "clients"). Each one has its own URL, entries,
 * leaderboard switch, opening state and game versions.
 */

defined( 'ABSPATH' ) || exit;

final class SDXG_Instances {

	const OPTION = 'sdxg_instances';

	public static function defaults() {
		return array(
			'title'          => '',
			'path'           => '',
			'leaderboard'    => 0,
			'status'         => 'open',
			'closes_at'      => '2026-12-31 23:59',
			'closed_title'   => 'The village is closed',
			'closed_message' => 'Thank you for playing. The SD Christmas Village closed at the end of the year, and we’ll announce the winner in early January.',
			'privacy_note'   => 'SD Engineers will use your details to run this game and to keep in touch with you. Read our <a href="{privacy_url}" target="_blank" rel="noopener">privacy policy</a>.',
			'noindex'        => 0,
			'exit_button'    => 1,
			'exit_url'       => '',
			'active_version' => '',
			'versions'       => array(),
		);
	}

	public static function all() {
		$list = get_option( self::OPTION, array() );
		if ( ! is_array( $list ) ) {
			return array();
		}
		foreach ( $list as $slug => $inst ) {
			$list[ $slug ] = wp_parse_args( (array) $inst, self::defaults() );
		}
		return $list;
	}

	public static function get( $slug ) {
		$all = self::all();
		return isset( $all[ $slug ] ) ? $all[ $slug ] : null;
	}

	public static function exists( $slug ) {
		return null !== self::get( $slug );
	}

	public static function save( $slug, array $data ) {
		$all          = self::all();
		$all[ $slug ] = wp_parse_args( $data, self::defaults() );
		update_option( self::OPTION, $all, false );
		SDXG_Plugin::purge_cache();
	}

	/** Seeds a public and a clients-only instance the first time the plugin is activated. */
	public static function seed_defaults() {
		if ( get_option( self::OPTION ) ) {
			return;
		}
		$public          = self::defaults();
		$public['title'] = 'Public';
		$public['path']  = 'christmas-village';

		$clients                = self::defaults();
		$clients['title']       = 'Clients';
		$clients['path']        = 'christmas-village-' . strtolower( wp_generate_password( 6, false, false ) );
		$clients['leaderboard'] = 1;
		$clients['noindex']     = 1;

		update_option(
			self::OPTION,
			array(
				'public'  => $public,
				'clients' => $clients,
			),
			false
		);
	}

	public static function sanitize_slug( $slug ) {
		return substr( preg_replace( '/[^a-z0-9-]/', '', strtolower( (string) $slug ) ), 0, 40 );
	}

	public static function sanitize_path( $path ) {
		$path = strtolower( trim( (string) $path ) );
		$path = preg_replace( '#[^a-z0-9/_-]#', '-', $path );
		$path = preg_replace( '#/+#', '/', $path );
		return trim( $path, '/-' );
	}

	/** Finds the instance whose path matches a request path (relative to the home URL). */
	public static function find_by_path( $request_path ) {
		$request_path = trim( strtolower( (string) $request_path ), '/' );
		if ( '' === $request_path ) {
			return null;
		}
		foreach ( self::all() as $slug => $inst ) {
			if ( '' !== $inst['path'] && $inst['path'] === $request_path ) {
				return $slug;
			}
		}
		return null;
	}

	public static function url( $slug ) {
		$inst = self::get( $slug );
		return $inst ? home_url( '/' . $inst['path'] . '/' ) : '';
	}

	public static function closes_at_ts( array $inst ) {
		if ( empty( $inst['closes_at'] ) ) {
			return null;
		}
		try {
			$dt = new DateTimeImmutable( $inst['closes_at'], wp_timezone() );
			return $dt->getTimestamp();
		} catch ( Exception $e ) {
			return null;
		}
	}

	/** Open = switched on and the closing time (if any) hasn't passed. */
	public static function is_open( array $inst ) {
		if ( 'open' !== $inst['status'] ) {
			return false;
		}
		$ts = self::closes_at_ts( $inst );
		return null === $ts || time() < $ts;
	}

	public static function privacy_note_html( array $inst ) {
		$url  = get_privacy_policy_url();
		$url  = $url ? $url : home_url( '/privacy-policy/' );
		$html = str_replace( '{privacy_url}', esc_url( $url ), (string) $inst['privacy_note'] );
		return wp_kses(
			$html,
			array(
				'a'      => array(
					'href'   => true,
					'target' => true,
					'rel'    => true,
				),
				'strong' => array(),
				'em'     => array(),
				'br'     => array(),
			)
		);
	}
}
