<?php
/**
 * Database tables: one row per player per instance (entries), one row per finished attempt (attempts).
 */

defined( 'ABSPATH' ) || exit;

final class SDXG_DB {

	/** Only the first N counted attempts per player count towards the leaderboard (matches the game). */
	const COUNTED_ATTEMPTS = 3;

	public static function entries_table() {
		global $wpdb;
		return $wpdb->prefix . 'sdxg_entries';
	}

	public static function attempts_table() {
		global $wpdb;
		return $wpdb->prefix . 'sdxg_attempts';
	}

	public static function install() {
		global $wpdb;
		require_once ABSPATH . 'wp-admin/includes/upgrade.php';
		$charset = $wpdb->get_charset_collate();
		$e       = self::entries_table();
		$a       = self::attempts_table();

		dbDelta(
			"CREATE TABLE $e (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  instance varchar(40) NOT NULL,
  email varchar(190) NOT NULL,
  name varchar(120) NOT NULL DEFAULT '',
  job_title varchar(120) NOT NULL DEFAULT '',
  consent tinyint(1) NOT NULL DEFAULT 0,
  consent_text text NULL,
  consent_at datetime NULL,
  created_at datetime NOT NULL,
  updated_at datetime NOT NULL,
  PRIMARY KEY  (id),
  UNIQUE KEY instance_email (instance,email),
  KEY instance_consent (instance,consent)
) $charset;"
		);

