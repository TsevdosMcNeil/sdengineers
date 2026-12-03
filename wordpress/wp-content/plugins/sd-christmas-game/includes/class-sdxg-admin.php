<?php
/**
 * wp-admin screens:
 *  - Christmas game → Entries   (Editors and Admins): entries per instance, standings, Download CSV.
 *  - Christmas game → Games     (Admins): instance settings (URL, leaderboard, open/closed, notices).
 *  - Christmas game → Versions  (Admins): upload a new game file, preview, publish, roll back.
 */

defined( 'ABSPATH' ) || exit;

final class SDXG_Admin {

	const CAP_ENTRIES = 'edit_others_pages'; // Editors and Administrators.
	const CAP_MANAGE  = 'manage_options';    // Administrators only (uploads can run any script).

	public static function init() {
		add_action( 'admin_menu', array( __CLASS__, 'menu' ) );
		add_action( 'admin_post_sdxg_csv', array( __CLASS__, 'download_csv' ) );
		add_action( 'admin_post_sdxg_save_instance', array( __CLASS__, 'save_instance' ) );
		add_action( 'admin_post_sdxg_upload', array( __CLASS__, 'upload' ) );
		add_action( 'admin_post_sdxg_version', array( __CLASS__, 'version_action' ) );
	}

	public static function menu() {
		add_menu_page( 'Christmas game', 'Christmas game', self::CAP_ENTRIES, 'sdxg', array( __CLASS__, 'page_entries' ), 'dashicons-games', 58 );
		add_submenu_page( 'sdxg', 'Christmas game entries', 'Entries', self::CAP_ENTRIES, 'sdxg', array( __CLASS__, 'page_entries' ) );
		add_submenu_page( 'sdxg', 'Christmas game settings', 'Games', self::CAP_MANAGE, 'sdxg-games', array( __CLASS__, 'page_games' ) );
		add_submenu_page( 'sdxg', 'Christmas game versions', 'Versions', self::CAP_MANAGE, 'sdxg-versions', array( __CLASS__, 'page_versions' ) );
	}

	/* ------------------------------------------------------------------ helpers */

	private static function current_instance() {
		$all  = SDXG_Instances::all();
		$slug = isset( $_GET['instance'] ) ? SDXG_Instances::sanitize_slug( wp_unslash( $_GET['instance'] ) ) : '';
		if ( isset( $all[ $slug ] ) ) {
			return $slug;
		}
		$keys = array_keys( $all );
		return $keys ? $keys[0] : '';
	}

	private static function tabs( $page, $current, $extra = array() ) {
		echo '<h2 class="nav-tab-wrapper">';
		foreach ( SDXG_Instances::all() as $slug => $inst ) {
			$url = add_query_arg( array( 'page' => $page, 'instance' => $slug ), admin_url( 'admin.php' ) );
			printf(
				'<a href="%s" class="nav-tab%s">%s</a>',
				esc_url( $url ),
				$slug === $current ? ' nav-tab-active' : '',
				esc_html( $inst['title'] ? $inst['title'] : $slug )
			);
		}
		foreach ( $extra as $key => $label ) {
			$url = add_query_arg( array( 'page' => $page, 'instance' => $key ), admin_url( 'admin.php' ) );
			printf( '<a href="%s" class="nav-tab%s">%s</a>', esc_url( $url ), $key === $current ? ' nav-tab-active' : '', esc_html( $label ) );
		}
		echo '</h2>';
	}

