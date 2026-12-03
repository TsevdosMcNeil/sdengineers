/*
 * SD Christmas Game bridge.
 *
 * Loaded before the game's own script. It connects the game to WordPress without changing
 * the game's code:
 *  1. Saves: the game stores the player's details and finished attempts in localStorage.
 *     We watch those writes and send them to the site (/wp-json/sdxg/v1/<instance>/...).
 *  2. Separate instances: the game's localStorage keys are given a per-instance prefix,
 *     so attempts in the public game don't use up attempts in the clients' game.
 *  3. Leaderboard: the game asks HubSpot HubDB for the leaderboard. We answer that request
 *     from the site's own leaderboard instead, and block any other HubSpot call.
 *  4. Page tweaks: adds the privacy notice under the sign-up form, and hides the
 *     leaderboard checkbox on instances without a leaderboard.
 */
(function () {
	'use strict';

	var C = window.SDXG_CONFIG;
	if (!C || !window.Storage || !window.fetch) return;

	var GAME = 'sd-xmas-village:';
	var NS = 'sdxg:' + C.instance + ':';
	var QUEUE = NS + 'queue';
	var S = Storage.prototype;
	var get = S.getItem, set = S.setItem, remove = S.removeItem;
	var nativeFetch = window.fetch;

	function isLocal(st) {
		try { return st === window.localStorage; } catch (e) { return false; }
	}
	function isGameKey(k) { return String(k).indexOf(GAME) === 0; }
	function mapKey(k) { return isGameKey(k) ? NS + k : k; }
	function parse(v) { try { return JSON.parse(v); } catch (e) { return null; } }
	function rawGet(k) { try { return get.call(window.localStorage, k); } catch (e) { return null; } }
	function rawSet(k, v) { try { set.call(window.localStorage, k, v); } catch (e) {} }

	/* ---------- sending ---------- */

	function consentText() {
		var cb = document.getElementById('lbConsent');
		var label = cb && cb.closest ? cb.closest('label') : null;
		return label ? label.textContent.replace(/\s+/g, ' ').trim() : '';
	}

	function post(path, body) {
		return nativeFetch.call(window, C.rest + path, {
			method: 'POST',
			credentials: 'same-origin',
			keepalive: true,
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(body)
		}).then(function (r) {
			// 4xx other than rate limiting won't succeed on retry, so don't queue them.
			if (!r.ok && (r.status >= 500 || r.status === 429)) throw new Error('HTTP ' + r.status);
			return r;
		});
	}

	function queue(item) {
		var q = parse(rawGet(QUEUE)) || [];
		q.push(item);
		rawSet(QUEUE, JSON.stringify(q.slice(-20)));
	}

	function send(path, body) {
		if (C.preview) return; // Admin previews never save.
		post(path, body).catch(function () { queue({ path: path, body: body }); });
	}

	function flushQueue() {
		var q = parse(rawGet(QUEUE));
		if (!q || !q.length) return;
		rawSet(QUEUE, '[]');
		q.forEach(function (item) { send(item.path, item.body); });
	}

	function playerBody(p) {
		return {
			name: p.name || '',
			email: p.email || '',
			job: p.job || '',
			consent: !!(C.leaderboard && p.consent),
			consent_text: C.leaderboard && p.consent ? consentText() : ''
		};
	}

	function onGameWrite(key, value, previous) {
		var data = parse(value);
		if (!data || typeof data !== 'object') return;

		// A player's attempt history: {attempts:[...], best}. Send attempts we haven't seen.
		if (Array.isArray(data.attempts)) {
			var before = parse(previous);
			var seen = before && Array.isArray(before.attempts) ? before.attempts.length : 0;
			var player = parse(rawGet(NS + GAME + 'player'));
			if (!player || !player.email) return;
			data.attempts.slice(seen).forEach(function (a) {
				var body = playerBody(player);
				body.attempt = a.attempt;
				body.counted = !!a.counted;
				body.total_seconds = a.totalSeconds;
				body.globes = a.globes || {};
				body.finished_at = a.finishedAt || '';
				send('attempt', body);
			});
			return;
		}

		// The player's details, saved when the sign-up form is submitted.
		if (key === GAME + 'player' && data.email) {
			send('player', playerBody(data));
		}
	}

	/* ---------- localStorage: per-instance keys + save hooks ---------- */

	S.getItem = function (k) {
		return get.call(this, isLocal(this) ? mapKey(k) : k);
	};
	S.removeItem = function (k) {
		return remove.call(this, isLocal(this) ? mapKey(k) : k);
	};
	S.setItem = function (k, v) {
		if (!isLocal(this) || !isGameKey(k)) return set.call(this, k, v);
		var key = String(k);
		var previous = get.call(this, NS + key);
		var result = set.call(this, NS + key, v);
		try { onGameWrite(key, String(v), previous); } catch (e) {}
		return result;
	};

	/* ---------- fetch: leaderboard from the site, HubSpot blocked ---------- */

	window.fetch = function (input, init) {
		var url = typeof input === 'string' ? input : (input && input.url) || '';
		if (url.indexOf('https://api.hubapi.com/cms/v3/hubdb/') === 0) {
			if (!C.leaderboard) return Promise.resolve(new Response('{}', { status: 404 }));
			return nativeFetch.call(window, C.rest + 'leaderboard', { credentials: 'same-origin', cache: 'no-store' });
		}
		if (/^https:\/\/(api\.hsforms\.com|api\.hubapi\.com|forms\.hubspot\.com)\//.test(url)) {
			return Promise.resolve(new Response('{}', { status: 403 }));
		}
		return nativeFetch.apply(this, arguments);
	};

	/* ---------- page tweaks ---------- */

	function tweakPage() {
		var form = document.getElementById('nameForm');
		var cb = document.getElementById('lbConsent');
		var label = cb && cb.closest ? cb.closest('label') : null;

		if (!C.leaderboard && cb) {
			cb.checked = false;
			if (label) label.style.display = 'none';
		}

		if (form && C.privacyNote && !document.getElementById('sdxgPrivacy')) {
			var p = document.createElement('p');
			p.id = 'sdxgPrivacy';
			p.className = 'small';
			p.style.margin = '4px 0 0';
			p.innerHTML = C.privacyNote; // Sanitised server-side (wp_kses).
			var err = document.getElementById('entryErr');
			form.insertBefore(p, err && err.parentNode === form ? err : null);
		}
	}

	/* ---------- preview bar (admin previews only) ---------- */

	function previewBar() {
		var P = C.preview;
		if (!P || document.getElementById('sdxgPreviewBar')) return;
		var bar = document.createElement('div');
		bar.id = 'sdxgPreviewBar';
		bar.setAttribute('role', 'status');
		bar.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:2147483647;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px 16px;padding:8px 16px;background:#FFC200;color:#1d1d1f;font:600 14px/1.35 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;box-shadow:0 2px 10px rgba(0,0,0,.25);text-align:center';
		var msg = document.createElement('span');
		msg.textContent = 'Preview of the ' + P.game + ' game' + (P.uploaded ? ' (uploaded ' + P.uploaded + ')' : '') + '. ' +
			(P.live ? 'This version is live.' : 'Players can’t see this version yet.') + ' Nothing you enter here is saved.';
		var btn = document.createElement('a');
		btn.href = P.versionsUrl;
		btn.textContent = 'Close preview';
		btn.style.cssText = 'background:#1d1d1f;color:#fff;text-decoration:none;border-radius:999px;padding:6px 14px;white-space:nowrap';
		btn.addEventListener('click', function (e) {
			// The preview opens in its own tab: close it if the browser allows, otherwise go back to Versions.
			e.preventDefault();
			window.close();
			setTimeout(function () { location.href = P.versionsUrl; }, 150);
		});
		bar.appendChild(msg);
		bar.appendChild(btn);
		document.body.appendChild(bar);
	}

	/* ---------- exit button (switched on per game in wp-admin) ---------- */

	function exitButton() {
		if (!C.exitUrl || document.getElementById('sdxgExit')) return;
		var css = document.createElement('style');
		css.textContent =
			// Make room for the X next to the game's own top bar.
			'.hud-top{right:64px!important}' +
			'#sdxgExit{position:fixed;top:calc(env(safe-area-inset-top,0px) + 12px);right:14px;z-index:20;width:38px;height:38px;border-radius:50%;' +
			'display:flex;align-items:center;justify-content:center;background:rgba(19,33,63,.62);color:#fff;text-decoration:none;' +
			'box-shadow:0 2px 10px rgba(0,0,0,.25);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);transition:background .2s}' +
			'#sdxgExit:hover,#sdxgExit:focus-visible{background:#8459E8;outline:none}' +
			'#sdxgExit:focus-visible{box-shadow:0 0 0 3px #FFC200}' +
			'#sdxgExit svg{width:16px;height:16px}' +
			'#sdxgExit::after{content:"Exit";position:absolute;top:calc(100% + 6px);right:0;padding:4px 10px;border-radius:999px;' +
			'background:#fff;color:#45464B;font:600 13px/1.2 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .15s}' +
			'#sdxgExit:hover::after,#sdxgExit:focus-visible::after{opacity:1}';
		document.head.appendChild(css);
		var a = document.createElement('a');
		a.id = 'sdxgExit';
		a.href = C.exitUrl;
		a.setAttribute('aria-label', 'Exit the game');
		a.innerHTML = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
		document.body.appendChild(a);
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', exitButton);
		document.addEventListener('DOMContentLoaded', previewBar);
		document.addEventListener('DOMContentLoaded', tweakPage);
	} else {
		exitButton();
		previewBar();
		tweakPage();
	}
	// The game pre-fills the form (including the checkbox) after its fonts load, so
	// re-apply the leaderboard switch once everything has loaded.
	window.addEventListener('load', function () {
		tweakPage();
		if (!C.leaderboard) setTimeout(tweakPage, 1500);
		flushQueue();
	});
})();
