<?php
/**
 * Plugin Name:       SD Christmas Game
 * Description:       Hosts the SD Christmas Village game, saves players' details to the site database, and shows a live leaderboard. Supports several game instances (e.g. public and clients), each with its own page, entries, CSV export and settings.
 * Version:           1.2.0
 * Author:            Pablo Rica
 * Author URI:        https://codigo.co.uk/team/pablo-rica
 * Requires at least: 6.0
 * Requires PHP:      7.4
 * Text Domain:       sd-christmas-game
 */

defined( 'ABSPATH' ) || exit;

define( 'SDXG_VERSION', '1.2.0' );
define( 'SDXG_DB_VERSION', '1' );
define( 'SDXG_FILE', __FILE__ );
define( 'SDXG_DIR', plugin_dir_path( __FILE__ ) );
define( 'SDXG_URL', plugin_dir_url( __FILE__ ) );

require_once SDXG_DIR . 'includes/class-sdxg-instances.php';
require_once SDXG_DIR . 'includes/class-sdxg-db.php';
require_once SDXG_DIR . 'includes/class-sdxg-versions.php';
require_once SDXG_DIR . 'includes/class-sdxg-frontend.php';
require_once SDXG_DIR . 'includes/class-sdxg-rest.php';
require_once SDXG_DIR . 'includes/class-sdxg-admin.php';

register_activation_hook( __FILE__, array( 'SDXG_Plugin', 'activate' ) );

final class SDXG_Plugin {

	public static function activate() {
		SDXG_DB::install();
		SDXG_Instances::seed_defaults();
		SDXG_Versions::ensure_storage();
	}

	public static function boot() {
		if ( get_option( 'sdxg_db_version' ) !== SDXG_DB_VERSION ) {
			SDXG_DB::install();
		}
		SDXG_Frontend::init();
		SDXG_REST::init();
		if ( is_admin() ) {
			SDXG_Admin::init();
		}
	}

	/** Purge WP Engine's page cache so a change (e.g. closing the game) shows straight away. */
	public static function purge_cache() {
		if ( class_exists( 'WpeCommon' ) ) {
			if ( method_exists( 'WpeCommon', 'purge_memcached' ) ) {
				WpeCommon::purge_memcached();
			}
			if ( method_exists( 'WpeCommon', 'purge_varnish_cache' ) ) {
				WpeCommon::purge_varnish_cache();
			}
		}
	}
}

add_action( 'plugins_loaded', array( 'SDXG_Plugin', 'boot' ) );