	private static function notices() {
		$map = array(
			'saved'      => array( 'success', 'Settings saved.' ),
			'created'    => array( 'success', 'Game created.' ),
			'uploaded'   => array( 'success', 'Version uploaded. Preview it, then click Publish to make it live.' ),
			'published'  => array( 'success', 'Version uploaded and published.' ),
			'activated'  => array( 'success', 'That version is now live.' ),
			'deleted'    => array( 'success', 'Version deleted.' ),
			'path_taken' => array( 'error', 'That URL is already used by another game.' ),
			'bad_slug'   => array( 'error', 'Please give the new game an ID using lowercase letters, numbers and dashes, not used by another game.' ),
			'no_path'    => array( 'error', 'Please give the game a URL.' ),
			'error'      => array( 'error', 'Something went wrong. Please try again.' ),
		);
		$key = isset( $_GET['sdxg_msg'] ) ? sanitize_key( $_GET['sdxg_msg'] ) : '';
		if ( isset( $map[ $key ] ) ) {
			printf( '<div class="notice notice-%s is-dismissible"><p>%s</p></div>', esc_attr( $map[ $key ][0] ), esc_html( $map[ $key ][1] ) );
		}
		$flash = get_transient( 'sdxg_flash_' . get_current_user_id() );
		if ( $flash ) {
			delete_transient( 'sdxg_flash_' . get_current_user_id() );
			foreach ( (array) $flash as $f ) {
				printf( '<div class="notice notice-%s"><p>%s</p></div>', esc_attr( $f[0] ), esc_html( $f[1] ) );
			}
		}
	}

	private static function flash( array $messages ) {
		set_transient( 'sdxg_flash_' . get_current_user_id(), $messages, 300 );
	}

	private static function back( $page, $instance, $msg ) {
		wp_safe_redirect(
			add_query_arg(
				array(
					'page'     => $page,
					'instance' => $instance,
					'sdxg_msg' => $msg,
				),
				admin_url( 'admin.php' )
			)
		);
		exit;
	}

	private static function local_date( $mysql_gmt ) {
		if ( ! $mysql_gmt ) {
			return '';
		}
		return get_date_from_gmt( $mysql_gmt, 'j M Y, H:i' );
	}

	private static function status_label( array $inst ) {
		if ( SDXG_Instances::is_open( $inst ) ) {
			$ts = SDXG_Instances::closes_at_ts( $inst );
			return $ts ? 'Open until ' . wp_date( 'j M Y, H:i', $ts ) : 'Open';
		}
		return 'Closed';
	}

	/* ------------------------------------------------------------------ entries */

	public static function page_entries() {
		$slug = self::current_instance();
		echo '<div class="wrap"><h1>Christmas game entries</h1>';
		self::notices();
		if ( ! $slug ) {
			echo '<p>No games set up yet.</p></div>';
			return;
		}
		self::tabs( 'sdxg', $slug );
		$inst    = SDXG_Instances::get( $slug );
		$entries = SDXG_DB::entries_with_stats( $slug );
		$csv     = wp_nonce_url( admin_url( 'admin-post.php?action=sdxg_csv&instance=' . $slug ), 'sdxg_csv_' . $slug );

		printf(
			'<p><strong>%d</strong> %s &middot; %s &middot; <a href="%s" target="_blank" rel="noopener">%s</a></p>',
			count( $entries ),
			1 === count( $entries ) ? 'player' : 'players',
			esc_html( self::status_label( $inst ) ),
			esc_url( SDXG_Instances::url( $slug ) ),
			esc_html( SDXG_Instances::url( $slug ) )
		);
		printf( '<p><a class="button button-primary" href="%s">Download CSV</a></p>', esc_url( $csv ) );

		if ( $inst['leaderboard'] ) {
			$top = SDXG_DB::standings( $slug, 10 );
			echo '<h2>Leaderboard</h2><p class="description">Players who ticked the leaderboard box, by their best time across their first three counted attempts. Players see first name and surname initial only.</p>';
			if ( ! $top ) {
				echo '<p>No times yet.</p>';
			} else {
				echo '<table class="widefat striped" style="max-width:900px"><thead><tr><th>#</th><th>Name</th><th>Email</th><th>Job title</th><th>Best time</th><th>Set on</th></tr></thead><tbody>';
				foreach ( $top as $i => $r ) {
					printf(
						'<tr><td>%d</td><td>%s</td><td>%s</td><td>%s</td><td><strong>%s</strong></td><td>%s</td></tr>',
						$i + 1,
						esc_html( $r['name'] ),
						esc_html( $r['email'] ),
						esc_html( $r['job_title'] ),
						esc_html( SDXG_DB::fmt_time( $r['best'] ) ),
						esc_html( self::local_date( $r['best_at'] ) )
					);
				}
				echo '</tbody></table>';
			}
		}

		echo '<h2>All players</h2>';
		if ( ! $entries ) {
			echo '<p>No one has played yet.</p></div>';
			return;
		}
		$cols = array( 'Name', 'Email', 'Job title' );
		if ( $inst['leaderboard'] ) {
			$cols[] = 'Leaderboard';
		}
		$cols = array_merge( $cols, array( 'Attempts', 'Best time', 'Signed up', 'Last played' ) );
		echo '<table class="widefat striped"><thead><tr>';
		foreach ( $cols as $c ) {
			echo '<th>' . esc_html( $c ) . '</th>';
		}
		echo '</tr></thead><tbody>';
		foreach ( $entries as $r ) {
			echo '<tr>';
			echo '<td>' . esc_html( $r['name'] ) . '</td>';
			echo '<td>' . esc_html( $r['email'] ) . '</td>';
			echo '<td>' . esc_html( $r['job_title'] ) . '</td>';
			if ( $inst['leaderboard'] ) {
				echo '<td>' . ( $r['consent'] ? 'Yes' : 'No' ) . '</td>';
			}
			echo '<td>' . (int) $r['attempts'] . '</td>';
			echo '<td>' . esc_html( SDXG_DB::fmt_time( $r['best'] ) ) . '</td>';
			echo '<td>' . esc_html( self::local_date( $r['created_at'] ) ) . '</td>';
			echo '<td>' . esc_html( self::local_date( $r['last_played'] ) ) . '</td>';
			echo '</tr>';
		}
		echo '</tbody></table></div>';
	}

