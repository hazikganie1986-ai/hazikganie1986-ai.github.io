(function () {
  'use strict';

  var body = document.body;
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

  // Mobile sidebar.
  var sidebarToggle = document.querySelector('[data-sidebar-toggle]');
  var sidebar = document.querySelector('[data-sidebar]');

  function setSidebar(open) {
    body.classList.toggle('sidebar-open', open);
    if (sidebarToggle) sidebarToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (sidebar) sidebar.setAttribute('aria-hidden', open ? 'false' : 'true');
  }

  if (sidebarToggle && sidebar) {
    sidebarToggle.addEventListener('click', function () {
      setSidebar(!body.classList.contains('sidebar-open'));
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-sidebar-close]'), function (el) {
      el.addEventListener('click', function () { setSidebar(false); });
    });
    sidebar.addEventListener('click', function (event) {
      if (event.target.closest('a')) setSidebar(false);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && body.classList.contains('sidebar-open')) setSidebar(false);
    });
  }

  // Flash dismiss.
  Array.prototype.forEach.call(document.querySelectorAll('[data-dismiss-flash]'), function (button) {
    button.addEventListener('click', function () {
      var flash = button.closest('[data-flash]');
      if (flash) flash.remove();
    });
  });

  // Confirm dialog for destructive forms.
  var confirmDialog = document.getElementById('confirm-dialog');
  var confirmMessage = document.getElementById('confirm-message');
  var confirmOk = confirmDialog ? confirmDialog.querySelector('[data-confirm-ok]') : null;
  var confirmCancel = confirmDialog ? confirmDialog.querySelector('[data-confirm-cancel]') : null;
  var pendingForm = null;

  function closeConfirm() {
    pendingForm = null;
    if (confirmDialog && confirmDialog.open) confirmDialog.close();
  }

  if (confirmDialog && confirmOk) {
    Array.prototype.forEach.call(document.querySelectorAll('form[data-confirm]'), function (form) {
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        pendingForm = form;
        if (confirmMessage) confirmMessage.textContent = form.getAttribute('data-confirm') || 'This action cannot be undone.';
        if (typeof confirmDialog.showModal === 'function') {
          confirmDialog.showModal();
        } else if (window.confirm(form.getAttribute('data-confirm') || 'Are you sure?')) {
          HTMLFormElement.prototype.submit.call(form);
        }
      });
    });

    confirmOk.addEventListener('click', function () {
      if (!pendingForm) return closeConfirm();
      var form = pendingForm;
      pendingForm = null;
      confirmDialog.close();
      HTMLFormElement.prototype.submit.call(form);
    });
    if (confirmCancel) confirmCancel.addEventListener('click', closeConfirm);
    confirmDialog.addEventListener('click', function (event) {
      if (event.target === confirmDialog) closeConfirm();
    });
    confirmDialog.addEventListener('cancel', function () {
      pendingForm = null;
    });
  }

  // Password visibility toggles (login page).
  Array.prototype.forEach.call(document.querySelectorAll('[data-password-toggle]'), function (button) {
    button.addEventListener('click', function () {
      var field = button.closest('.field') || button.closest('form');
      var input = field ? field.querySelector('input[type="password"], input[data-password-visible]') : null;
      if (!input) return;
      var show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      if (show) input.setAttribute('data-password-visible', 'true');
      else input.removeAttribute('data-password-visible');
      button.setAttribute('aria-pressed', show ? 'true' : 'false');
      button.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
    });
  });

  // Login submit loading state.
  var loginForm = document.querySelector('[data-login-form]');
  if (loginForm) {
    loginForm.addEventListener('submit', function () {
      var button = loginForm.querySelector('button[type="submit"]');
      if (!button) return;
      button.disabled = true;
      button.textContent = 'Signing in…';
    });
  }

  // Slug generation.
  var slugSource = document.querySelector('[data-slug-source]');
  var slugTarget = document.querySelector('[data-slug-target]');

  function slugify(value) {
    return String(value || '')
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/&/g, ' and ')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .replace(/-{2,}/g, '-')
      .slice(0, 90)
      .replace(/-+$/g, '');
  }

  if (slugSource && slugTarget) {
    var slugAuto = slugSource.getAttribute('data-slug-auto') === 'true';
    slugSource.addEventListener('input', function () {
      if (slugAuto) slugTarget.value = slugify(slugSource.value);
    });
    slugTarget.addEventListener('input', function () {
      slugAuto = false;
      slugSource.setAttribute('data-slug-auto', 'false');
    });
  }

  // Live character counters.
  function updateCounter(textarea) {
    var id = textarea.getAttribute('data-counter');
    var output = document.querySelector('[data-count-for="' + id + '"]');
    if (output) output.textContent = String(textarea.value.length);
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-counter]'), function (textarea) {
    updateCounter(textarea);
    textarea.addEventListener('input', function () { updateCounter(textarea); });
  });

  // Image previews.
  Array.prototype.forEach.call(document.querySelectorAll('[data-image-input]'), function (input) {
    var preview = document.getElementById(input.getAttribute('data-image-input'));
    if (!preview) return;
    var previewFigure = preview.closest('.media-preview');
    var previewTimer = null;
    preview.addEventListener('error', function () {
      preview.hidden = true;
      if (previewFigure) previewFigure.hidden = true;
    });
    function refresh() {
      var value = input.value.trim();
      var allowed = value && (value.charAt(0) === '/' || /^https?:\/\//i.test(value));
      if (!allowed) {
        preview.hidden = true;
        preview.removeAttribute('src');
        if (previewFigure) previewFigure.hidden = true;
        return;
      }
      preview.hidden = false;
      if (previewFigure) previewFigure.hidden = false;
      preview.src = value;
    }
    input.addEventListener('input', function () {
      window.clearTimeout(previewTimer);
      previewTimer = window.setTimeout(refresh, 550);
    });
    input.addEventListener('change', function () {
      window.clearTimeout(previewTimer);
      refresh();
    });
    if (!input.value.trim()) {
      preview.hidden = true;
      if (previewFigure) previewFigure.hidden = true;
    }
  });

  // Download link rows.
  var linkRows = document.querySelector('[data-link-rows]');
  var linkTemplate = document.getElementById('link-row-template');
  var addLinkButton = document.querySelector('[data-add-link]');

  var platformLabels = {
    pc: 'Download for PC',
    android: 'Download for Android',
    ios: 'Download for iOS',
    apk: 'Download APK',
    zip: 'Download ZIP',
    mac: 'Download for macOS',
    linux: 'Download for Linux',
    other: 'Download'
  };

  function reindexRows() {
    if (!linkRows) return;
    var rows = Array.prototype.slice.call(linkRows.querySelectorAll('[data-link-row]'));
    rows.forEach(function (row, index) {
      var number = row.querySelector('[data-link-number]');
      if (number) number.textContent = String(index + 1).padStart(2, '0');
      var radio = row.querySelector('input[name="primary_link"]');
      if (radio) radio.value = String(index);
      var remove = row.querySelector('[data-remove-link]');
      if (remove) remove.disabled = rows.length <= 1;
    });
    if (rows.length && !linkRows.querySelector('input[name="primary_link"]:checked')) {
      var firstRadio = rows[0].querySelector('input[name="primary_link"]');
      if (firstRadio) firstRadio.checked = true;
    }
  }

  function bindRow(row) {
    var remove = row.querySelector('[data-remove-link]');
    if (!remove) return;
    remove.addEventListener('click', function () {
      var rows = Array.prototype.slice.call(linkRows.querySelectorAll('[data-link-row]'));
      if (rows.length <= 1) {
        Array.prototype.forEach.call(row.querySelectorAll('input[type="text"]'), function (input) { input.value = ''; });
        var hiddenId = row.querySelector('input[name="link_id"]');
        if (hiddenId) hiddenId.value = '';
        var select = row.querySelector('select[name="link_platform"]');
        if (select) select.value = 'pc';
        var radio = row.querySelector('input[name="primary_link"]');
        if (radio) radio.checked = true;
        return;
      }
      var hadPrimary = row.querySelector('input[name="primary_link"]').checked;
      row.remove();
      reindexRows();
      if (hadPrimary && linkRows) {
        var first = linkRows.querySelector('input[name="primary_link"]');
        if (first) first.checked = true;
      }
    });
  }

  if (linkRows) {
    Array.prototype.forEach.call(linkRows.querySelectorAll('[data-link-row]'), bindRow);

    if (addLinkButton && linkTemplate) {
      addLinkButton.addEventListener('click', function () {
        var fragment = linkTemplate.content.cloneNode(true);
        var row = fragment.querySelector('[data-link-row]');
        if (!row) return;
        linkRows.appendChild(row);
        bindRow(row);
        reindexRows();
        var firstInput = row.querySelector('input[name="link_label"]');
        if (firstInput) firstInput.focus();
        row.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    }

    linkRows.addEventListener('change', function (event) {
      var target = event.target;
      if (!target || target.name !== 'link_platform') return;
      var row = target.closest('[data-link-row]');
      if (!row) return;
      var label = row.querySelector('input[name="link_label"]');
      if (label && !label.value.trim()) label.value = platformLabels[target.value] || 'Download';
    });

    reindexRows();
  }

  // Auto-submit selects in admin toolbars.
  Array.prototype.forEach.call(document.querySelectorAll('select[data-auto-submit]'), function (select) {
    select.addEventListener('change', function () {
      if (select.form) select.form.requestSubmit();
    });
  });

  // Live accent colour preview on the settings screen.
  var accentInput = document.getElementById('accent_color');
  if (accentInput) {
    accentInput.addEventListener('input', function () {
      var hex = accentInput.value;
      var clean = String(hex || '').replace('#', '');
      if (!/^[0-9a-fA-F]{6}$/.test(clean)) return;
      var rgb = [0, 2, 4].map(function (index) { return parseInt(clean.slice(index, index + 2), 16); }).join(', ');
      document.documentElement.style.setProperty('--accent', hex);
      document.documentElement.style.setProperty('--accent-rgb', rgb);
      showToast('Preview updated — save to apply it site-wide');
    });
  }
})();