		dbDelta(
			"CREATE TABLE $a (
  id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  entry_id bigint(20) unsigned NOT NULL,
  instance varchar(40) NOT NULL,
  attempt_no smallint(5) unsigned NOT NULL DEFAULT 0,
  counted tinyint(1) NOT NULL DEFAULT 0,
  total_seconds decimal(9,1) NOT NULL DEFAULT 0,
  globes text NULL,
  finished_at varchar(32) NOT NULL DEFAULT '',
  created_at datetime NOT NULL,
  PRIMARY KEY  (id),
  UNIQUE KEY entry_finished (entry_id,finished_at),
  KEY instance_counted (instance,counted)
) $charset;"
		);

		update_option( 'sdxg_db_version', SDXG_DB_VERSION, false );
	}

	/**
	 * Creates or updates a player's entry. Returns the entry id.
	 *
	 * @param array $p name, email, job_title, consent, consent_text.
	 */
	public static function upsert_entry( $instance, array $p ) {
		global $wpdb;
		$table = self::entries_table();
		$now   = current_time( 'mysql', true );
		$row   = $wpdb->get_row( $wpdb->prepare( "SELECT id, consent FROM $table WHERE instance = %s AND email = %s", $instance, $p['email'] ) );

		$data = array(
			'name'       => $p['name'],
			'job_title'  => $p['job_title'],
			'consent'    => $p['consent'] ? 1 : 0,
			'updated_at' => $now,
		);
		if ( $p['consent'] ) {
			$data['consent_text'] = $p['consent_text'];
			if ( ! $row || ! $row->consent ) {
				$data['consent_at'] = $now;
			}
		}

		if ( $row ) {
			$wpdb->update( $table, $data, array( 'id' => $row->id ) );
			return (int) $row->id;
		}

		$data['instance']   = $instance;
		$data['email']      = $p['email'];
		$data['created_at'] = $now;
		$ok                 = $wpdb->insert( $table, $data );
		if ( ! $ok ) {
			// Lost a race with a parallel insert for the same email.
			return (int) $wpdb->get_var( $wpdb->prepare( "SELECT id FROM $table WHERE instance = %s AND email = %s", $instance, $p['email'] ) );
		}
		return (int) $wpdb->insert_id;
	}

	/** Saves a finished attempt. Duplicates (same player, same finish time) are ignored. */
	public static function add_attempt( $instance, $entry_id, array $a ) {
		global $wpdb;
		$table = self::attempts_table();
		return (bool) $wpdb->query(
			$wpdb->prepare(
				"INSERT IGNORE INTO $table (entry_id, instance, attempt_no, counted, total_seconds, globes, finished_at, created_at) VALUES (%d, %s, %d, %d, %f, %s, %s, %s)",
				$entry_id,
				$instance,
				$a['attempt_no'],
				$a['counted'] ? 1 : 0,
				$a['total_seconds'],
				$a['globes'],
				$a['finished_at'],
				current_time( 'mysql', true )
			)
		);
	}

	/**
	 * Every entry of an instance with attempt stats. The best time only uses the first
	 * three counted attempts we received, so clearing the browser doesn't give extra goes.
	 */
	public static function entries_with_stats( $instance ) {
		global $wpdb;
		$e = self::entries_table();
		$a = self::attempts_table();

		$entries = $wpdb->get_results( $wpdb->prepare( "SELECT * FROM $e WHERE instance = %s ORDER BY created_at DESC, id DESC", $instance ), ARRAY_A );
		$tries   = $wpdb->get_results( $wpdb->prepare( "SELECT entry_id, counted, total_seconds, created_at FROM $a WHERE instance = %s ORDER BY id ASC", $instance ), ARRAY_A );

		$stats = array();
		foreach ( $tries as $t ) {
			$id = (int) $t['entry_id'];
			if ( ! isset( $stats[ $id ] ) ) {
				$stats[ $id ] = array(
					'attempts'      => 0,
					'counted'       => 0,
					'best'          => null,
					'best_at'       => null,
					'last_played'   => null,
				);
			}
			$s = &$stats[ $id ];
			++$s['attempts'];
			$s['last_played'] = $t['created_at'];
			if ( $t['counted'] && $s['counted'] < self::COUNTED_ATTEMPTS ) {
				++$s['counted'];
				$sec = (float) $t['total_seconds'];
				if ( null === $s['best'] || $sec < $s['best'] ) {
					$s['best']    = $sec;
					$s['best_at'] = $t['created_at'];
				}
			}
			unset( $s );
		}

		foreach ( $entries as &$row ) {
			$id                 = (int) $row['id'];
			$s                  = isset( $stats[ $id ] ) ? $stats[ $id ] : array( 'attempts' => 0, 'counted' => 0, 'best' => null, 'best_at' => null, 'last_played' => null );
			$row['attempts']    = $s['attempts'];
			$row['counted']     = $s['counted'];
			$row['best']        = $s['best'];
			$row['best_at']     = $s['best_at'];
			$row['last_played'] = $s['last_played'];
		}
		unset( $row );
		return $entries;
	}

	/** Opted-in players with a counted time, fastest first (ties go to whoever set it first). */
	public static function standings( $instance, $limit = 0 ) {
		$rows = array_filter(
			self::entries_with_stats( $instance ),
			function ( $r ) {
				return (int) $r['consent'] && null !== $r['best'];
			}
		);
		usort(
			$rows,
			function ( $x, $y ) {
				if ( $x['best'] === $y['best'] ) {
					return strcmp( (string) $x['best_at'], (string) $y['best_at'] );
				}
				return $x['best'] < $y['best'] ? -1 : 1;
			}
		);
		return $limit ? array_slice( $rows, 0, $limit ) : array_values( $rows );
	}

	public static function count_entries( $instance ) {
		global $wpdb;
		$e = self::entries_table();
		return (int) $wpdb->get_var( $wpdb->prepare( "SELECT COUNT(*) FROM $e WHERE instance = %s", $instance ) );
	}

	/** Same format as the game's own timer: m:ss.s */
	public static function fmt_time( $seconds ) {
		if ( null === $seconds ) {
			return '';
		}
		$s = max( 0, (float) $seconds );
		$m = (int) floor( $s / 60 );
		$r = $s - $m * 60;
		return $m . ':' . ( $r < 10 ? '0' : '' ) . number_format( $r, 1, '.', '' );
	}

	/** "Jane Smith" → "Jane S." for the public leaderboard. */
	public static function public_name( $name ) {
		$parts = preg_split( '/\s+/', trim( (string) $name ) );
		$first = isset( $parts[0] ) ? $parts[0] : '';
		$last  = count( $parts ) > 1 ? end( $parts ) : '';
		$out   = $first . ( '' !== $last ? ' ' . mb_strtoupper( mb_substr( $last, 0, 1 ) ) . '.' : '' );
		return mb_substr( $out, 0, 22 );
	}
}