	public static function download_csv() {
		$slug = isset( $_GET['instance'] ) ? SDXG_Instances::sanitize_slug( wp_unslash( $_GET['instance'] ) ) : '';
		if ( ! current_user_can( self::CAP_ENTRIES ) || ! check_admin_referer( 'sdxg_csv_' . $slug ) || ! SDXG_Instances::exists( $slug ) ) {
			wp_die( 'Sorry, you can’t download this.', 403 );
		}
		$inst    = SDXG_Instances::get( $slug );
		$entries = SDXG_DB::entries_with_stats( $slug );
		$rank    = array();
		if ( $inst['leaderboard'] ) {
			foreach ( SDXG_DB::standings( $slug ) as $i => $r ) {
				$rank[ (int) $r['id'] ] = $i + 1;
			}
		}

		$file = sanitize_file_name( 'christmas-game-' . $slug . '-' . wp_date( 'Y-m-d' ) . '.csv' );
		nocache_headers();
		header( 'Content-Type: text/csv; charset=utf-8' );
		header( 'Content-Disposition: attachment; filename="' . $file . '"' );

		$out = fopen( 'php://output', 'w' );
		fwrite( $out, "\xEF\xBB\xBF" ); // UTF-8 BOM so Excel shows accents correctly.
		$head = array( 'Game', 'Full name', 'First name', 'Last name', 'Email', 'Job title', 'Leaderboard consent', 'Consent wording', 'Consent given at', 'Attempts', 'Counted attempts', 'Best time', 'Best time (seconds)', 'Leaderboard rank', 'Signed up', 'Last played' );
		fputcsv( $out, $head );
		foreach ( $entries as $r ) {
			$parts = preg_split( '/\s+/', trim( $r['name'] ), 2 );
			fputcsv(
				$out,
				array_map(
					array( __CLASS__, 'csv_cell' ),
					array(
						$inst['title'] ? $inst['title'] : $slug,
						$r['name'],
						isset( $parts[0] ) ? $parts[0] : '',
						isset( $parts[1] ) ? $parts[1] : '',
						$r['email'],
						$r['job_title'],
						$r['consent'] ? 'Yes' : 'No',
						$r['consent'] ? $r['consent_text'] : '',
						$r['consent'] ? self::local_date( $r['consent_at'] ) : '',
						$r['attempts'],
						$r['counted'],
						SDXG_DB::fmt_time( $r['best'] ),
						null === $r['best'] ? '' : $r['best'],
						isset( $rank[ (int) $r['id'] ] ) ? $rank[ (int) $r['id'] ] : '',
						self::local_date( $r['created_at'] ),
						self::local_date( $r['last_played'] ),
					)
				)
			);
		}
		fclose( $out );
		exit;
	}

