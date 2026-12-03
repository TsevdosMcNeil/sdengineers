<?php
/**
 * Serves the game page for each instance at its own URL. The uploaded file is sent as it is,
 * with two additions made on the way out:
 *  - the bridge script (and its settings) at the top of <head>,
 *  - three.js pointed at the copy bundled with this plugin instead of cdnjs.
 */

defined( 'ABSPATH' ) || exit;

final class SDXG_Frontend {

	const THREE_CDN = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';

	public static function init() {
		add_action( 'parse_request', array( __CLASS__, 'maybe_serve' ), 1 );
	}

	public static function maybe_serve( $wp ) {
		$slug = SDXG_Instances::find_by_path( $wp->request );
		if ( ! $slug ) {
			return;
		}
		$inst = SDXG_Instances::get( $slug );

		// Admin-only preview of any stored version: /<path>/?sdxg_preview=<version id>.
		$preview = isset( $_GET['sdxg_preview'] ) ? sanitize_text_field( wp_unslash( $_GET['sdxg_preview'] ) ) : '';
		if ( '' !== $preview ) {
			if ( ! current_user_can( 'manage_options' ) ) {
				auth_redirect();
			}
			$file = SDXG_Versions::path( $slug, $preview );
			if ( ! $file ) {
				wp_die( 'That game version could not be found.', 'Not found', array( 'response' => 404 ) );
			}
			nocache_headers();
			self::send_game( $slug, $inst, $file, $preview );
		}

		if ( ! SDXG_Instances::is_open( $inst ) ) {
			self::send_closed( $inst );
		}

		$file = $inst['active_version'] ? SDXG_Versions::path( $slug, $inst['active_version'] ) : '';
		if ( ! $file ) {
			self::send_placeholder( $inst );
		}
		self::send_game( $slug, $inst, $file, false );
	}

	public static function config( $slug, array $inst, $preview ) {
		return array(
			'instance'    => $slug,
			'rest'        => esc_url_raw( rest_url( 'sdxg/v1/' . $slug . '/' ) ),
			'leaderboard' => (bool) $inst['leaderboard'],
			'privacyNote' => SDXG_Instances::privacy_note_html( $inst ),
			// Previews have their own "Close preview" button instead.
			'exitUrl'     => ( $inst['exit_button'] && ! $preview ) ? esc_url_raw( $inst['exit_url'] ? $inst['exit_url'] : home_url( '/' ) ) : '',
			'preview'     => $preview ? self::preview_info( $slug, $inst, $preview ) : false,
		);
	}

	/** Details for the "you're looking at a preview" bar shown on preview pages. */
	private static function preview_info( $slug, array $inst, $version_id ) {
		$uploaded = '';
		foreach ( $inst['versions'] as $v ) {
			if ( $v['id'] === $version_id ) {
				$uploaded = wp_date( 'j M Y, H:i', (int) $v['uploaded_at'] );
			}
		}
		return array(
			'live'        => $inst['active_version'] === $version_id,
			'uploaded'    => $uploaded,
			'game'        => $inst['title'] ? $inst['title'] : $slug,
			'versionsUrl' => esc_url_raw( add_query_arg( array( 'page' => 'sdxg-versions', 'instance' => $slug ), admin_url( 'admin.php' ) ) ),
		);
	}

	/** Adds the bridge and the local three.js to the game HTML. The stored file is never changed. */
	public static function prepare_html( $html, $slug, array $inst, $preview ) {
		$cfg  = wp_json_encode( self::config( $slug, $inst, $preview ), JSON_HEX_TAG | JSON_HEX_AMP | JSON_UNESCAPED_SLASHES );
		$head = "\n" . '<script>window.SDXG_CONFIG=' . $cfg . ';</script>' . "\n"
			. '<script src="' . esc_url( SDXG_URL . 'assets/bridge.js?ver=' . SDXG_VERSION ) . '"></script>' . "\n";
		if ( $inst['noindex'] || $preview ) {
			$head .= '<meta name="robots" content="noindex, nofollow">' . "\n";
		}

		$count = 0;
		$html  = preg_replace( '/<head(\s[^>]*)?>/i', '$0' . str_replace( '$', '\$', $head ), $html, 1, $count );
		if ( ! $count ) {
			$html = $head . $html;
		}

		return str_replace( self::THREE_CDN, SDXG_URL . 'assets/vendor/three-r128.min.js', $html );
	}

	private static function send_game( $slug, array $inst, $file, $preview ) {
		$html = file_get_contents( $file );
		status_header( 200 );
		header( 'Content-Type: text/html; charset=utf-8' );
		if ( $inst['noindex'] || $preview ) {
			header( 'X-Robots-Tag: noindex, nofollow' );
		}
		echo self::prepare_html( $html, $slug, $inst, $preview ); // phpcs:ignore WordPress.Security.EscapeOutput -- the admin-uploaded game page.
		exit;
	}

	private static function send_closed( array $inst ) {
		status_header( 200 );
		self::simple_page( $inst, $inst['closed_title'], $inst['closed_message'] );
	}

	private static function send_placeholder( array $inst ) {
		status_header( 503 );
		header( 'Retry-After: 3600' );
		self::simple_page( $inst, 'Coming soon', 'The SD Christmas Village is being decorated. Please come back soon.' );
	}

	private static function simple_page( array $inst, $title, $message ) {
		header( 'Content-Type: text/html; charset=utf-8' );
		if ( $inst['noindex'] ) {
			header( 'X-Robots-Tag: noindex, nofollow' );
		}
		$logo = function_exists( 'get_site_icon_url' ) ? get_site_icon_url( 128 ) : '';
		?><!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<?php if ( $inst['noindex'] ) : ?><meta name="robots" content="noindex, nofollow"><?php endif; ?>
<title><?php echo esc_html( $title . ' | ' . get_bloginfo( 'name' ) ); ?></title>
<style>
html,body{margin:0;height:100%}
body{display:flex;align-items:center;justify-content:center;background:#8459E8;color:#45464B;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;padding:16px;box-sizing:border-box}
.card{background:#fff;border-radius:16px;max-width:520px;padding:40px 32px;text-align:center;box-shadow:0 20px 60px rgba(0,0,0,.18)}
h1{color:#8459E8;font-size:28px;margin:12px 0 12px}
p{font-size:17px;line-height:1.55;margin:0 0 20px}
a.btn{display:inline-block;background:#8459E8;color:#fff;text-decoration:none;border-radius:999px;padding:12px 24px;font-weight:600}
img{width:56px;height:56px}
</style>
</head>
<body>
<main class="card">
<?php if ( $logo ) : ?><img src="<?php echo esc_url( $logo ); ?>" alt=""><?php endif; ?>
<h1><?php echo esc_html( $title ); ?></h1>
<p><?php echo wp_kses_post( $message ); ?></p>
<a class="btn" href="<?php echo esc_url( home_url( '/' ) ); ?>">Visit our website</a>
</main>
</body>
</html>
		<?php
		exit;
	}
}
