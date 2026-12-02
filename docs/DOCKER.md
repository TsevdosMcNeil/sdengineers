# Local development with Docker

This project runs locally in Docker. It replaces the old MAMP setup.

| Service      | Image                          | What it does                                                                   |
|--------------|--------------------------------|--------------------------------------------------------------------------------|
| `mysql`      | `mysql:8.0.36`                 | Database (named volume `<project>_mysql_data`)                                  |
| `wordpress`  | `wordpress:php8.5-apache`      | PHP + Apache. Serves `./wordpress`. No ports, Caddy is the entry point          |
| `phpmyadmin` | `phpmyadmin:5.2`               | DB admin with auto-login as root                                                |
| `caddy`      | `caddy:2`                      | HTTPS with mkcert certs. Proxies to WordPress and phpMyAdmin, and serves missing uploads from production |
| `node`       | `node:16.20.2-bullseye`        | Theme asset watcher (`npm run watch`)                                           |
| `npm`        | same as `node`                 | One-off npm commands (`npm run dist`, ...)                                      |
| `wpcli`      | `wordpress:cli-php8.5`         | One-off WP-CLI commands                                                         |
| `composer`   | built from `docker/composer/`  | One-off Composer commands (the theme has no Composer dependencies right now)    |

**Profiles**
- Without a profile: `mysql`, `wordpress` and `phpmyadmin`.
- `dev`: `caddy` and `node`. Set `COMPOSE_PROFILES=dev` in `.env` so `docker compose up` includes them.
- `tools`: `wpcli`, `composer` and `npm`. `docker compose run` enables this profile automatically.

---

## 1. Prerequisites (Mac)

1. Install **Docker Desktop for Mac** (Apple Silicon or Intel) and open it once.
2. Install mkcert:
   ```bash
   brew install mkcert nss     # nss lets Firefox trust the certs too
   mkcert -install
   ```
3. Check:
   ```bash
   docker --version && docker compose version
   ```

## 2. Project layout

```
sdengineers/
  docker-compose.yml
  Caddyfile
  .env                 # secrets, NOT committed (copy from .env.example)
  wp-config.php        # mounted read-only into the containers, reads values from env
  mysql.cnf            # custom MySQL settings (can be an empty [mysqld])
  uploads.ini          # PHP upload/memory limits
  certs/               # mkcert certificates, NOT committed
  logs/                # PHP/WP logs, NOT committed
  docker/composer/Dockerfile
  wordpress/           # the WordPress install (bind-mounted to /var/www/html)
    wp-content/themes/codigo/   # Understrap child theme
```

## 3. `.env`

```env
PROJECT_NAME=sdengineers
COMPOSE_PROFILES=dev
APP_ENV=local

MYSQL_DATABASE=<db-name>
MYSQL_USER=<db-user>
MYSQL_PASSWORD=<db-password>
MYSQL_ROOT_PASSWORD=<root-password>

WORDPRESS_HOME=https://sdengineers.localhost:8468   # no trailing slash
WORDPRESS_SSL_PORT=8468
WORDPRESS_TABLE_PREFIX=<prefix>_
WORDPRESS_DEBUG=false
WORDPRESS_THEMENAME=codigo

CADDY_HOSTNAME=sdengineers.localhost
CADDY_PRODUCTION_DOMAIN=sd-engineers.com

ACF_PRO_LICENSE=
# WORDPRESS_AUTH_KEY=... and the other salts (optional)
```

Commit a `.env.example` with the same keys and no values.

## 4. HTTPS certificate

Run this once from the project root:

```bash
mkdir -p certs
mkcert -cert-file certs/local.pem -key-file certs/local-key.pem \
  sdengineers.localhost pma.sdengineers.localhost
```

Chrome and Firefox resolve `*.localhost` to `127.0.0.1` on their own. For Safari, add this to `/etc/hosts`:

```
127.0.0.1  sdengineers.localhost pma.sdengineers.localhost
```

## 5. Start and stop