	/** Stops spreadsheet apps from running a cell as a formula. */
	public static function csv_cell( $v ) {
		$v = (string) $v;
		return ( '' !== $v && in_array( $v[0], array( '=', '+', '-', '@', "\t", "\r" ), true ) ) ? "'" . $v : $v;
	}

	/* ------------------------------------------------------------------ games (instances) */

	public static function page_games() {
		$slug = self::current_instance();
		if ( isset( $_GET['instance'] ) && '_new' === $_GET['instance'] ) {
			$slug = '_new';
		}
		echo '<div class="wrap"><h1>Christmas game settings</h1>';
		self::notices();
		echo '<p>Each game has its own web address, players, leaderboard and CSV. Changes clear the WP Engine page cache so they show straight away.</p>';
		self::tabs( 'sdxg-games', $slug, array( '_new' => '+ Add a game' ) );

		$is_new = '_new' === $slug;
		$inst   = $is_new ? SDXG_Instances::defaults() : SDXG_Instances::get( $slug );
		?>
		<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
			<input type="hidden" name="action" value="sdxg_save_instance">
			<?php wp_nonce_field( 'sdxg_save_instance' ); ?>
			<table class="form-table" role="presentation">
				<?php if ( $is_new ) : ?>
				<input type="hidden" name="is_new" value="1">
				<tr><th scope="row"><label for="sdxg_slug">Game ID</label></th>
					<td><input name="slug" id="sdxg_slug" class="regular-text" required pattern="[a-z0-9-]+" placeholder="e.g. clients-2027">
					<p class="description">Lowercase letters, numbers and dashes. Used to keep this game’s players separate. It can’t be changed later.</p></td></tr>
				<?php else : ?>
				<input type="hidden" name="slug" value="<?php echo esc_attr( $slug ); ?>">
				<tr><th scope="row">Status</th><td><strong><?php echo esc_html( self::status_label( $inst ) ); ?></strong> &middot; <?php echo (int) SDXG_DB::count_entries( $slug ); ?> players</td></tr>
				<?php endif; ?>
				<tr><th scope="row"><label for="sdxg_title">Name</label></th>
					<td><input name="title" id="sdxg_title" class="regular-text" value="<?php echo esc_attr( $inst['title'] ); ?>" required>
					<p class="description">Only shown in wp-admin and the CSV, e.g. “Public” or “Clients”.</p></td></tr>
				<tr><th scope="row"><label for="sdxg_path">Web address</label></th>
					<td><code><?php echo esc_html( home_url( '/' ) ); ?></code><input name="path" id="sdxg_path" class="regular-text" value="<?php echo esc_attr( $inst['path'] ); ?>" required>
					<?php if ( ! $is_new ) : ?><p><a href="<?php echo esc_url( SDXG_Instances::url( $slug ) ); ?>" target="_blank" rel="noopener">Open the game</a></p><?php endif; ?>
					<p class="description">For an unlisted game, add a random ending (e.g. christmas-village-k7x92f) and tick “Hide from search engines”.</p></td></tr>
				<tr><th scope="row">Leaderboard</th>
					<td><label><input type="checkbox" name="leaderboard" value="1" <?php checked( $inst['leaderboard'] ); ?>> Show the live leaderboard and the “add me to the leaderboard” box</label>
					<p class="description">When off, the leaderboard box is hidden on the sign-up form and the board in the village says “Leaderboard opens soon”.</p></td></tr>
				<tr><th scope="row">Exit button</th>
					<td><label><input type="checkbox" name="exit_button" value="1" <?php checked( $inst['exit_button'] ); ?>> Show an “X” in the top-right corner so players can leave the game</label>
					<p><label for="sdxg_exit_url">Takes players to</label><br><input type="url" name="exit_url" id="sdxg_exit_url" class="regular-text" value="<?php echo esc_attr( $inst['exit_url'] ); ?>" placeholder="<?php echo esc_attr( home_url( '/' ) ); ?>"></p>
					<p class="description">Leave empty to go to the home page.</p></td></tr>
				<tr><th scope="row">Search engines</th>
					<td><label><input type="checkbox" name="noindex" value="1" <?php checked( $inst['noindex'] ); ?>> Hide from search engines</label></td></tr>
				<tr><th scope="row">Open or closed</th>
					<td><label><input type="radio" name="status" value="open" <?php checked( 'open', $inst['status'] ); ?>> Open</label>&nbsp;&nbsp;
					<label><input type="radio" name="status" value="closed" <?php checked( 'closed', $inst['status'] ); ?>> Closed</label></td></tr>
				<tr><th scope="row"><label for="sdxg_closes">Closes automatically at</label></th>
					<td><input type="datetime-local" name="closes_at" id="sdxg_closes" value="<?php echo esc_attr( str_replace( ' ', 'T', $inst['closes_at'] ) ); ?>">
					<p class="description">Site time (<?php echo esc_html( wp_timezone_string() ); ?>). Leave empty to stay open until you close it.</p></td></tr>
				<tr><th scope="row"><label for="sdxg_ctitle">Closed page heading</label></th>
					<td><input name="closed_title" id="sdxg_ctitle" class="regular-text" value="<?php echo esc_attr( $inst['closed_title'] ); ?>"></td></tr>
				<tr><th scope="row"><label for="sdxg_cmsg">Closed page message</label></th>
					<td><textarea name="closed_message" id="sdxg_cmsg" rows="3" class="large-text"><?php echo esc_textarea( $inst['closed_message'] ); ?></textarea></td></tr>
				<tr><th scope="row"><label for="sdxg_privacy">Privacy notice</label></th>
					<td><textarea name="privacy_note" id="sdxg_privacy" rows="3" class="large-text"><?php echo esc_textarea( $inst['privacy_note'] ); ?></textarea>
					<p class="description">Shown under the sign-up form. <code>{privacy_url}</code> becomes the site’s privacy policy link. Links, bold and italics are allowed.</p></td></tr>
			</table>
			<?php submit_button( $is_new ? 'Create game' : 'Save settings' ); ?>
		</form>
		</div>
		<?php
	}

