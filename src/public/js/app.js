(function () {
  'use strict';

  var header = document.querySelector('[data-site-header]');
  var menuPanel = document.querySelector('[data-mobile-menu]');
  var searchPanel = document.querySelector('[data-search-panel]');
  var menuButtons = Array.prototype.slice.call(document.querySelectorAll('[data-menu-toggle]'));
  var searchButtons = Array.prototype.slice.call(document.querySelectorAll('[data-search-toggle]'));
  var toastEl = document.querySelector('[data-toast]');
  var toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.classList.remove('is-visible');
    }, 2600);
  }

  function setExpanded(buttons, expanded) {
    buttons.forEach(function (button) {
      button.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    });
  }

  function closeMenu() {
    if (!menuPanel) return;
    menuPanel.hidden = true;
    setExpanded(menuButtons, false);
  }

  function closeSearch() {
    if (!searchPanel) return;
    searchPanel.hidden = true;
    setExpanded(searchButtons, false);
  }

  function toggleMenu() {
    if (!menuPanel) return;
    var willOpen = menuPanel.hidden;
    closeSearch();
    menuPanel.hidden = !willOpen;
    setExpanded(menuButtons, willOpen);
  }

  function toggleSearch() {
    if (!searchPanel) return;
    var willOpen = searchPanel.hidden;
    closeMenu();
    searchPanel.hidden = !willOpen;
    setExpanded(searchButtons, willOpen);
    if (willOpen) {
      if (window.scrollY > 140) window.scrollTo({ top: 0, behavior: 'smooth' });
      var input = searchPanel.querySelector('input[type="search"]');
      if (input) window.setTimeout(function () { input.focus(); }, 80);
    }
  }

  menuButtons.forEach(function (button) {
    button.addEventListener('click', toggleMenu);
  });
  searchButtons.forEach(function (button) {
    button.addEventListener('click', function (event) {
      if (button.tagName === 'A') event.preventDefault();
      toggleSearch();
    });
  });

  document.addEventListener('click', function (event) {
    if (!header) return;
    if (header.contains(event.target)) return;
    closeMenu();
    closeSearch();
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      closeMenu();
      closeSearch();
    }
  });

  function onScroll() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Static catalogue filtering (works on GitHub Pages with no server).
  var browseRoot = document.querySelector('[data-browse]');
  if (browseRoot) {
    var filterForm = browseRoot.querySelector('[data-filter-form]');
    var grid = document.getElementById('browse-grid');
    var cards = grid ? Array.prototype.slice.call(grid.querySelectorAll('[data-game-card]')) : [];
    var qInput = document.getElementById('filter-q');
    var categorySelect = document.getElementById('filter-category');
    var platformSelect = document.getElementById('filter-platform');
    var sortSelect = document.getElementById('filter-sort');
    var tagInput = document.getElementById('filter-tag');
    var headingEl = document.getElementById('browse-heading');
    var eyebrowEl = document.getElementById('browse-eyebrow');
    var leadEl = document.getElementById('browse-lead');
    var countEl = document.getElementById('browse-count');
    var countLabelEl = document.getElementById('browse-count-label');
    var sortLabelEl = document.getElementById('browse-sort-label');
    var activeWrap = document.getElementById('active-filters');
    var emptyEl = document.getElementById('browse-empty');
    var tagCloud = document.getElementById('tag-cloud');
    var siteNameMeta = document.querySelector('meta[property="og:site_name"]');
    var siteName = siteNameMeta ? siteNameMeta.getAttribute('content') : 'GameRift';
    var SORT_LABELS = { popular: 'Most downloaded', latest: 'Newest first', updated: 'Recently updated', title: 'A to Z' };
    var DEFAULTS = { q: '', category: '', platform: '', tag: '', sort: 'popular' };

    function hasOption(select, value) {
      if (!select || !value) return false;
      return Array.prototype.some.call(select.options, function (option) { return option.value === value; });
    }

    function normaliseState(state) {
      var sort = state.sort && SORT_LABELS[state.sort] ? state.sort : 'popular';
      return {
        q: String(state.q || '').trim().slice(0, 100),
        category: hasOption(categorySelect, state.category) ? state.category : '',
        platform: hasOption(platformSelect, state.platform) ? state.platform : '',
        tag: String(state.tag || '').trim().toLowerCase().slice(0, 30),
        sort: sort
      };
    }

    function stateFromUrl() {
      var params = new URLSearchParams(window.location.search);
      return normaliseState({
        q: params.get('q') || '',
        category: params.get('category') || '',
        platform: params.get('platform') || '',
        tag: params.get('tag') || '',
        sort: params.get('sort') || 'popular'
      });
    }

    function stateFromForm() {
      return normaliseState({
        q: qInput ? qInput.value : '',
        category: categorySelect ? categorySelect.value : '',
        platform: platformSelect ? platformSelect.value : '',
        tag: tagInput ? tagInput.value : '',
        sort: sortSelect ? sortSelect.value : 'popular'
      });
    }

    function stateUrl(state) {
      var params = new URLSearchParams();
      if (state.q) params.set('q', state.q);
      if (state.category) params.set('category', state.category);
      if (state.platform) params.set('platform', state.platform);
      if (state.tag) params.set('tag', state.tag);
      if (state.sort !== 'popular') params.set('sort', state.sort);
      var qs = params.toString();
      return '/games/' + (qs ? '?' + qs : '');
    }

    function platformLabel(value) {
      if (!platformSelect) return value;
      var option = platformSelect.querySelector('option[value="' + value + '"]');
      return option ? option.textContent : value;
    }

    function sortCards(state) {
      var sorted = cards.slice().sort(function (a, b) {
        if (state.sort === 'title') return a.getAttribute('data-title').localeCompare(b.getAttribute('data-title'));
        if (state.sort === 'latest') return b.getAttribute('data-created').localeCompare(a.getAttribute('data-created'));
        if (state.sort === 'updated') return b.getAttribute('data-updated').localeCompare(a.getAttribute('data-updated'));
        return Number(b.getAttribute('data-downloads')) - Number(a.getAttribute('data-downloads'));
      });
      sorted.forEach(function (card) { grid.appendChild(card); });
    }

    function addPill(label, onClick) {
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'filter-pill';
      button.appendChild(document.createTextNode(label + ' '));
      var close = document.createElement('span');
      close.setAttribute('aria-hidden', 'true');
      close.textContent = '×';
      button.appendChild(close);
      button.addEventListener('click', onClick);
      activeWrap.appendChild(button);
    }

    function applyState(rawState, push) {
      var state = normaliseState(rawState);
      if (qInput) qInput.value = state.q;
      if (categorySelect) categorySelect.value = state.category;
      if (platformSelect) platformSelect.value = state.platform;
      if (sortSelect) sortSelect.value = state.sort;
      if (tagInput) tagInput.value = state.tag;

      var query = state.q.toLowerCase();
      var visible = 0;
      cards.forEach(function (card) {
        var search = card.getAttribute('data-search') || '';
        var category = card.getAttribute('data-category') || '';
        var platforms = (card.getAttribute('data-platforms') || '').split(' ');
        var tags = (card.getAttribute('data-tags') || '').split('|');
        var matches = (!query || search.indexOf(query) !== -1) &&
          (!state.category || category === state.category) &&
          (!state.platform || platforms.indexOf(state.platform) !== -1) &&
          (!state.tag || tags.indexOf(state.tag) !== -1);
        card.hidden = !matches;
        if (matches) visible += 1;
      });
      sortCards(state);

      Array.prototype.forEach.call(browseRoot.querySelectorAll('[data-tag-chip]'), function (chip) {
        chip.classList.toggle('is-active', chip.getAttribute('data-tag-chip') === state.tag);
      });

      if (countEl) countEl.textContent = visible.toLocaleString('en-IN');
      if (countLabelEl) countLabelEl.textContent = visible === 1 ? 'game' : 'games';
      if (sortLabelEl) sortLabelEl.textContent = SORT_LABELS[state.sort];

      var heading = 'Browse all games';
      var eyebrow = 'The full catalogue';
      var title = 'Browse games — Download PC, Android & APK games | ' + siteName;
      if (state.q) {
        heading = 'Results for “' + state.q + '”';
        eyebrow = 'Search';
        title = 'Search: “' + state.q + '” — ' + siteName;
      } else if (state.category && state.tag) {
        heading = state.category + ' games tagged ' + state.tag;
        eyebrow = 'Filtered catalogue';
        title = state.category + ' games tagged ' + state.tag + ' — ' + siteName;
      } else if (state.category) {
        heading = state.category + ' games';
        eyebrow = 'Genre';
        title = state.category + ' games — Download free | ' + siteName;
      } else if (state.tag) {
        heading = 'Games tagged ' + state.tag;
        eyebrow = 'Tag';
        title = 'Games tagged ' + state.tag + ' — Download free | ' + siteName;
      } else if (state.platform) {
        heading = platformLabel(state.platform) + ' games';
        eyebrow = 'Platform';
        title = platformLabel(state.platform) + ' games — Download free | ' + siteName;
      }
      if (headingEl) headingEl.textContent = heading;
      if (eyebrowEl) eyebrowEl.textContent = eyebrow;
      if (leadEl) leadEl.textContent = visible.toLocaleString('en-IN') + ' ' + (visible === 1 ? 'game' : 'games') + ' found · sorted by ' + SORT_LABELS[state.sort].toLowerCase() + '.';
      document.title = title;

      activeWrap.innerHTML = '';
      var activeCount = 0;
      if (state.q) { activeCount += 1; addPill('Search: “' + state.q + '”', function () { applyState(Object.assign({}, state, { q: '' }), true); }); }
      if (state.category) { activeCount += 1; addPill('Genre: ' + state.category, function () { applyState(Object.assign({}, state, { category: '' }), true); }); }
      if (state.platform) { activeCount += 1; addPill('Platform: ' + platformLabel(state.platform), function () { applyState(Object.assign({}, state, { platform: '' }), true); }); }
      if (state.tag) { activeCount += 1; addPill('Tag: ' + state.tag, function () { applyState(Object.assign({}, state, { tag: '' }), true); }); }
      if (state.sort !== 'popular') { activeCount += 1; addPill('Sort: ' + SORT_LABELS[state.sort], function () { applyState(Object.assign({}, state, { sort: 'popular' }), true); }); }
      if (activeCount) {
        var clear = document.createElement('button');
        clear.type = 'button';
        clear.className = 'active-filters-clear';
        clear.textContent = 'Clear all';
        clear.addEventListener('click', function () { applyState(Object.assign({}, DEFAULTS), true); });
        activeWrap.appendChild(clear);
      }
      activeWrap.hidden = activeCount === 0;

      if (emptyEl) emptyEl.hidden = visible !== 0;
      if (grid) grid.hidden = visible === 0;

      var headerQ = document.getElementById('header-q');
      if (headerQ) headerQ.value = state.q;
      if (push) window.history.pushState({}, '', stateUrl(state));
    }

    if (filterForm) {
      filterForm.addEventListener('submit', function (event) {
        event.preventDefault();
        applyState(stateFromForm(), true);
      });
      Array.prototype.forEach.call(filterForm.querySelectorAll('select'), function (select) {
        select.addEventListener('change', function () { applyState(stateFromForm(), true); });
      });
    }
    if (tagCloud) {
      tagCloud.addEventListener('click', function (event) {
        var chip = event.target.closest('[data-tag-chip]');
        if (!chip) return;
        var current = stateFromUrl();
        var tag = chip.getAttribute('data-tag-chip');
        applyState(Object.assign({}, current, { tag: current.tag === tag ? '' : tag }), true);
      });
    }
    var resetLink = document.getElementById('filter-reset');
    if (resetLink) {
      resetLink.addEventListener('click', function (event) {
        event.preventDefault();
        applyState(Object.assign({}, DEFAULTS), true);
      });
    }
    Array.prototype.forEach.call(document.querySelectorAll('[data-clear-filters]'), function (button) {
      button.addEventListener('click', function () { applyState(Object.assign({}, DEFAULTS), true); });
    });
    window.addEventListener('popstate', function () { applyState(stateFromUrl(), false); });
    applyState(stateFromUrl(), false);
  }

  // Screenshot lightbox.
  var galleryItems = Array.prototype.slice.call(document.querySelectorAll('[data-gallery-item]'));
  var lightbox = document.getElementById('lightbox');
  var lightboxImage = document.getElementById('lightbox-image');
  var lightboxCaption = document.getElementById('lightbox-caption');
  var lightboxIndex = 0;

  function renderLightbox() {
    if (!lightboxImage || !galleryItems.length) return;
    var item = galleryItems[lightboxIndex];
    lightboxImage.src = item.getAttribute('data-full') || '';
    lightboxImage.alt = item.getAttribute('data-alt') || 'Game screenshot';
    if (lightboxCaption) {
      lightboxCaption.textContent = (lightboxIndex + 1) + ' of ' + galleryItems.length + ' · ' + (item.getAttribute('data-alt') || '');
    }
  }

  function stepLightbox(direction) {
    if (!galleryItems.length) return;
    lightboxIndex = (lightboxIndex + direction + galleryItems.length) % galleryItems.length;
    renderLightbox();
  }

  if (lightbox && lightboxImage) {
    galleryItems.forEach(function (item, index) {
      item.addEventListener('click', function () {
        lightboxIndex = index;
        renderLightbox();
        if (typeof lightbox.showModal === 'function') lightbox.showModal();
        else lightbox.setAttribute('open', '');
      });
    });

    var closeBtn = lightbox.querySelector('[data-lightbox-close]');
    var prevBtn = lightbox.querySelector('[data-lightbox-prev]');
    var nextBtn = lightbox.querySelector('[data-lightbox-next]');

    if (closeBtn) closeBtn.addEventListener('click', function () { lightbox.close(); });
    if (prevBtn) prevBtn.addEventListener('click', function () { stepLightbox(-1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { stepLightbox(1); });

    lightbox.addEventListener('click', function (event) {
      if (event.target === lightbox) lightbox.close();
    });

    lightbox.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowLeft') stepLightbox(-1);
      if (event.key === 'ArrowRight') stepLightbox(1);
    });

    lightbox.addEventListener('close', function () {
      lightboxImage.removeAttribute('src');
    });
  }

  // Copy-to-clipboard buttons.
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand('copy');
        resolve();
      } catch (error) {
        reject(error);
      } finally {
        document.body.removeChild(area);
      }
    });
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-copy-url]'), function (button) {
    button.addEventListener('click', function () {
      var url = button.getAttribute('data-copy-url');
      if (!url) return;
      copyText(url).then(function () {
        showToast('Link copied to clipboard');
      }).catch(function () {
        showToast('Could not copy — select the address bar instead');
      });
    });
  });
})();
