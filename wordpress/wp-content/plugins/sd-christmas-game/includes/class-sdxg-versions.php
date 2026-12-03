<?php
/**
 * Game versions: uploaded HTML files, stored untouched in wp-content/uploads/sdxg-games/<instance>/.
 * One version per instance is live; older ones stay for rollback.
 */

defined( 'ABSPATH' ) || exit;

final class SDXG_Versions {

	const MAX_BYTES = 20971520; // 20 MB.

	/** Things the plugin relies on. A file missing any of these is rejected. */
	public static function required_markers() {
		return array(
			'id="nameForm"'            => 'the sign-up form (id="nameForm")',
			'id="nameInput"'           => 'the name field (id="nameInput")',
			'id="emailInput"'          => 'the email field (id="emailInput")',
			'id="jobInput"'            => 'the job title field (id="jobInput")',
			'id="lbConsent"'           => 'the leaderboard checkbox (id="lbConsent")',
			"'sd-xmas-village:player'" => "the saved player details ('sd-xmas-village:player')",
			'attempts'                 => 'the saved attempts list',
		);
	}

	public static function base_dir() {
		$up = wp_upload_dir( null, false );
		return trailingslashit( $up['basedir'] ) . 'sdxg-games';
	}

	public static function dir( $instance ) {
		return self::base_dir() . '/' . SDXG_Instances::sanitize_slug( $instance );
	}

	public static function ensure_storage( $instance = '' ) {
		$dirs = array( self::base_dir() );
		if ( $instance ) {
			$dirs[] = self::dir( $instance );
		}
		foreach ( $dirs as $d ) {
			if ( ! is_dir( $d ) ) {
				wp_mkdir_p( $d );
			}
			if ( ! file_exists( $d . '/index.php' ) ) {
				file_put_contents( $d . '/index.php', "<?php\n// Silence is golden.\n" );
			}
			if ( ! file_exists( $d . '/.htaccess' ) ) {
				file_put_contents( $d . '/.htaccess', "Require all denied\n" );
			}
		}
	}

	/**
	 * Checks an uploaded game file.
	 *
	 * @return array{errors: string[], warnings: string[]}
	 */
	public static function validate( $html, array $inst ) {
		$errors   = array();
		$warnings = array();

		if ( false === stripos( $html, '<html' ) || false === stripos( $html, '<head' ) ) {
			$errors[] = 'This doesn’t look like a complete HTML page (no <html> or <head> tag).';
		}
		foreach ( self::required_markers() as $needle => $label ) {
			if ( false === strpos( $html, $needle ) ) {
				$errors[] = 'Missing ' . $label . '. The plugin needs it to save players’ details.';
			}
		}
		if ( ! empty( $inst['leaderboard'] ) && false === strpos( $html, 'api.hubapi.com/cms/v3/hubdb' ) ) {
			$warnings[] = 'The leaderboard request was not found, so the live leaderboard won’t fill in for this version.';
		}
		if ( preg_match( '#three\.js/(r\d+)/three\.min\.js#', $html, $m ) && 'r128' !== $m[1] ) {
			$warnings[] = 'This version uses three.js ' . $m[1] . ', which isn’t bundled with the plugin, so it will load from cdnjs.';
		}
		return compact( 'errors', 'warnings' );
	}

	/**
	 * Stores a validated upload and records it on the instance.
	 *
	 * @return string|WP_Error Version id.
	 */
	public static function store( $instance, $html, $original_name ) {
		self::ensure_storage( $instance );
		$id   = gmdate( 'Ymd-His' ) . '-' . strtolower( wp_generate_password( 8, false, false ) );
		$path = self::dir( $instance ) . '/' . $id . '.html';
		if ( false === file_put_contents( $path, $html ) ) {
			return new WP_Error( 'sdxg_write', 'Couldn’t save the file to the uploads folder.' );
		}
		$inst               = SDXG_Instances::get( $instance );
		$inst['versions'][] = array(
			'id'          => $id,
			'name'        => sanitize_file_name( $original_name ),
			'size'        => strlen( $html ),
			'sha1'        => sha1( $html ),
			'uploaded_at' => time(),
			'uploaded_by' => get_current_user_id(),
		);
		SDXG_Instances::save( $instance, $inst );
		return $id;
	}

	public static function path( $instance, $id ) {
		if ( ! preg_match( '/^[0-9]{8}-[0-9]{6}-[a-z0-9]{8}$/', (string) $id ) ) {
			return '';
		}
		$p = self::dir( $instance ) . '/' . $id . '.html';
		return file_exists( $p ) ? $p : '';
	}

	public static function has( array $inst, $id ) {
		foreach ( $inst['versions'] as $v ) {
			if ( $v['id'] === $id ) {
				return true;
			}
		}
		return false;
	}

	public static function activate( $instance, $id ) {
		$inst = SDXG_Instances::get( $instance );
		if ( ! $inst || ! self::has( $inst, $id ) || ! self::path( $instance, $id ) ) {
			return false;
		}
		$inst['active_version'] = $id;
		SDXG_Instances::save( $instance, $inst );
		return true;
	}

	public static function delete( $instance, $id ) {
		$inst = SDXG_Instances::get( $instance );
		if ( ! $inst || $inst['active_version'] === $id ) {
			return false;
		}
		$p = self::path( $instance, $id );
		if ( $p ) {
			wp_delete_file( $p );
		}
		$inst['versions'] = array_values(
			array_filter(
				$inst['versions'],
				function ( $v ) use ( $id ) {
					return $v['id'] !== $id;
				}
			)
		);
		SDXG_Instances::save( $instance, $inst );
		return true;
	}
}