	public static function save_instance() {
		if ( ! current_user_can( self::CAP_MANAGE ) || ! check_admin_referer( 'sdxg_save_instance' ) ) {
			wp_die( 'Sorry, you can’t do that.', 403 );
		}
		$slug   = SDXG_Instances::sanitize_slug( isset( $_POST['slug'] ) ? wp_unslash( $_POST['slug'] ) : '' );
		$exists = SDXG_Instances::exists( $slug );
		$is_new = ! empty( $_POST['is_new'] );

		if ( '' === $slug || '_new' === $slug || ( $is_new && $exists ) ) {
			self::back( 'sdxg-games', '_new', 'bad_slug' );
		}
		$path = SDXG_Instances::sanitize_path( isset( $_POST['path'] ) ? wp_unslash( $_POST['path'] ) : '' );
		if ( '' === $path ) {
			self::back( 'sdxg-games', $exists ? $slug : '_new', 'no_path' );
		}
		$owner = SDXG_Instances::find_by_path( $path );
		if ( $owner && $owner !== $slug ) {
			self::back( 'sdxg-games', $exists ? $slug : '_new', 'path_taken' );
		}

		$inst   = $exists ? SDXG_Instances::get( $slug ) : SDXG_Instances::defaults();
		$closes = isset( $_POST['closes_at'] ) ? sanitize_text_field( wp_unslash( $_POST['closes_at'] ) ) : '';
		$closes = preg_match( '/^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}/', $closes ) ? substr( str_replace( 'T', ' ', $closes ), 0, 16 ) : '';

		$inst['title']          = sanitize_text_field( wp_unslash( isset( $_POST['title'] ) ? $_POST['title'] : '' ) );
		$inst['path']           = $path;
		$inst['leaderboard']    = empty( $_POST['leaderboard'] ) ? 0 : 1;
		$inst['noindex']        = empty( $_POST['noindex'] ) ? 0 : 1;
		$inst['exit_button']    = empty( $_POST['exit_button'] ) ? 0 : 1;
		$inst['exit_url']       = esc_url_raw( wp_unslash( isset( $_POST['exit_url'] ) ? $_POST['exit_url'] : '' ) );
		$inst['status']         = ( isset( $_POST['status'] ) && 'closed' === $_POST['status'] ) ? 'closed' : 'open';
		$inst['closes_at']      = $closes;
		$inst['closed_title']   = sanitize_text_field( wp_unslash( isset( $_POST['closed_title'] ) ? $_POST['closed_title'] : '' ) );
		$inst['closed_message'] = wp_kses_post( wp_unslash( isset( $_POST['closed_message'] ) ? $_POST['closed_message'] : '' ) );
		$inst['privacy_note']   = wp_kses_post( wp_unslash( isset( $_POST['privacy_note'] ) ? $_POST['privacy_note'] : '' ) );

		SDXG_Instances::save( $slug, $inst );
		delete_transient( 'sdxg_board_' . $slug );

		if ( get_page_by_path( $path ) ) {
			self::flash( array( array( 'warning', 'A WordPress page also uses this address. The game will be shown instead of that page.' ) ) );
		}
		self::back( 'sdxg-games', $slug, $exists ? 'saved' : 'created' );
	}

