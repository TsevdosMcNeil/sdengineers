# SD Christmas Game

Hosts the SD Christmas Village game (a Claude Artifact HTML file) on the site, saves players' details to the WordPress database, and shows a live leaderboard. The game file itself is never edited.

## Games (instances)

Activating the plugin creates two games:

| Game    | Address                              | Leaderboard | Search engines |
| ------- | ------------------------------------ | ----------- | -------------- |
| Public  | `/christmas-village/`                | Off         | Allowed        |
| Clients | `/christmas-village-<random>/`       | On          | Hidden         |

More can be added under **Christmas game → Games**. Each game has its own players, CSV, leaderboard, game versions and settings: address, leaderboard on/off, hide from search engines, open/closed, an automatic closing time (default 31 Dec 2026, 23:59 UK time), the closed-page message, and the privacy notice shown under the sign-up form.

## How it works

The uploaded HTML is served as is from the game's address, with two additions made as the page is sent:

1. **`assets/bridge.js`** is loaded first. It:
   - watches the game's own `localStorage` saves (`sd-xmas-village:player` when the form is submitted, and the attempts list when an attempt finishes) and posts them to `/wp-json/sdxg/v1/<game>/player` and `/attempt`. Failed sends are queued and retried on the next visit;
   - prefixes the game's `localStorage` keys per game, so attempts in one game don't count against another;
   - answers the game's HubSpot HubDB leaderboard request from `/wp-json/sdxg/v1/<game>/leaderboard`, and blocks any other HubSpot call;
   - adds the privacy notice under the form, and hides the leaderboard checkbox on games without a leaderboard.
   - adds an optional exit button (an X in the top-right corner, set per game under Games) that links to the home page or a chosen URL. Admin previews show a "Close preview" bar instead.
2. **three.js r128** is loaded from `assets/vendor/` instead of cdnjs.

Previews (`?sdxg_preview=<version>`, admins only) never save anything.

### Leaderboard

Only players who ticked the leaderboard box are listed. The board shows first name and surname initial, and the best time from the player's **first three counted attempts received by the site**, so clearing the browser doesn't earn extra attempts. Ties go to whoever set the time first. Admins see full names and emails on the Entries screen.

## Admin screens

- **Entries** (Editors and Admins): players per game, the leaderboard with emails, and **Download CSV**.
- **Games** (Admins): settings per game, and adding a game.
- **Versions** (Admins): upload a new game HTML file, preview, publish, roll back (publish an older version), delete old versions. Files are stored unchanged in `wp-content/uploads/sdxg-games/<game>/`.

An upload is refused if it's missing anything the plugin relies on: the `nameForm`, `nameInput`, `emailInput`, `jobInput` and `lbConsent` elements, and the `sd-xmas-village:player` and attempts saves.

### Note for the client when editing the game in Claude

> Keep the sign-up form exactly as it is: the full name, work email and job title fields, the leaderboard checkbox, and their ids (nameForm, nameInput, emailInput, jobInput, lbConsent). Keep saving the player to localStorage under 'sd-xmas-village:player' and the attempts list under 'sd-xmas-village:<first name>', and keep the HubSpot leaderboard fetch.

## Security

- Saving endpoints: no login (players are anonymous), so requests must come from the site's own domain, fields are validated and length-limited, and each IP is limited to 120 saves per 10 minutes per game. Saves are refused while a game is closed. There's no nonce, because WP Engine caches the game page and a cached nonce would expire.
- Uploads are Admin-only: an uploaded page runs its scripts on the site's domain.
- CSV cells starting with `= + - @` are escaped so spreadsheets don't run them as formulas.
- Saving settings purges the WP Engine cache.

## Data

Tables `{prefix}sdxg_entries` (one row per email per game, with leaderboard consent, consent wording and time) and `{prefix}sdxg_attempts`. Deactivating or deleting the plugin keeps the data.