```bash
docker compose up -d          # with COMPOSE_PROFILES=dev this also starts caddy and node
docker compose ps
docker compose logs -f        # Ctrl+C stops following
docker compose down           # stop, KEEP data
docker compose down -v        # stop and DELETE volumes (DB + node_modules), careful
```

- Site: https://sdengineers.localhost:8468
- Admin: https://sdengineers.localhost:8468/wp-admin/
- phpMyAdmin: https://pma.sdengineers.localhost:8468

The port is HTTPS only. The Caddyfile's `http_redirect` listener redirects `http://` links to `https://` on the same port.

**Uploads:** Caddy serves `wp-content/uploads/*` from disk if the file exists. Otherwise it proxies the request to production (`CADDY_PRODUCTION_DOMAIN`), so you don't need a local copy of all the media.

## 6. Theme assets (Node)

The theme `codigo` is an **Understrap child theme**. It uses Sass, PostCSS, Rollup and Terser, not Vite or Sage. Caddy doesn't proxy anything to Node, because the watcher only writes files to `css/` and `js/`.

It used to build with Node 15.2.0 on MAMP. Docker now uses **Node 16**, because the lockfile has `sass` 1.94, which needs Node 14.18 or later (`node:fs/promises`).

```bash
# Watcher (sass + js on save)
docker compose up node                      # add --profile dev if COMPOSE_PROFILES isn't set

# One-off builds
docker compose run --rm npm run dist        # css + js
docker compose run --rm npm run dist-clean
docker compose run --rm npm run dist-build

# Any npm command
docker compose run --rm npm install <pkg> --save-dev
```

- Both services run `npm ci` first, but only when `package-lock.json` has changed since the last install.
- `node_modules` lives in the volume `<project>_theme_node_modules`, not on the Mac. That makes it faster and gives the right CPU architecture.
- To reinstall from scratch, for example after changing the Node version:
  ```bash
  docker compose down
  docker volume rm sdengineers_theme_node_modules
  ```
- `CHOKIDAR_USEPOLLING=true` is set so that saves on the Mac are always picked up. Remove it if it uses too much CPU.
- Expected warnings:
  - `npm WARN EBADENGINE` for `understrap` and `globby`.
  - Rollup's "Unresolved dependencies: vue" and circular-dependency warnings. `vue` is treated as the global `Vue`.

## 7. WP-CLI

```bash
docker compose run --rm wpcli --info
docker compose run --rm wpcli core version
docker compose run --rm wpcli plugin list
docker compose run --rm wpcli plugin list --status=active --skip-plugins --skip-themes
docker compose run --rm wpcli plugin deactivate <slug>       # slug = folder name, e.g. wp-2fa
docker compose run --rm wpcli plugin deactivate --all
docker compose run --rm wpcli plugin activate <slug>
docker compose run --rm wpcli theme activate twentytwentyfive
docker compose run --rm wpcli cache flush
docker compose run --rm wpcli eval 'echo wp_get_environment_type(), "\n";' --skip-plugins --skip-themes
```

If a plugin breaks WP-CLI, add `--skip-plugins` (all plugins) or `--skip-plugins=<slug>` (one plugin).

## 8. Database

```bash
# Export
docker compose exec mysql sh -c 'mysqldump -u"$MYSQL_USER" -p"$MYSQL_PASSWORD" "$MYSQL_DATABASE"' > backup.sql

# Import
docker compose exec -T mysql sh -c 'mysql -u"$MYSQL_USER" -p"$MYSQL_PASSWORD" "$MYSQL_DATABASE"' < backup.sql

# After importing a DB from another environment (dry run first)
docker compose run --rm wpcli search-replace 'https://sd-engineers.com' 'https://sdengineers.localhost:8468' --all-tables --precise --dry-run
docker compose run --rm wpcli search-replace 'https://sd-engineers.com' 'https://sdengineers.localhost:8468' --all-tables --precise

# Run SQL
docker compose run --rm wpcli db query "SELECT option_name, option_value FROM <prefix>_options WHERE option_name IN ('home','siteurl');"
docker compose run --rm -T wpcli db query < query.sql > result.tsv

# Check MySQL is up / credentials work
docker compose exec mysql mysqladmin ping -uroot -p
docker compose exec mysql mysql -u<db-user> -p -e "SELECT 1;" <db-name>
```