	/* ------------------------------------------------------------------ versions */

	public static function page_versions() {
		$slug = self::current_instance();
		echo '<div class="wrap"><h1>Christmas game versions</h1>';
		self::notices();
		if ( ! $slug ) {
			echo '<p>No games set up yet.</p></div>';
			return;
		}
		self::tabs( 'sdxg-versions', $slug );
		$inst = SDXG_Instances::get( $slug );
		?>
		<h2>Upload a new version</h2>
		<p>Upload the game’s HTML file, as downloaded from Claude. It’s stored unchanged. New versions must keep the sign-up form (full name, work email, job title and the leaderboard checkbox), or the upload is refused, so a new version can’t silently stop collecting details.</p>
		<p><strong>Only upload files you trust.</strong> The page runs on sd-engineers.com, so its scripts run with the site’s address.</p>
		<form method="post" enctype="multipart/form-data" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
			<input type="hidden" name="action" value="sdxg_upload">
			<input type="hidden" name="instance" value="<?php echo esc_attr( $slug ); ?>">
			<?php wp_nonce_field( 'sdxg_upload_' . $slug ); ?>
			<p><input type="file" name="game" accept=".html,.htm,text/html" required></p>
			<p><label><input type="checkbox" name="publish" value="1"> Publish straight away (otherwise preview it first)</label></p>
			<?php submit_button( 'Upload', 'primary', 'submit', false ); ?>
		</form>

		<h2>Versions</h2>
		<?php
		$versions = array_reverse( $inst['versions'] );
		if ( ! $versions ) {
			echo '<p>No versions uploaded yet. Until one is published, the game page says “Coming soon”.</p></div>';
			return;
		}
		echo '<table class="widefat striped" style="max-width:1000px"><thead><tr><th>Uploaded</th><th>File</th><th>Size</th><th>By</th><th>Status</th><th></th></tr></thead><tbody>';
		foreach ( $versions as $v ) {
			$live    = $inst['active_version'] === $v['id'];
			$user    = get_userdata( (int) $v['uploaded_by'] );
			$preview = add_query_arg( 'sdxg_preview', $v['id'], SDXG_Instances::url( $slug ) );
			$act     = wp_nonce_url( admin_url( 'admin-post.php?action=sdxg_version&do=activate&instance=' . $slug . '&id=' . $v['id'] ), 'sdxg_version_' . $slug . $v['id'] );
			$del     = wp_nonce_url( admin_url( 'admin-post.php?action=sdxg_version&do=delete&instance=' . $slug . '&id=' . $v['id'] ), 'sdxg_version_' . $slug . $v['id'] );
			echo '<tr>';
			echo '<td>' . esc_html( wp_date( 'j M Y, H:i', (int) $v['uploaded_at'] ) ) . '</td>';
			echo '<td>' . esc_html( $v['name'] ) . '</td>';
			echo '<td>' . esc_html( size_format( (int) $v['size'], 1 ) ) . '</td>';
			echo '<td>' . esc_html( $user ? $user->display_name : '' ) . '</td>';
			echo '<td>' . ( $live ? '<strong>Live</strong>' : '' ) . '</td>';
			echo '<td><a href="' . esc_url( $preview ) . '" target="_blank" rel="noopener">Preview</a>';
			if ( ! $live ) {
				echo ' &middot; <a href="' . esc_url( $act ) . '">' . esc_html( $inst['active_version'] ? 'Publish (replace live version)' : 'Publish' ) . '</a>';
				echo ' &middot; <a href="' . esc_url( $del ) . '" style="color:#b32d2e" onclick="return confirm(\'Delete this version?\')">Delete</a>';
			}
			echo '</td></tr>';
		}
		echo '</tbody></table>';
		echo '<p class="description">To roll back, publish an earlier version. Previews never save players’ details.</p></div>';
	}

