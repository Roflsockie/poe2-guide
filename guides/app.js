(function () {
  'use strict';

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  var guides = (window.POE2_GUIDES || []);

  /* ---------- Главная: список гайдов ---------- */

  function renderList(list) {
    if (!guides.length) {
      list.innerHTML = '<p class="empty">Гайды не найдены.</p>';
      return;
    }

    list.innerHTML = guides.map(function (guide) {
      var slug = encodeURIComponent(guide.slug || '');
      var source = guide.source || {};
      var author = source.author || 'Источник не указан';
      return [
        '<a class="guide-card" href="./guide.html?slug=' + slug + '">',
        '  <div class="guide-card__poster">',
        '    <img src="' + escapeHtml(guide.poster) + '" alt="' + escapeHtml(guide.posterAlt) + '" loading="lazy" decoding="async">',
        '    <span class="guide-card__category">' + escapeHtml(guide.category) + '</span>',
        '  </div>',
        '  <div class="guide-card__body">',
        '    <h2 class="guide-card__title">' + escapeHtml(guide.title) + '</h2>',
        '    <p class="guide-card__subtitle">' + escapeHtml(guide.subtitle) + '</p>',
        '    <div class="guide-card__source">',
        '      <span class="guide-card__play">▶</span>',
        '      <span>' + escapeHtml(author) + ' · YouTube</span>',
        '      <span class="guide-card__open">Открыть гайд →</span>',
        '    </div>',
        '  </div>',
        '</a>'
      ].join('');
    }).join('');
  }

  /* ---------- Страница гайда ---------- */

  function findGuide(slug) {
    for (var i = 0; i < guides.length; i++) {
      if (guides[i].slug === slug) return guides[i];
    }
    return null;
  }

  function sourceHtml(guide) {
    var source = guide.source || {};
    var author = source.author || 'Источник не указан';
    var lines = [
      '<section class="source-panel" aria-label="Источник">',
      '  <div class="source-panel__label">Источник</div>',
      '  <div class="source-panel__row">',
      '    <span class="source-panel__play">▶</span>',
      '    <span class="source-panel__author">' + escapeHtml(author) + ' · YouTube</span>',
      '  </div>'
    ];
    if (source.title || source.url) {
      var title = source.title || 'Видео на YouTube';
      if (source.url) {
        lines.push('  <a class="source-panel__title" href="' + escapeHtml(source.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(title) + '</a>');
      } else {
        lines.push('  <span class="source-panel__title">' + escapeHtml(title) + '</span>');
      }
    }
    lines.push('</section>');
    return lines.join('\n');
  }

  function itemsHtml(section, panelId) {
    var items = section.items || [];
    if (!items.length) return '';
    var cards = items.map(function (item) {
      return [
        '<button type="button" class="item-card" data-item-id="' + escapeHtml(item.id) + '">',
        '  <img class="item-card__icon" src="' + escapeHtml(item.icon) + '" alt="" width="56" height="56" loading="lazy" decoding="async">',
        '  <span class="item-card__body">',
        '    <span class="item-card__name">' + escapeHtml(item.name) + '</span>',
        '    <span class="item-card__short">' + escapeHtml(item.short) + '</span>',
        '    <span class="item-card__tag">' + escapeHtml(item.tag) + '</span>',
        '  </span>',
        '</button>'
      ].join('\n');
    }).join('\n');
    return [
      '<div class="items-block">',
      '  <div class="items-label">Предметы</div>',
      '  <div class="item-grid"' + (panelId ? ' data-panel="' + escapeHtml(panelId) + '"' : '') + '>',
      cards,
      '  </div>',
      '</div>'
    ].join('\n');
  }

  function sectionHtml(section, index) {
    var panelId = 'panel-' + (section.id || index);
    var tabId = 'tab-' + (section.id || index);
    var bullets = section.bullets || [];
    var lines = [
      '<section class="tab-panel" role="tabpanel" id="' + escapeHtml(panelId) + '" aria-labelledby="' + escapeHtml(tabId) + '"' + (index === 0 ? '' : ' hidden') + '>',
      '  <p class="section-lead">' + escapeHtml(section.lead) + '</p>'
    ];
    if (bullets.length) {
      lines.push('  <div class="section-label">Что искать</div>');
      lines.push('  <ul class="section-bullets">');
      bullets.forEach(function (b) {
        lines.push('    <li>' + escapeHtml(b) + '</li>');
      });
      lines.push('  </ul>');
    }
    lines.push(itemsHtml(section, panelId));
    lines.push('</section>');
    return lines.join('\n');
  }

  function renderGuide(view) {
    var params = new URLSearchParams(window.location.search);
    var slug = params.get('slug') || '';
    var guide = findGuide(slug);

    if (!guide) {
      document.title = 'Гайд не найден · Path of Exile 2';
      view.innerHTML = [
        '<div class="guide-missing">',
        '  <h1>Гайд не найден</h1>',
        '  <p class="guide-missing__hint">Такого гайда нет. Открой список всех гайдов.</p>',
        '  <a class="back-link" href="./index.html">← Все гайды</a>',
        '</div>'
      ].join('\n');
      return;
    }

    document.title = guide.title + ' · Гайды по луту';

    var sections = guide.sections || [];
    var tabs = sections.map(function (section, index) {
      var panelId = 'panel-' + (section.id || index);
      var tabId = 'tab-' + (section.id || index);
      return [
        '<button type="button" class="tab" role="tab" id="' + escapeHtml(tabId) + '" aria-controls="' + escapeHtml(panelId) + '" aria-selected="' + (index === 0 ? 'true' : 'false') + '" tabindex="' + (index === 0 ? '0' : '-1') + '">' + escapeHtml(section.title) + '</button>'
      ].join('');
    }).join('\n');

    view.innerHTML = [
      '<article class="guide">',
      '  <header class="guide-hero">',
      '    <div class="guide-hero__text">',
      '      <span class="guide-hero__category">' + escapeHtml(guide.category) + '</span>',
      '      <h1 class="guide-hero__title">' + escapeHtml(guide.title) + '</h1>',
      '      <p class="guide-hero__subtitle">' + escapeHtml(guide.subtitle) + '</p>',
      '    </div>',
      '    <div class="guide-hero__poster">',
      '      <img src="' + escapeHtml(guide.poster) + '" alt="' + escapeHtml(guide.posterAlt) + '" decoding="async">',
      '    </div>',
      '  </header>',
      sourceHtml(guide),
      '  <div class="tabs" role="tablist" aria-label="Разделы гайда">',
      tabs,
      '  </div>',
      '  <div class="tab-panels">',
      sections.map(sectionHtml).join('\n'),
      '  </div>',
      '</article>'
    ].join('\n');

    initTabs(view);
  }

  function initTabs(view) {
    var tablist = view.querySelector('.tabs');
    if (!tablist) return;
    var tabs = Array.prototype.slice.call(tablist.querySelectorAll('.tab'));

    function activate(tab, focus) {
      tabs.forEach(function (t) {
        var active = t === tab;
        t.setAttribute('aria-selected', active ? 'true' : 'false');
        t.setAttribute('tabindex', active ? '0' : '-1');
        var panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !active;
      });
      if (focus) tab.focus();
      if (tab.scrollIntoView) {
        try {
          tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        } catch (e) { /* старый браузер */ }
      }
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () {
        activate(tab, false);
      });
      tab.addEventListener('keydown', function (event) {
        var next = null;
        if (event.key === 'ArrowRight') next = tabs[(index + 1) % tabs.length];
        else if (event.key === 'ArrowLeft') next = tabs[(index - 1 + tabs.length) % tabs.length];
        else if (event.key === 'Home') next = tabs[0];
        else if (event.key === 'End') next = tabs[tabs.length - 1];
        if (next) {
          event.preventDefault();
          activate(next, true);
        }
      });
    });
  }

  /* ---------- Запуск ---------- */

  var list = document.getElementById('guideList');
  if (list) renderList(list);

  var view = document.getElementById('guideView');
  if (view) renderGuide(view);
})();