If WordPress can't connect, check that the user exists for any host (`'user'@'%'`). Containers connect over the Docker network, not via localhost:

```bash
docker compose exec mysql mysql -uroot -p -e "
CREATE USER IF NOT EXISTS '<db-user>'@'%' IDENTIFIED WITH mysql_native_password BY '<db-password>';
GRANT ALL PRIVILEGES ON \`<db-name>\`.* TO '<db-user>'@'%';
FLUSH PRIVILEGES;"
```

## 9. Logs and debugging

- To turn on WP debugging, set `WORDPRESS_DEBUG=true` in `.env`, then run `docker compose up -d wordpress`.
- WP debug log:
  ```bash
  docker compose exec wordpress sh -lc 'tail -n 100 /var/www/html/wp-content/debug.log'
  ```
- PHP logs are in `./logs/` on the Mac, mounted at `/var/www/html/logs`.
- Apache and PHP errors: `docker compose logs -f wordpress`
- If logging hits a permission error:
  ```bash
  docker compose exec -u root wordpress chown -R www-data:www-data /var/www/html/logs
  ```

## 10. PHP settings

`uploads.ini` is mounted into `/usr/local/etc/php/conf.d/`:

```ini
upload_max_filesize = 64M
post_max_size = 64M
memory_limit = 256M
```

Check them:

```bash
docker compose exec wordpress php -i | grep -E 'upload_max_filesize|post_max_size|memory_limit'
docker compose run --rm --entrypoint php wpcli --ini
```

To change the PHP version, change both `wordpress:phpX.Y-apache` and `wordpress:cli-phpX.Y`, then run `docker compose up -d`. Keep it close to WP Engine's version.

## 11. Troubleshooting

| Symptom | Cause / fix |
|---|---|
| "Client sent an HTTP request to an HTTPS server" | You used `http://`. Use `https://`. The `http_redirect` listener in the Caddyfile handles this automatically. |
| wp-admin redirects to `http://` | WordPress doesn't know it's behind HTTPS. `wp-config.php` must set `$_SERVER['HTTPS']='on'` when `HTTP_X_FORWARDED_PROTO` is `https`. Also check `WORDPRESS_HOME` and `FORCE_SSL_ADMIN`. |
| Blank wp-admin, debug.log shows "headers already sent by ... :1" | A PHP file outputs something before `<?php`: a blank line, a space or a BOM. Check with `head -c 16 file.php \| xxd`. Must-use plugins in `mu-plugins/` load even when every plugin is deactivated. |
| Blank page / 500 | PHP fatal error. Check `docker compose logs wordpress` and debug.log. Old plugins may not support the PHP version. |
| Caddy won't start | Run `docker compose logs caddy`. Every `handle @name` needs its `@name` matcher defined. |
| `Cannot find module 'node:fs/promises'` | Node is too old for the installed packages. Use Node 16 or later and reset the `theme_node_modules` volume. |
| Watcher doesn't react to saves | Make sure `CHOKIDAR_USEPOLLING=true` is set. |
| Port already in use | `lsof -iTCP:8468 -sTCP:LISTEN` and `docker ps --format 'table {{.Names}}\t{{.Ports}}'` |
| Firefox doesn't trust the cert | `brew install nss && mkcert -install`, then restart Firefox. |

## 12. What goes in Git

**Commit:**
- `docker-compose.yml`, `Caddyfile`, `docker/`, `mysql.cnf`, `uploads.ini`
- `wp-config.php`. It has no secrets, because it reads everything from env.
- `.env.example`
- `wordpress/wp-content/themes/codigo/`, custom plugins and `mu-plugins/`
- The built `css/` and `js/` from the theme, because WP Engine doesn't run npm.

**Don't commit:**
- `.env`, `certs/`, `logs/`
- `wordpress/wp-content/uploads/`, `node_modules/`, `*.sql`, `*.tgz`, `.DS_Store`

Production and staging are on **WP Engine**. Docker is only for local development.
