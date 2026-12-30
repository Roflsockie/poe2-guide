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
  var list = document.getElementById('guideList');
  if (!list) return;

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
})();