	public static function upload() {
		$slug = isset( $_POST['instance'] ) ? SDXG_Instances::sanitize_slug( wp_unslash( $_POST['instance'] ) ) : '';
		if ( ! current_user_can( self::CAP_MANAGE ) || ! check_admin_referer( 'sdxg_upload_' . $slug ) || ! SDXG_Instances::exists( $slug ) ) {
			wp_die( 'Sorry, you can’t do that.', 403 );
		}
		$f = isset( $_FILES['game'] ) ? $_FILES['game'] : null; // phpcs:ignore WordPress.Security.ValidatedSanitizedInput
		if ( ! $f || UPLOAD_ERR_OK !== $f['error'] || ! is_uploaded_file( $f['tmp_name'] ) ) {
			self::flash( array( array( 'error', 'The upload didn’t arrive. The file may be larger than the server allows.' ) ) );
			self::back( 'sdxg-versions', $slug, '' );
		}
		$ext = strtolower( pathinfo( $f['name'], PATHINFO_EXTENSION ) );
		if ( ! in_array( $ext, array( 'html', 'htm' ), true ) || $f['size'] > SDXG_Versions::MAX_BYTES ) {
			self::flash( array( array( 'error', 'Please upload an .html file under 20 MB.' ) ) );
			self::back( 'sdxg-versions', $slug, '' );
		}

		$html  = file_get_contents( $f['tmp_name'] );
		$inst  = SDXG_Instances::get( $slug );
		$check = SDXG_Versions::validate( $html, $inst );
		if ( $check['errors'] ) {
			$msgs = array( array( 'error', 'This file wasn’t uploaded:' ) );
			foreach ( $check['errors'] as $e ) {
				$msgs[] = array( 'error', $e );
			}
			self::flash( $msgs );
			self::back( 'sdxg-versions', $slug, '' );
		}

		$id = SDXG_Versions::store( $slug, $html, $f['name'] );
		if ( is_wp_error( $id ) ) {
			self::flash( array( array( 'error', $id->get_error_message() ) ) );
			self::back( 'sdxg-versions', $slug, '' );
		}
		$msgs = array();
		foreach ( $check['warnings'] as $w ) {
			$msgs[] = array( 'warning', $w );
		}
		if ( $msgs ) {
			self::flash( $msgs );
		}
		if ( ! empty( $_POST['publish'] ) ) {
			SDXG_Versions::activate( $slug, $id );
			self::back( 'sdxg-versions', $slug, 'published' );
		}
		self::back( 'sdxg-versions', $slug, 'uploaded' );
	}

	public static function version_action() {
		$slug = isset( $_GET['instance'] ) ? SDXG_Instances::sanitize_slug( wp_unslash( $_GET['instance'] ) ) : '';
		$id   = isset( $_GET['id'] ) ? sanitize_text_field( wp_unslash( $_GET['id'] ) ) : '';
		$do   = isset( $_GET['do'] ) ? sanitize_key( $_GET['do'] ) : '';
		if ( ! current_user_can( self::CAP_MANAGE ) || ! check_admin_referer( 'sdxg_version_' . $slug . $id ) ) {
			wp_die( 'Sorry, you can’t do that.', 403 );
		}
		if ( 'activate' === $do ) {
			self::back( 'sdxg-versions', $slug, SDXG_Versions::activate( $slug, $id ) ? 'activated' : 'error' );
		}
		if ( 'delete' === $do ) {
			self::back( 'sdxg-versions', $slug, SDXG_Versions::delete( $slug, $id ) ? 'deleted' : 'error' );
		}
		self::back( 'sdxg-versions', $slug, 'error' );
	}
}
