(function () {
  'use strict';

  var OWNER = 'hazikganie1986-ai';
  var REPO = 'hazikganie1986-ai.github.io';
  var BRANCH = 'main';
  var API = 'https://api.github.com';
  var PATHS = { games: 'data/games.json', settings: 'data/settings.json' };
  var TOKEN_KEY = 'gamerift_gh_token';
  var SITE_URL = 'https://' + OWNER + '.github.io/';

  var CATEGORIES = ['Action', 'Adventure', 'RPG', 'Racing', 'Strategy', 'Sports', 'Horror', 'Puzzle', 'Simulation', 'Indie', 'Casual', 'Fighting', 'Shooter', 'Platformer'];
  var PLATFORMS = [
    { value: 'pc', label: 'PC' }, { value: 'android', label: 'Android' }, { value: 'ios', label: 'iOS' },
    { value: 'apk', label: 'APK' }, { value: 'zip', label: 'ZIP' }, { value: 'mac', label: 'macOS' },
    { value: 'linux', label: 'Linux' }, { value: 'other', label: 'Other' }
  ];
  var PLATFORM_LABELS = { pc: 'PC', android: 'Android', ios: 'iOS', apk: 'APK', zip: 'ZIP', mac: 'macOS', linux: 'Linux', other: 'Other' };
  var PLATFORM_ICONS = { pc: 'monitor', android: 'smartphone', ios: 'smartphone', apk: 'package', zip: 'archive', mac: 'monitor', linux: 'terminal', other: 'gamepad' };
  var PLATFORM_BUTTON_LABELS = { pc: 'Download for PC', android: 'Download for Android', ios: 'Download for iOS', apk: 'Download APK', zip: 'Download ZIP', mac: 'Download for macOS', linux: 'Download for Linux', other: 'Download' };
  var DEFAULT_SETTINGS = {
    site_name: 'GameRift',
    site_tagline: 'Download the next game you cannot put down',
    site_description: 'GameRift is a fast, hand-checked game download portal for PC, Android, APK and ZIP releases. Browse new indie gems and big adventures, then download in one click.',
    hero_title: 'Your next game is one click away.',
    hero_subtitle: 'Hand-picked PC, mobile and APK releases with clear version details, honest file sizes and direct download links.',
    accent_color: '#c8ff3d',
    footer_note: 'Built for players who would rather be playing.',
    twitter_handle: ''
  };

  var ICONS = {
    zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    layout: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',
    gamepad: '<rect x="2" y="6" width="20" height="12" rx="6"/><path d="M6 12h4M8 10v4M15 11h.01M18 13h.01"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/>',
    external: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    'circle-check': '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    'arrow-right': '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.35-4.35"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    trash: '<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M10 11v6M14 11v6"/>',
    save: '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z"/><path d="M17 21v-8H7v8M7 3v5h8"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    tag: '<path d="M12.59 2.59A2 2 0 0 0 11.17 2H4a2 2 0 0 0-2 2v7.17a2 2 0 0 0 .59 1.42l8.7 8.7a2.43 2.43 0 0 0 3.42 0l6.58-6.58a2.43 2.43 0 0 0 0-3.42Z"/><circle cx="7.5" cy="7.5" r=".6" fill="currentColor"/>',
    database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3"/>',
    download: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>',
    monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
    smartphone: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>',
    package: '<path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
    archive: '<rect x="2" y="4" width="20" height="5" rx="1"/><path d="M4 9v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9"/><path d="M10 13h4"/>',
    terminal: '<path d="m4 17 6-6-6-6"/><path d="M12 19h8"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>'
  };

  function icon(name, size) {
    var body = ICONS[name] || ICONS.gamepad;
    return '<svg width="' + (size || 20) + '" height="' + (size || 20) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + body + '</svg>';
  }

  function hydrateIcons(root) {
    Array.prototype.forEach.call((root || document).querySelectorAll('[data-icon]'), function (el) {
      el.innerHTML = icon(el.getAttribute('data-icon'), Number(el.getAttribute('data-size')) || 20);
    });
  }

  function esc(value) {
    return String(value === undefined || value === null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function $(id) { return document.getElementById(id); }
  function value(id) { var el = $(id); return el ? el.value : ''; }
  function checked(id) { var el = $(id); return el ? el.checked : false; }
  function num(value, fallback) { var n = Number.parseInt(value, 10); return Number.isFinite(n) && n >= 0 ? n : (fallback || 0); }

  function slugify(input) {
    return String(input || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
      .replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').replace(/-{2,}/g, '-')
      .slice(0, 90).replace(/-+$/g, '');
  }

  function formatNumber(value) {
    return new Intl.NumberFormat('en-IN').format(Number(value) || 0);
  }

  function compactNumber(value) {
    var n = Number(value) || 0;
    if (n >= 10000000) return (n / 10000000).toFixed(1).replace(/\.0$/, '') + 'Cr';
    if (n >= 100000) return (n / 100000).toFixed(1).replace(/\.0$/, '') + 'L';
    if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
    return String(n);
  }

  function formatDate(value) {
    if (!value) return '';
    var date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';
    return new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(date);
  }

  function relativeDate(value) {
    var date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';
    var diff = Date.now() - date.getTime();
    var day = 86400000;
    if (diff >= 0 && diff < day) return 'Today';
    if (diff >= day && diff < 2 * day) return 'Yesterday';
    if (diff >= 0 && diff < 30 * day) return Math.floor(diff / day) + ' days ago';
    return formatDate(value);
  }

  function isAllowedUrl(url) {
    var text = String(url || '').trim();
    if (!text || /\s/.test(text)) return false;
    if (text.charAt(0) === '/') return text.indexOf('//') !== 0 && text.indexOf('\\') === -1;
    try {
      var parsed = new URL(text);
      return parsed.protocol === 'http:' || parsed.protocol === 'https:';
    } catch (error) { return false; }
  }

  // ---------- GitHub API ----------
  var token = '';
  var gamesData = { version: 1, games: [] };
  var gamesSha = null;
  var settings = Object.assign({}, DEFAULT_SETTINGS);
  var settingsSha = null;
  var currentUser = null;
  var editingId = null;
  var slugAuto = false;
  var adminSearch = '';
  var adminStatus = '';
  var pendingConfirm = null;
  var flashTimer = null;
  var toastTimer = null;
  var previewTimers = {};

  function b64ToUtf8(b64) {
    var binary = atob(String(b64 || '').replace(/\s/g, ''));
    var bytes = new Uint8Array(binary.length);
    for (var i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }

  function utf8ToB64(text) {
    var bytes = new TextEncoder().encode(text);
    var binary = '';
    for (var i = 0; i < bytes.length; i += 1) binary += String.fromCharCode(bytes[i]);
    return btoa(binary);
  }

  async function gh(path, options) {
    options = options || {};
    var headers = {
      Authorization: 'Bearer ' + token,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28'
    };
    if (options.body) headers['Content-Type'] = 'application/json';
    var response;
    try {
      response = await fetch(API + path, { method: options.method || 'GET', headers: headers, body: options.body ? JSON.stringify(options.body) : undefined });
    } catch (error) {
      throw new Error('Could not reach GitHub. Check your connection and try again.');
    }
    var text = await response.text();
    var data = null;
    if (text) { try { data = JSON.parse(text); } catch (error) { data = text; } }
    if (!response.ok) {
      var message = data && data.message ? data.message : 'GitHub request failed (' + response.status + ')';
      var err = new Error(message);
      err.status = response.status;
      err.data = data;
      throw err;
    }
    return data;
  }

  async function fetchFile(path) {
    var data = await gh('/repos/' + OWNER + '/' + REPO + '/contents/' + path + '?ref=' + BRANCH);
    return { json: JSON.parse(b64ToUtf8(data.content)), sha: data.sha };
  }

  async function putFile(path, json, sha, message) {
    var body = { message: message, content: utf8ToB64(JSON.stringify(json, null, 2) + '\n'), branch: BRANCH };
    if (sha) body.sha = sha;
    return gh('/repos/' + OWNER + '/' + REPO + '/contents/' + path, { method: 'PUT', body: body });
  }

  // ---------- UI helpers ----------
  function showFlash(message, type) {
    var wrap = $('flash-wrap');
    var box = $('flash');
    $('flash-text').textContent = message;
    box.className = 'alert ' + (type === 'error' ? 'alert-error' : 'alert-success');
    box.querySelector('[data-icon]').innerHTML = icon(type === 'error' ? 'alert' : 'circle-check', 18);
    wrap.hidden = false;
    window.clearTimeout(flashTimer);
    flashTimer = window.setTimeout(function () { wrap.hidden = true; }, 10000);
  }

  function toast(message) {
    var el = $('toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { el.classList.remove('is-visible'); }, 2800);
  }

  function showErrors(containerId, listId, errors) {
    var box = $(containerId);
    var list = $(listId);
    list.innerHTML = '';
    errors.forEach(function (message) {
      var li = document.createElement('li');
      li.textContent = message;
      list.appendChild(li);
    });
    box.hidden = errors.length === 0;
    if (errors.length) box.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function setSidebar(open) {
    document.body.classList.toggle('sidebar-open', open);
    var toggle = document.querySelector('[data-sidebar-toggle]');
    if (toggle) toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  function confirmAction(message, okLabel, callback) {
    var dialog = $('confirm-dialog');
    $('confirm-message').textContent = message;
    dialog.querySelector('[data-confirm-ok]').textContent = okLabel || 'Delete';
    pendingConfirm = callback;
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else if (window.confirm(message)) { pendingConfirm = null; callback(); }
  }

  // ---------- Auth ----------
  function showLogin(errorMessage) {
    $('app-view').hidden = true;
    $('login-view').hidden = false;
    document.body.classList.remove('sidebar-open');
    var box = $('login-error');
    if (errorMessage) { $('login-error-text').textContent = errorMessage; box.hidden = false; }
    else box.hidden = true;
    $('gh-token').value = '';
    document.title = 'Admin · GameRift';
  }

  function showApp() {
    $('login-view').hidden = true;
    $('app-view').hidden = false;
    var login = currentUser && currentUser.login ? currentUser.login : OWNER;
    $('admin-user-name').textContent = login;
    $('admin-avatar').textContent = login.slice(0, 1).toUpperCase();
    applyThemeVars(settings.accent_color);
  }

  async function connectWithToken(candidate) {
    token = candidate;
    var repo = await gh('/repos/' + OWNER + '/' + REPO);
    if (!repo.permissions || !repo.permissions.push) {
      throw new Error('This token cannot write to ' + OWNER + '/' + REPO + '. Give it Contents: Read and write permission.');
    }
    try { currentUser = await gh('/user'); } catch (error) { currentUser = { login: repo.owner && repo.owner.login ? repo.owner.login : OWNER }; }
    var gamesFile = await fetchFile(PATHS.games);
    var settingsFile = await fetchFile(PATHS.settings);
    if (!gamesFile.json || !Array.isArray(gamesFile.json.games)) throw new Error('data/games.json is missing or has an unexpected shape.');
    gamesData = gamesFile.json;
    gamesSha = gamesFile.sha;
    settings = Object.assign({}, DEFAULT_SETTINGS, settingsFile.json || {});
    settingsSha = settingsFile.sha;
    window.sessionStorage.setItem(TOKEN_KEY, token);
    showApp();
    route();
  }

  function signOut() {
    window.sessionStorage.removeItem(TOKEN_KEY);
    token = '';
    currentUser = null;
    gamesData = { version: 1, games: [] };
    gamesSha = null;
    settings = Object.assign({}, DEFAULT_SETTINGS);
    settingsSha = null;
    pendingConfirm = null;
    showLogin(null);
    history.replaceState(null, '', location.pathname);
  }

  // ---------- Routing ----------
  function setActiveNav(view) {
    Array.prototype.forEach.call(document.querySelectorAll('.admin-nav a[data-view]'), function (link) {
      link.classList.toggle('is-active', link.getAttribute('data-view') === view);
    });
  }

  function hideViews() {
    Array.prototype.forEach.call(document.querySelectorAll('.admin-view'), function (section) { section.hidden = true; });
  }

  function route() {
    if ($('app-view').hidden) return;
    setSidebar(false);
    var raw = window.location.hash.replace(/^#\/?/, '');
    var parts = raw.split('/').filter(Boolean);
    var view = parts[0] || 'dashboard';
    if (view === 'edit' && parts[1]) { openEditor(Number(parts[1])); return; }
    if (view === 'new') { openEditor(null); return; }
    if (view === 'games') { showGames(); return; }
    if (view === 'settings') { showSettings(); return; }
    showDashboard();
  }

  function navigate(hash) {
    if (window.location.hash === hash) route();
    else window.location.hash = hash;
  }

  function showDashboard() {
    hideViews();
    $('view-dashboard').hidden = false;
    $('page-title').textContent = 'Dashboard';
    setActiveNav('dashboard');
    document.title = 'Dashboard · Admin · GameRift';
    renderDashboard();
    window.scrollTo({ top: 0 });
  }

  function showGames() {
    hideViews();
    $('view-games').hidden = false;
    $('page-title').textContent = 'Games';
    setActiveNav('games');
    document.title = 'Games · Admin · GameRift';
    $('admin-game-search').value = adminSearch;
    renderGamesList();
    window.scrollTo({ top: 0 });
  }

  function showSettings() {
    hideViews();
    $('view-settings').hidden = false;
    $('page-title').textContent = 'Site settings';
    setActiveNav('settings');
    document.title = 'Site settings · Admin · GameRift';
    fillSettingsForm();
    showErrors('settings-errors', 'settings-errors-list', []);
    window.scrollTo({ top: 0 });
  }

  // ---------- Dashboard ----------
  function renderDashboard() {
    var games = gamesData.games;
    var published = games.filter(function (game) { return game.status === 'published'; });
    var stats = {
      published: published.length,
      downloads: published.reduce(function (sum, game) { return sum + (Number(game.downloads) || 0); }, 0),
      drafts: games.filter(function (game) { return game.status === 'draft'; }).length,
      links: published.reduce(function (sum, game) { return sum + (game.links ? game.links.length : 0); }, 0),
      views: published.reduce(function (sum, game) { return sum + (Number(game.views) || 0); }, 0)
    };
    $('dashboard-stats').innerHTML =
      '<div class="admin-stat-card"><span class="admin-stat-icon">' + icon('gamepad', 22) + '</span><div><p>Published games</p><strong>' + formatNumber(stats.published) + '</strong><small>Visible on the storefront</small></div></div>' +
      '<div class="admin-stat-card"><span class="admin-stat-icon admin-stat-icon-violet">' + icon('download', 22) + '</span><div><p>Total downloads</p><strong>' + formatNumber(stats.downloads) + '</strong><small>Displayed on game pages</small></div></div>' +
      '<div class="admin-stat-card"><span class="admin-stat-icon admin-stat-icon-blue">' + icon('edit', 22) + '</span><div><p>Drafts</p><strong>' + formatNumber(stats.drafts) + '</strong><small>Hidden until published</small></div></div>' +
      '<div class="admin-stat-card"><span class="admin-stat-icon admin-stat-icon-orange">' + icon('link', 22) + '</span><div><p>Download links</p><strong>' + formatNumber(stats.links) + '</strong><small>PC, mobile, APK and ZIP</small></div></div>' +
      '<div class="admin-stat-card"><span class="admin-stat-icon admin-stat-icon-pink">' + icon('eye', 22) + '</span><div><p>Game page views</p><strong>' + formatNumber(stats.views) + '</strong><small>Displayed totals</small></div></div>';

    var recent = games.slice().sort(function (a, b) { return String(b.updated_at || '').localeCompare(String(a.updated_at || '')); }).slice(0, 5);
    if (!recent.length) {
      $('dashboard-recent').innerHTML = '<div class="empty-state empty-state-sm"><span class="empty-icon">' + icon('gamepad', 28) + '</span><h3>No games yet</h3><p>Add your first game and it will show up here.</p><a class="btn btn-primary btn-sm" href="#/new" data-view="new">' + icon('plus', 16) + ' Add a game</a></div>';
    } else {
      $('dashboard-recent').innerHTML = '<div class="table-wrap"><table class="admin-table"><thead><tr><th scope="col">Game</th><th scope="col">Status</th><th scope="col">Downloads</th><th scope="col">Updated</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>' +
        recent.map(function (game) {
          return '<tr><td><div class="table-game"><span class="table-thumb">' + (game.cover_image ? '<img src="' + esc(game.cover_image) + '" alt="" width="80" height="45" loading="lazy" referrerpolicy="no-referrer">' : icon('gamepad', 20)) + '</span><span class="table-game-copy"><a href="#/edit/' + game.id + '">' + esc(game.title) + '</a><small>/games/' + esc(game.slug) + '</small></span></div></td>' +
            '<td data-label="Status"><span class="status-pill status-' + esc(game.status) + '">' + (game.status === 'published' ? 'Published' : 'Draft') + '</span></td>' +
            '<td data-label="Downloads">' + formatNumber(game.downloads) + '</td><td class="table-muted" data-label="Updated">' + relativeDate(game.updated_at) + '</td>' +
            '<td class="table-actions" data-label="Actions"><a class="icon-btn icon-btn-sm" href="#/edit/' + game.id + '" aria-label="Edit ' + esc(game.title) + '">' + icon('edit', 16) + '</a></td></tr>';
        }).join('') + '</tbody></table></div>';
    }

    var top = published.slice().sort(function (a, b) { return (Number(b.downloads) || 0) - (Number(a.downloads) || 0); }).slice(0, 5);
    if (!top.length) $('dashboard-top').innerHTML = '<p class="panel-empty">Download numbers will appear once games are published.</p>';
    else $('dashboard-top').innerHTML = '<ol class="top-list">' + top.map(function (game, index) {
      return '<li><span class="top-rank">' + (index + 1) + '</span><span class="top-copy"><a href="#/edit/' + game.id + '">' + esc(game.title) + '</a><small>' + esc(game.category) + ' · ' + compactNumber(game.views) + ' views</small></span><span class="top-value">' + compactNumber(game.downloads) + '</span></li>';
    }).join('') + '</ol>';
  }

  // ---------- Games list ----------
  function renderGamesList() {
    var all = gamesData.games;
    var publishedCount = all.filter(function (game) { return game.status === 'published'; }).length;
    var draftCount = all.filter(function (game) { return game.status === 'draft'; }).length;
    $('game-tabs').innerHTML = [
      { value: '', label: 'All games', count: all.length },
      { value: 'published', label: 'Published', count: publishedCount },
      { value: 'draft', label: 'Drafts', count: draftCount }
    ].map(function (tab) {
      return '<button type="button" class="admin-tab' + (adminStatus === tab.value ? ' is-active' : '') + '" data-status-tab="' + tab.value + '">' + tab.label + ' <span>' + tab.count + '</span></button>';
    }).join('');

    var q = adminSearch.trim().toLowerCase();
    var list = all.filter(function (game) {
      var matchStatus = !adminStatus || game.status === adminStatus;
      var haystack = [game.title, game.slug, game.summary, game.category, game.developer].concat(game.tags || []).join(' ').toLowerCase();
      return matchStatus && (!q || haystack.indexOf(q) !== -1);
    }).sort(function (a, b) { return String(b.updated_at || '').localeCompare(String(a.updated_at || '')); });

    $('games-count').textContent = formatNumber(list.length) + (list.length === 1 ? ' game' : ' games');
    $('games-subtitle').textContent = q ? 'Matching “' + adminSearch.trim() + '”' + (adminStatus ? ' in ' + adminStatus + ' games.' : '.') : (adminStatus ? 'Showing ' + adminStatus + ' games only.' : 'All published games and drafts.');

    if (!list.length) {
      $('admin-games-list').innerHTML = '<div class="empty-state empty-state-sm"><span class="empty-icon">' + icon('inbox', 30) + '</span><h3>' + (q || adminStatus ? 'No games match this view' : 'Your catalogue is empty') + '</h3><p>' + (q || adminStatus ? 'Try a different search or switch back to all games.' : 'Add your first game to start building the storefront.') + '</p><div class="empty-actions">' + (q || adminStatus ? '<button class="btn btn-ghost btn-sm" type="button" data-clear-admin-filters>Clear filters</button>' : '') + '<a class="btn btn-primary btn-sm" href="#/new" data-view="new">' + icon('plus', 16) + ' Add a game</a></div></div>';
      return;
    }

    $('admin-games-list').innerHTML = '<div class="table-wrap"><table class="admin-table admin-games-table"><thead><tr><th scope="col">Game</th><th scope="col">Status</th><th scope="col">Platforms</th><th scope="col">Version</th><th scope="col">Downloads</th><th scope="col">Updated</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>' +
      list.map(function (game) {
        var platforms = (game.links || []).map(function (link) { return link.platform; }).filter(function (platform, index, arr) { return arr.indexOf(platform) === index; });
        var platformHtml = platforms.slice(0, 4).map(function (platform) {
          return '<span class="mini-platform" title="' + esc(PLATFORM_LABELS[platform] || platform) + '">' + icon(PLATFORM_ICONS[platform] || 'gamepad', 14) + ' ' + esc(PLATFORM_LABELS[platform] || platform) + '</span>';
        }).join('') + (platforms.length > 4 ? '<span class="mini-platform">+' + (platforms.length - 4) + '</span>' : '');
        return '<tr><td><div class="table-game"><span class="table-thumb">' + (game.cover_image ? '<img src="' + esc(game.cover_image) + '" alt="" width="80" height="45" loading="lazy" referrerpolicy="no-referrer">' : icon('gamepad', 20)) + '</span><span class="table-game-copy"><a href="#/edit/' + game.id + '">' + esc(game.title) + '</a><small>/games/' + esc(game.slug) + '</small></span></div></td>' +
          '<td data-label="Status"><span class="status-pill status-' + esc(game.status) + '">' + (game.status === 'published' ? 'Published' : 'Draft') + '</span></td>' +
          '<td data-label="Platforms"><div class="table-platforms">' + platformHtml + '</div></td>' +
          '<td class="table-muted" data-label="Version">v' + esc(game.version) + '</td>' +
          '<td data-label="Downloads">' + formatNumber(game.downloads) + '</td>' +
          '<td class="table-muted" data-label="Updated">' + relativeDate(game.updated_at) + '</td>' +
          '<td data-label="Actions"><div class="table-actions"><a class="icon-btn icon-btn-sm" href="#/edit/' + game.id + '" aria-label="Edit ' + esc(game.title) + '" title="Edit">' + icon('edit', 16) + '</a>' +
          (game.status === 'published' ? '<a class="icon-btn icon-btn-sm" href="/games/' + esc(game.slug) + '/" target="_blank" rel="noopener" aria-label="View ' + esc(game.title) + ' on the storefront" title="View on site">' + icon('external', 16) + '</a>' : '') +
          '<button class="icon-btn icon-btn-sm icon-btn-danger" type="button" data-delete-game="' + game.id + '" aria-label="Delete ' + esc(game.title) + '" title="Delete">' + icon('trash', 16) + '</button></div></td></tr>';
      }).join('') + '</tbody></table></div>';
  }

  // ---------- Game editor ----------
  function nextGameId() { return gamesData.games.reduce(function (max, game) { return Math.max(max, Number(game.id) || 0); }, 0) + 1; }
  function nextLinkId() {
    var max = 0;
    gamesData.games.forEach(function (game) { (game.links || []).forEach(function (link) { max = Math.max(max, Number(link.id) || 0); }); });
    return max + 1;
  }

  function blankLink() { return { id: null, platform: 'pc', label: '', url: '', size: '', version: '', is_primary: false }; }

  function makeLinkRow(link, index) {
    var row = document.createElement('div');
    row.className = 'link-row';
    row.setAttribute('data-link-row', '');
    row.innerHTML = '<input type="hidden" name="link_id" value="' + esc(link.id || '') + '">' +
      '<div class="link-row-top"><span class="link-row-number" data-link-number>' + String(index + 1).padStart(2, '0') + '</span><label class="radio-primary"><input type="radio" name="primary_link" value="' + index + '"' + (link.is_primary ? ' checked' : '') + '><span>Primary button</span></label><button type="button" class="icon-btn icon-btn-sm icon-btn-danger link-remove" data-remove-link aria-label="Remove download link">' + icon('trash', 16) + '</button></div>' +
      '<div class="link-grid"><div class="field"><span class="field-label">Platform</span><select name="link_platform" aria-label="Download platform">' +
      PLATFORMS.map(function (platform) { return '<option value="' + platform.value + '"' + (link.platform === platform.value ? ' selected' : '') + '>' + platform.label + '</option>'; }).join('') +
      '</select></div><div class="field link-label-field"><span class="field-label">Button label</span><input name="link_label" type="text" value="' + esc(link.label || '') + '" maxlength="60" placeholder="Download for PC" autocomplete="off" aria-label="Button label"></div>' +
      '<div class="field link-url-field"><span class="field-label">Download URL</span><input name="link_url" type="text" value="' + esc(link.url || '') + '" maxlength="2048" placeholder="https://cdn.example.com/game-pc.zip" autocomplete="off" spellcheck="false" inputmode="url" aria-label="Download URL"></div>' +
      '<div class="field"><span class="field-label">File size <span class="hint">optional</span></span><input name="link_size" type="text" value="' + esc(link.size || '') + '" maxlength="30" placeholder="8.6 GB" autocomplete="off" aria-label="File size"></div>' +
      '<div class="field"><span class="field-label">Version <span class="hint">optional</span></span><input name="link_version" type="text" value="' + esc(link.version || '') + '" maxlength="30" placeholder="2.4.1" autocomplete="off" aria-label="Version"></div></div>';
    return row;
  }

  function reindexLinkRows() {
    var rows = Array.prototype.slice.call(document.querySelectorAll('#link-rows [data-link-row]'));
    rows.forEach(function (row, index) {
      var number = row.querySelector('[data-link-number]');
      if (number) number.textContent = String(index + 1).padStart(2, '0');
      var radio = row.querySelector('input[name="primary_link"]');
      if (radio) radio.value = String(index);
      var remove = row.querySelector('[data-remove-link]');
      if (remove) remove.disabled = rows.length <= 1;
    });
    if (rows.length && !document.querySelector('#link-rows input[name="primary_link"]:checked')) {
      var first = rows[0].querySelector('input[name="primary_link"]');
      if (first) first.checked = true;
    }
  }

  function addLinkRow(link) {
    var rows = document.querySelectorAll('#link-rows [data-link-row]');
    var row = makeLinkRow(link || blankLink(), rows.length);
    $('link-rows').appendChild(row);
    reindexLinkRows();
    return row;
  }

  function refreshImagePreview(input) {
    if (!input) return;
    var preview = $(input.getAttribute('data-image-input'));
    if (!preview) return;
    var figure = preview.closest('.media-preview');
    var text = input.value.trim();
    var allowed = text && (text.charAt(0) === '/' || /^https?:\/\//i.test(text));
    if (!allowed) {
      preview.hidden = true;
      preview.removeAttribute('src');
      if (figure) figure.hidden = true;
      return;
    }
    preview.hidden = false;
    if (figure) figure.hidden = false;
    preview.src = text;
  }

  function updateCounters() {
    var summary = $('summary');
    if ($('summary-count')) $('summary-count').textContent = String(summary.value.length);
    var desc = $('site_description');
    if ($('site-description-count')) $('site-description-count').textContent = String(desc.value.length);
  }

  function openEditor(id) {
    hideViews();
    $('view-editor').hidden = false;
    var game = id ? gamesData.games.find(function (item) { return Number(item.id) === Number(id); }) : null;
    if (id && !game) { toast('That game could not be found.'); navigate('#/games'); return; }
    editingId = game ? Number(game.id) : null;
    slugAuto = !game;
    var data = game ? JSON.parse(JSON.stringify(game)) : {
      title: '', slug: '', summary: '', description: '', category: 'Action', tags: [], version: '1.0.0', size: '',
      cover_image: '', banner_image: '', screenshots: [], changelog: '', developer: '', publisher: '', release_date: '',
      featured: false, status: 'published', downloads: 0, views: 0, links: [Object.assign(blankLink(), { is_primary: true })]
    };
    if (!data.links || !data.links.length) data.links = [Object.assign(blankLink(), { is_primary: true })];

    $('category').innerHTML = CATEGORIES.map(function (category) { return '<option value="' + category + '">' + category + '</option>'; }).join('');
    $('game-id').value = editingId || '';
    $('title').value = data.title || '';
    $('slug').value = data.slug || '';
    $('category').value = data.category || 'Action';
    $('version').value = data.version || '1.0.0';
    $('developer').value = data.developer || '';
    $('publisher').value = data.publisher || '';
    $('release_date').value = data.release_date || '';
    $('size').value = data.size || '';
    $('summary').value = data.summary || '';
    $('description').value = data.description || '';
    $('tags').value = (data.tags || []).join(', ');
    $('cover_image').value = data.cover_image || '';
    $('banner_image').value = data.banner_image || '';
    $('screenshots').value = (data.screenshots || []).join('\n');
    $('status').value = data.status === 'draft' ? 'draft' : 'published';
    $('featured').checked = Boolean(data.featured);
    $('downloads').value = Number(data.downloads) || 0;
    $('views').value = Number(data.views) || 0;
    $('changelog').value = data.changelog || '';

    $('link-rows').innerHTML = '';
    data.links.forEach(function (link) { addLinkRow(link); });
    reindexLinkRows();
    refreshImagePreview($('cover_image'));
    refreshImagePreview($('banner_image'));
    updateCounters();
    showErrors('editor-errors', 'editor-errors-list', []);

    var isEdit = Boolean(game);
    $('page-title').textContent = isEdit ? 'Edit ' + data.title : 'Add a game';
    $('editor-side-title').textContent = isEdit ? 'Save your changes' : 'Ready to go live?';
    $('editor-side-copy').textContent = isEdit ? 'Update the game, its media or its download links. Saving commits to GitHub and triggers a Pages deploy.' : 'Fill in the basics and at least one download link. Saving commits to GitHub and triggers a Pages deploy.';
    $('save-game-btn').innerHTML = icon('save', 18) + ' ' + (isEdit ? 'Save changes' : 'Save game');
    $('view-game-link').hidden = !isEdit;
    if (isEdit) $('view-game-link').href = '/games/' + data.slug + '/';
    $('delete-game-form').hidden = !isEdit;
    setActiveNav(isEdit ? 'games' : 'new');
    document.title = (isEdit ? 'Edit ' + data.title : 'Add a game') + ' · Admin · GameRift';
    window.scrollTo({ top: 0 });
  }

  function collectLinks() {
    var rows = Array.prototype.slice.call(document.querySelectorAll('#link-rows [data-link-row]'));
    var links = [];
    rows.forEach(function (row) {
      var label = row.querySelector('[name="link_label"]').value.trim();
      var url = row.querySelector('[name="link_url"]').value.trim();
      var size = row.querySelector('[name="link_size"]').value.trim();
      var version = row.querySelector('[name="link_version"]').value.trim();
      var platform = row.querySelector('[name="link_platform"]').value;
      if (!label && !url && !size && !version) return;
      var radio = row.querySelector('input[name="primary_link"]');
      links.push({
        id: Number(row.querySelector('[name="link_id"]').value) || null,
        platform: platform,
        label: label,
        url: url,
        size: size,
        version: version,
        is_primary: Boolean(radio && radio.checked)
      });
    });
    return links;
  }

  function readGameForm() {
    var title = value('title').trim();
    var rawTags = value('tags').split(',').map(function (tag) { return tag.trim().toLowerCase().replace(/\s+/g, ' '); }).filter(Boolean);
    var tags = rawTags.filter(function (tag, index) { return rawTags.indexOf(tag) === index; });
    var screenshots = value('screenshots').split(/\r?\n/).map(function (line) { return line.trim(); }).filter(Boolean);
    return {
      id: editingId,
      title: title,
      slug: slugify(value('slug') || title) || ('game-' + Date.now().toString(36)),
      summary: value('summary').trim(),
      description: value('description').trim(),
      category: value('category'),
      tags: tags,
      version: value('version').trim(),
      size: value('size').trim(),
      cover_image: value('cover_image').trim(),
      banner_image: value('banner_image').trim(),
      screenshots: screenshots,
      changelog: value('changelog').trim(),
      developer: value('developer').trim(),
      publisher: value('publisher').trim(),
      release_date: value('release_date').trim(),
      featured: checked('featured'),
      status: value('status') === 'draft' ? 'draft' : 'published',
      downloads: num(value('downloads'), 0),
      views: num(value('views'), 0),
      links: collectLinks()
    };
  }

  function validateGame(game) {
    var errors = [];
    if (game.title.length < 2) errors.push('Title must be at least 2 characters.');
    if (game.title.length > 120) errors.push('Title must be 120 characters or fewer.');
    if (game.summary.length < 10) errors.push('Summary must be at least 10 characters.');
    if (game.summary.length > 320) errors.push('Summary must be 320 characters or fewer.');
    if (game.description.length < 20) errors.push('Description must be at least 20 characters.');
    if (game.version.length < 1) errors.push('Version is required.');
    if (CATEGORIES.indexOf(game.category) === -1) errors.push('Choose a valid genre.');
    if (game.release_date && !/^\d{4}-\d{2}-\d{2}$/.test(game.release_date)) errors.push('Release date must use the YYYY-MM-DD format.');
    if (game.tags.length > 10) errors.push('Use 10 tags or fewer.');
    game.tags.forEach(function (tag) {
      if (tag.length < 2 || tag.length > 24) errors.push('Tag "' + tag + '" must be 2 to 24 characters.');
      else if (!/^[a-z0-9][a-z0-9 +._-]*$/.test(tag)) errors.push('Tag "' + tag + '" can use letters, numbers, spaces and + . _ - only.');
    });
    if (game.cover_image && !isAllowedUrl(game.cover_image)) errors.push('Cover image must be an https:// URL or a path starting with /.');
    if (game.banner_image && !isAllowedUrl(game.banner_image)) errors.push('Banner image must be an https:// URL or a path starting with /.');
    if (game.screenshots.length > 12) errors.push('Add 12 screenshots or fewer.');
    game.screenshots.forEach(function (url, index) { if (!isAllowedUrl(url)) errors.push('Screenshot ' + (index + 1) + ' must be an https:// URL or a path starting with /.'); });
    if (!game.links.length) errors.push('Add at least one download link so visitors have something to click.');
    game.links.forEach(function (link, index) {
      var n = index + 1;
      if (!link.label) errors.push('Download ' + n + ': add a button label, for example "Download for PC".');
      else if (link.label.length > 60) errors.push('Download ' + n + ': label must be 60 characters or fewer.');
      if (!link.url) errors.push('Download ' + n + ': paste the download URL.');
      else if (!isAllowedUrl(link.url)) errors.push('Download ' + n + ': URL must start with https://, http:// or /.');
      if (link.size.length > 30) errors.push('Download ' + n + ': size must be 30 characters or fewer.');
      if (link.version.length > 30) errors.push('Download ' + n + ': version must be 30 characters or fewer.');
    });
    var slugClash = gamesData.games.some(function (item) { return item.slug === game.slug && Number(item.id) !== Number(game.id); });
    if (slugClash) errors.push('That slug is already in use. Choose a different one.');
    return errors;
  }

  async function saveGame(event) {
    event.preventDefault();
    if (!gamesData) return;
    var raw = readGameForm();
    var errors = validateGame(raw);
    showErrors('editor-errors', 'editor-errors-list', errors);
    if (errors.length) return;

    var button = $('save-game-btn');
    var oldButton = button.innerHTML;
    button.disabled = true;
    button.textContent = 'Committing to GitHub…';

    var next = JSON.parse(JSON.stringify(gamesData));
    var now = new Date().toISOString();
    var isNew = !raw.id;
    var targetId = raw.id || nextGameId();
    var existing = isNew ? null : next.games.find(function (item) { return Number(item.id) === Number(raw.id); });
    var existingLinks = existing && existing.links ? existing.links : [];
    var linkId = nextLinkId();
    var links = raw.links.map(function (link) {
      var old = link.id ? existingLinks.find(function (item) { return Number(item.id) === Number(link.id); }) : null;
      return {
        id: old ? Number(old.id) : linkId++,
        platform: link.platform, label: link.label, url: link.url, size: link.size, version: link.version,
        is_primary: link.is_primary, downloads: old ? Number(old.downloads) || 0 : 0
      };
    });
    if (!links.some(function (link) { return link.is_primary; }) && links.length) links[0].is_primary = true;

    var game = {
      id: targetId, title: raw.title, slug: raw.slug, summary: raw.summary, description: raw.description,
      category: raw.category, tags: raw.tags, version: raw.version, size: raw.size, cover_image: raw.cover_image,
      banner_image: raw.banner_image, screenshots: raw.screenshots, changelog: raw.changelog, developer: raw.developer,
      publisher: raw.publisher, release_date: raw.release_date, featured: raw.featured, status: raw.status,
      views: raw.views, downloads: raw.downloads, created_at: existing ? existing.created_at : now, updated_at: now, links: links
    };
    if (isNew) next.games.push(game);
    else next.games = next.games.map(function (item) { return Number(item.id) === Number(raw.id) ? game : item; });

    try {
      var response = await putFile(PATHS.games, next, gamesSha, (isNew ? 'Add game: ' : 'Update game: ') + game.title);
      gamesData = next;
      gamesSha = response.content.sha;
      showFlash('Saved “' + game.title + '”. Commit pushed to GitHub; Pages is redeploying (usually 1–2 minutes).', 'success');
      toast('Committed to GitHub');
      editingId = game.id;
      if (window.location.hash === '#/edit/' + game.id) openEditor(game.id);
      else navigate('#/edit/' + game.id);
    } catch (error) {
      var message = error && error.message ? error.message : 'Could not save to GitHub.';
      if (error && error.status === 409) message = 'The file changed on GitHub since you opened the admin. Refresh the page and try again.';
      showErrors('editor-errors', 'editor-errors-list', [message]);
    } finally {
      button.disabled = false;
      button.innerHTML = oldButton;
    }
  }

  function deleteGame(id) {
    var game = gamesData.games.find(function (item) { return Number(item.id) === Number(id); });
    if (!game) return;
    confirmAction('Delete “' + game.title + '”? This removes the game and all of its download links from the repository. This cannot be undone.', 'Delete', async function () {
      var next = JSON.parse(JSON.stringify(gamesData));
      next.games = next.games.filter(function (item) { return Number(item.id) !== Number(id); });
      try {
        var response = await putFile(PATHS.games, next, gamesSha, 'Delete game: ' + game.title);
        gamesData = next;
        gamesSha = response.content.sha;
        showFlash('Deleted “' + game.title + '”. The commit is pushed; Pages is redeploying.', 'success');
        navigate('#/games');
      } catch (error) {
        showFlash('Could not delete: ' + (error.message || 'GitHub request failed.'), 'error');
      }
    });
  }

  // ---------- Settings ----------
  function applyThemeVars(hex) {
    var clean = String(hex || '').replace('#', '');
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) return;
    var rgb = [0, 2, 4].map(function (i) { return parseInt(clean.slice(i, i + 2), 16); }).join(', ');
    document.documentElement.style.setProperty('--accent', '#' + clean.toLowerCase());
    document.documentElement.style.setProperty('--accent-rgb', rgb);
  }

  function fillSettingsForm() {
    ['site_name', 'site_tagline', 'site_description', 'hero_title', 'hero_subtitle', 'footer_note', 'twitter_handle'].forEach(function (key) {
      var el = $(key);
      if (el) el.value = settings[key] || '';
    });
    $('accent_color').value = /^#[0-9a-fA-F]{6}$/.test(settings.accent_color || '') ? settings.accent_color : '#c8ff3d';
    updateCounters();
    applyThemeVars($('accent_color').value);
  }

  function readSettingsForm() {
    var handle = value('twitter_handle').trim();
    return {
      site_name: value('site_name').trim(),
      site_tagline: value('site_tagline').trim(),
      site_description: value('site_description').trim(),
      hero_title: value('hero_title').trim(),
      hero_subtitle: value('hero_subtitle').trim(),
      accent_color: value('accent_color').trim().toLowerCase(),
      footer_note: value('footer_note').trim(),
      twitter_handle: handle ? '@' + handle.replace(/^@/, '') : ''
    };
  }

  function validateSettings(next) {
    var errors = [];
    if (next.site_name.length < 2 || next.site_name.length > 40) errors.push('Site name must be 2 to 40 characters.');
    if (next.site_tagline.length < 5 || next.site_tagline.length > 140) errors.push('Tagline must be 5 to 140 characters.');
    if (next.site_description.length < 30 || next.site_description.length > 320) errors.push('Meta description must be 30 to 320 characters.');
    if (next.hero_title.length < 5 || next.hero_title.length > 90) errors.push('Hero headline must be 5 to 90 characters.');
    if (next.hero_subtitle.length < 10 || next.hero_subtitle.length > 300) errors.push('Hero subtitle must be 10 to 300 characters.');
    if (!/^#[0-9a-f]{6}$/.test(next.accent_color)) errors.push('Accent colour must be a hex value like #c8ff3d.');
    if (next.footer_note.length > 180) errors.push('Footer note must be 180 characters or fewer.');
    if (next.twitter_handle && !/^@[A-Za-z0-9_]{1,15}$/.test(next.twitter_handle)) errors.push('X / Twitter handle can use up to 15 letters, numbers and underscores.');
    return errors;
  }

  async function saveSettings(event) {
    event.preventDefault();
    var next = readSettingsForm();
    var errors = validateSettings(next);
    showErrors('settings-errors', 'settings-errors-list', errors);
    if (errors.length) return;
    var button = $('save-settings-btn');
    var old = button.innerHTML;
    button.disabled = true;
    button.textContent = 'Committing to GitHub…';
    try {
      var response = await putFile(PATHS.settings, next, settingsSha, 'Update site settings');
      settings = next;
      settingsSha = response.content.sha;
      applyThemeVars(settings.accent_color);
      showFlash('Settings saved. Commit pushed to GitHub; Pages is redeploying (usually 1–2 minutes).', 'success');
      toast('Settings committed');
    } catch (error) {
      var message = error && error.message ? error.message : 'Could not save settings.';
      if (error && error.status === 409) message = 'The settings file changed on GitHub since you opened the admin. Refresh the page and try again.';
      showErrors('settings-errors', 'settings-errors-list', [message]);
    } finally {
      button.disabled = false;
      button.innerHTML = old;
    }
  }

  // ---------- Event wiring ----------
  function wireEvents() {
    $('login-form').addEventListener('submit', async function (event) {
      event.preventDefault();
      var candidate = $('gh-token').value.trim();
      if (!candidate) { showLogin('Paste a GitHub fine-grained token first.'); return; }
      var button = $('login-submit');
      var old = button.innerHTML;
      button.disabled = true;
      button.textContent = 'Checking token…';
      try {
        await connectWithToken(candidate);
        showFlash('Connected. Your repository data is loaded.', 'success');
      } catch (error) {
        window.sessionStorage.removeItem(TOKEN_KEY);
        token = '';
        showLogin(error && error.message ? error.message : 'Could not connect to GitHub.');
      } finally {
        button.disabled = false;
        button.innerHTML = old;
        hydrateIcons(button);
      }
    });

    $('sign-out-btn').addEventListener('click', signOut);
    $('flash-dismiss').addEventListener('click', function () { $('flash-wrap').hidden = true; });

    document.addEventListener('click', function (event) {
      var viewLink = event.target.closest('[data-view]');
      if (viewLink) {
        var target = viewLink.getAttribute('data-view');
        if (target === 'new') { event.preventDefault(); navigate('#/new'); }
        else if (target === 'games') { event.preventDefault(); navigate('#/games'); }
        else if (target === 'settings') { event.preventDefault(); navigate('#/settings'); }
        else if (target === 'dashboard') { event.preventDefault(); navigate('#/dashboard'); }
        setSidebar(false);
        return;
      }
      var statusTab = event.target.closest('[data-status-tab]');
      if (statusTab) { adminStatus = statusTab.getAttribute('data-status-tab'); renderGamesList(); return; }
      var deleteBtn = event.target.closest('[data-delete-game]');
      if (deleteBtn) { deleteGame(Number(deleteBtn.getAttribute('data-delete-game'))); return; }
      var clearBtn = event.target.closest('[data-clear-admin-filters]');
      if (clearBtn) { adminSearch = ''; adminStatus = ''; $('admin-game-search').value = ''; renderGamesList(); return; }
      var tagChip = event.target.closest('[data-tag-chip]');
      if (tagChip) return;
    });

    $('admin-game-search').addEventListener('input', function (event) {
      adminSearch = event.target.value;
      renderGamesList();
    });

    var sidebarToggle = document.querySelector('[data-sidebar-toggle]');
    if (sidebarToggle) sidebarToggle.addEventListener('click', function () { setSidebar(!document.body.classList.contains('sidebar-open')); });
    Array.prototype.forEach.call(document.querySelectorAll('[data-sidebar-close]'), function (el) {
      el.addEventListener('click', function () { setSidebar(false); });
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && document.body.classList.contains('sidebar-open')) setSidebar(false);
    });

    // Login password toggle.
    Array.prototype.forEach.call(document.querySelectorAll('[data-password-toggle]'), function (button) {
      button.addEventListener('click', function () {
        var input = $('gh-token');
        var show = input.type === 'password';
        input.type = show ? 'text' : 'password';
        button.setAttribute('aria-pressed', show ? 'true' : 'false');
        button.setAttribute('aria-label', show ? 'Hide token' : 'Show token');
      });
    });

    // Game form fields.
    $('title').addEventListener('input', function () {
      if (slugAuto) $('slug').value = slugify($('title').value);
    });
    $('slug').addEventListener('input', function () { slugAuto = false; });
    $('summary').addEventListener('input', updateCounters);
    $('site_description').addEventListener('input', updateCounters);
    $('accent_color').addEventListener('input', function () {
      applyThemeVars($('accent_color').value);
      toast('Preview updated — save to apply it site-wide');
    });
    ['cover_image', 'banner_image'].forEach(function (id) {
      var input = $(id);
      if (!input) return;
      input.addEventListener('input', function () {
        window.clearTimeout(previewTimers[id]);
        previewTimers[id] = window.setTimeout(function () { refreshImagePreview(input); }, 550);
      });
      input.addEventListener('change', function () {
        window.clearTimeout(previewTimers[id]);
        refreshImagePreview(input);
      });
    });

    $('add-link-btn').addEventListener('click', function () {
      var row = addLinkRow(blankLink());
      var input = row.querySelector('[name="link_label"]');
      if (input) input.focus();
      row.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    $('link-rows').addEventListener('click', function (event) {
      var remove = event.target.closest('[data-remove-link]');
      if (!remove) return;
      var row = remove.closest('[data-link-row]');
      var rows = Array.prototype.slice.call(document.querySelectorAll('#link-rows [data-link-row]'));
      if (rows.length <= 1) {
        Array.prototype.forEach.call(row.querySelectorAll('input[type="text"]'), function (input) { input.value = ''; });
        var hiddenId = row.querySelector('[name="link_id"]');
        if (hiddenId) hiddenId.value = '';
        var select = row.querySelector('[name="link_platform"]');
        if (select) select.value = 'pc';
        var radio = row.querySelector('input[name="primary_link"]');
        if (radio) radio.checked = true;
        return;
      }
      var hadPrimary = row.querySelector('input[name="primary_link"]').checked;
      row.remove();
      reindexLinkRows();
      if (hadPrimary) {
        var first = document.querySelector('#link-rows input[name="primary_link"]');
        if (first) first.checked = true;
      }
    });

    $('link-rows').addEventListener('change', function (event) {
      var target = event.target;
      if (!target || target.name !== 'link_platform') return;
      var row = target.closest('[data-link-row]');
      if (!row) return;
      var label = row.querySelector('[name="link_label"]');
      if (label && !label.value.trim()) label.value = PLATFORM_BUTTON_LABELS[target.value] || 'Download';
    });

    $('game-form').addEventListener('submit', saveGame);
    $('settings-form').addEventListener('submit', saveSettings);
    $('delete-game-form').addEventListener('submit', function (event) {
      event.preventDefault();
      if (editingId) deleteGame(editingId);
    });

    var dialog = $('confirm-dialog');
    dialog.querySelector('[data-confirm-cancel]').addEventListener('click', function () { pendingConfirm = null; dialog.close(); });
    dialog.querySelector('[data-confirm-ok]').addEventListener('click', function () {
      var callback = pendingConfirm;
      pendingConfirm = null;
      dialog.close();
      if (callback) callback();
    });
    dialog.addEventListener('click', function (event) { if (event.target === dialog) { pendingConfirm = null; dialog.close(); } });
    dialog.addEventListener('cancel', function () { pendingConfirm = null; });

    window.addEventListener('hashchange', route);
  }

  async function init() {
    hydrateIcons(document);
    wireEvents();
    var saved = window.sessionStorage.getItem(TOKEN_KEY);
    if (saved) {
      try {
        await connectWithToken(saved);
        return;
      } catch (error) {
        window.sessionStorage.removeItem(TOKEN_KEY);
        token = '';
        showLogin('Your saved GitHub session is no longer valid. Paste a token to reconnect.');
        return;
      }
    }
    showLogin(null);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
