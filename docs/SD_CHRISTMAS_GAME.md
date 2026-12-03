# SD Christmas Game

A plugin to host the SD Christmas Village game and collect players' contact details.


[![version](https://img.shields.io/badge/version-1.2.0-blue.svg)](https://semver.org)
[![PHP Version](https://img.shields.io/badge/PHP-%3E=7.4-green.svg)](https://www.php.net/)



## Description

**SD Christmas Game** is a WordPress plugin that hosts the SD Christmas Village, a 3D game built as a Claude Artifact (a single HTML file), on sd-engineers.com. It saves the details of everyone who plays to the site database and shows a live leaderboard.

It allows you to:

* Host the game at its own address, with no theme header or footer
* Collect each player's full name, work email and job title
* Save every finished attempt and time
* Show a live leaderboard inside the game for players who opt in
* Run several separate games, for example a public one and a clients-only one
* Download each game's players as a CSV from wp-admin
* Upload new versions of the game, preview them, publish them and roll back

**The game file is never modified.** The plugin serves it exactly as uploaded and adds a small bridge script as the page is sent.


## Installation

* Copy the `sd-christmas-game` folder to `wp-content/plugins`, or zip the folder and upload it under Plugins > Add New > Upload Plugin.
* Activate the plugin. Activation creates the database tables and two games (see [Games](#games)).
* Go to **Christmas game → Versions** and upload the game's HTML file for each game, then click **Publish**.


## How It Works

1. A player opens the game's address, for example `/christmas-village/`.
2. The plugin sends the uploaded game file with the bridge script added at the top.
3. The player fills in the game's own sign-up form. The game saves the details in the browser, and the bridge sends them to WordPress.
4. Each time the player finishes an attempt, the game saves it in the browser and the bridge sends it to WordPress.
5. When the game loads its leaderboard, the bridge answers with the top 10 from the site database.

No page reload. No HubSpot. No changes to the game code.


## Features

* ✅ Hosts the game file unchanged
* ✅ Several games, each with its own address, players, leaderboard, CSV and settings
* ✅ Saves players' details and every finished attempt to the database
* ✅ Live leaderboard for opted-in players only
* ✅ CSV download for Editors and Admins
* ✅ Upload, preview, publish and roll back game versions
* ✅ Uploads missing the sign-up form are refused
* ✅ Closes automatically at a set date and time
* ✅ Optional exit button on the game
* ✅ "Close preview" bar on admin previews
* ✅ three.js served from the site instead of cdnjs
* ✅ Clears the WP Engine page cache when settings change


## Games

Activation creates two games:

| Game    | Address                         | Leaderboard | Search engines |
| ------- | ------------------------------- | ----------- | -------------- |
| Public  | `/christmas-village/`           | Off         | Allowed        |
| Clients | `/christmas-village-<random>/`  | On          | Hidden         |

The Clients game has a random ending on its address, so only people with the link can find it. Its leaderboard decides the winner of the hamper draw. More games can be added under **Christmas game → Games → + Add a game**.

Each game keeps its players and attempts separate, including in the player's browser, so playing the public game doesn't use up attempts in the clients' game.


## Admin Settings

The plugin adds a **Christmas game** menu with three screens:

### Entries (Editors and Admins)

* All players for each game: name, email, job title, leaderboard consent, attempts, best time, sign-up date and last played
* The top 10 with full names and emails, to pick the winner
* **Download CSV** button

### Games (Admins)

For each game:

* **Name:** shown only in wp-admin and the CSV
* **Web address:** where the game lives
* **Leaderboard:** shows the live leaderboard and the "add me to the leaderboard" box. When off, the box is hidden and the board in the village says "Leaderboard opens soon"
* **Exit button:** shows an "X" in the top-right corner, with an "Exit" label on hover, and sets where it goes (the home page by default)
* **Search engines:** hides the game from search engines
* **Open or closed**
* **Closes automatically at:** default 31 Dec 2026, 23:59 (site time)
* **Closed page heading and message:** shown once the game is closed
* **Privacy notice:** shown under the sign-up form. `{privacy_url}` becomes the site's privacy policy link

### Versions (Admins)

* Upload a new game HTML file (up to 20 MB), optionally publishing it straight away
* **Preview** any version privately. Previews never save players' details
* **Publish** a version to make it live. To roll back, publish an earlier version
* **Delete** old versions

Uploads are Admin-only because an uploaded page runs its scripts on the site's domain.


## Requirements

* WordPress 6.0+
* PHP 7.4+
* The game's HTML file, with its sign-up form unchanged (see [Updating the Game](#updating-the-game))


## Security Notes

* Players don't log in, so the save endpoints check that requests come from the site's own domain
* Server-side validation and length limits on every field
* Rate limiting: 120 saves per 10 minutes per IP address and game (generous, because a whole office may share one IP)
* Saves are refused while a game is closed
* No nonce on the public endpoints: WP Engine caches the game page, and a cached nonce would expire and break saving
* Leaderboard consent is only stored on games that have a leaderboard, together with the consent wording and the time it was given
* The public leaderboard shows first name and surname initial only
* CSV cells that start with `=`, `+`, `-` or `@` are escaped so spreadsheets don't run them as formulas
* All HubSpot requests in the game are blocked


## Usage

1. Activate the plugin.
2. Under **Christmas game → Games**, check each game's address, leaderboard, exit button, closing time and privacy notice.
3. Under **Christmas game → Versions**, upload the game file for each game, preview it, then click **Publish**.
4. Send the Public address to everyone and the Clients address to clients.
5. Download the players under **Christmas game → Entries → Download CSV**.

### End of the game

1. Each game closes automatically at its closing time and shows the closed page. Saves are refused from then on.
2. Pick the winner from the leaderboard under **Entries**.
3. Download the CSV to move the contacts to the CRM.

Deactivating or deleting the plugin keeps the data.

---

## Functionality

The game saves everything in the browser's `localStorage`. The bridge script watches those saves and sends them to WordPress through the REST API.

The flow works as follows:

1. **The plugin serves the game.**

   * `includes/class-sdxg-frontend.php`
   * `maybe_serve()` matches the request to a game's address on `parse_request`
   * `prepare_html()` adds the bridge settings (`window.SDXG_CONFIG`) and `assets/bridge.js` at the top of `<head>`, and points three.js at `assets/vendor/three-r128.min.js`
   * Closed games get the closed page. Games with no published version get a "Coming soon" page

2. **The bridge script loads before the game.**

   * `assets/bridge.js`
   * It wraps `Storage.prototype.setItem`, `getItem` and `removeItem`, so every `sd-xmas-village:*` key gets a per-game prefix (`sdxg:<game>:`)
   * It wraps `window.fetch`, so the game's HubSpot HubDB leaderboard request is answered from the site, and any other HubSpot request is blocked

3. **The player submits the sign-up form.**

   * The game saves the player to `localStorage` under `sd-xmas-village:player`
   * The bridge sends it to `POST /wp-json/sdxg/v1/<game>/player`

4. **The player finishes an attempt.**

   * The game saves the attempts list under `sd-xmas-village:<first name>`
   * The bridge compares it with the previous list and sends each new attempt, with the player's details, to `POST /wp-json/sdxg/v1/<game>/attempt`
   * If a request fails, it's queued in the browser and retried on the next visit

5. **WordPress validates and saves the data.**

   * `includes/class-sdxg-rest.php`
   * `guard()` checks the game exists and is open, checks the request comes from the site, and applies the rate limit
   * `includes/class-sdxg-db.php`
   * `upsert_entry()` creates or updates the player (one per email per game). `add_attempt()` saves the attempt and ignores duplicates

6. **The game loads its leaderboard.**

   * `GET /wp-json/sdxg/v1/<game>/leaderboard` returns the top 10 in HubDB's response shape, so the game's own leaderboard code can read it
   * `SDXG_DB::standings()` ranks opted-in players by their best time from the first three counted attempts the site received, so clearing the browser doesn't give extra attempts. Ties go to whoever set the time first
   * The result is cached for 60 seconds

7. **The bridge adjusts the page.**

   * It adds the privacy notice under the form
   * It hides the leaderboard box on games without a leaderboard
   * It adds the exit button, or the "Close preview" bar on previews

---

## Development

### Files

```
sd-christmas-game/
├── sd-christmas-game.php            Plugin header, constants, activation, boot
├── README.md
├── assets/
│   ├── bridge.js                    Connects the game to WordPress
│   └── vendor/
│       ├── three-r128.min.js        three.js r128 (MIT)
│       └── three-LICENSE.txt
└── includes/
    ├── class-sdxg-instances.php     Games: settings, defaults, address lookup, open/closed
    ├── class-sdxg-db.php            Tables, saving, stats, leaderboard
    ├── class-sdxg-versions.php      Upload storage, validation, publish, delete
    ├── class-sdxg-frontend.php      Serves the game, closed page and previews
    ├── class-sdxg-rest.php          REST endpoints
    └── class-sdxg-admin.php         Entries, Games and Versions screens, CSV
```

### Data

* Game settings: option `sdxg_instances`
* Players: table `{prefix}sdxg_entries`, one row per email per game, with leaderboard consent, consent wording and consent time
* Attempts: table `{prefix}sdxg_attempts`, one row per finished attempt, with total time and time per globe
* Game files: `wp-content/uploads/sdxg-games/<game>/`, stored unchanged

### Updating the Game

New versions of the game must keep what the plugin relies on, or the upload is refused. When the client edits the game in Claude, they should paste this instruction:

> Keep the sign-up form exactly as it is: the full name, work email and job title fields, the leaderboard checkbox, and their ids (nameForm, nameInput, emailInput, jobInput, lbConsent). Keep saving the player to localStorage under 'sd-xmas-village:player' and the attempts list under 'sd-xmas-village:<first name>', and keep the HubSpot leaderboard fetch.

---


## Changelog

The format is based on [Keep a Changelog](http://keepachangelog.com/)
and this project adheres to [Semantic Versioning](http://semver.org/).

### [1.2.0] - 2026-12-03

#### Added
- Optional exit button: an "X" in the top-right corner of the game, with an "Exit" label on hover. Set per game under **Games**, with a choice of where it goes (the home page by default).

#### Changed
- The game's attempts counter moves slightly to the left to make room for the exit button.
- Updated the plugin header (author and alignment).


### [1.1.0] - 2026-12-03

#### Added
- "Close preview" bar on admin previews. It shows which game and version is being previewed, whether it's live, and that nothing is saved.


### [1.0.0] - 2026-12-02

#### Added
- Initial release: hosting the game, saving players and attempts, multiple games, live leaderboard, Entries with CSV download, Games settings, Versions with upload, preview, publish and rollback, automatic closing, and three.js served from the site.


## Copyright and License

This plugin is released under the [GPL2 or later](https://www.gnu.org/licenses/gpl-2.0.html) license. three.js is released under the MIT license.

## Versioning

We use [Semantic Versioning (SemVer)](https://semver.org/) for versioning.
