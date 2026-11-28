(function () {
  'use strict';

  var C = window.WILLOWS_CONTENT;
  if (!C) return;

  var previewMode = 'example';

  function renderGrid() {
    var root = document.getElementById('social-grid-cards');
    if (!root) return;
    root.innerHTML = '';

    for (var i = 0; i < C.socialPack.calendar.length; i++) {
      var day = C.socialPack.calendar[i];
      var tpl = C.socialPack.templates.find(function (t) { return t.id === day.templateId; }) || C.socialPack.templates[0];
      var card = document.createElement('article');
      card.className = 'feed-card';

      var canvas = document.createElement('div');
      canvas.className = 'feed-card__canvas feed-card__canvas--' + tpl.theme;

      var isDemo = day.content_status.indexOf('DEMO') !== -1 || tpl.containsDemo;
      if (previewMode === 'example' && isDemo) {
        var stamp = document.createElement('span');
        stamp.className = 'demo-stamp feed-card__sample';
        stamp.textContent = 'Sample';
        canvas.appendChild(stamp);
      }

      if (previewMode === 'example') {
        var top = document.createElement('div');
        top.innerHTML =
          '<span class="brand-logo-frame" style="width:94px;margin-bottom:0.25rem;">' +
            '<img src="/assets/aistudio/logo_9928831a.png" alt="Willows Beauty Salon" class="brand-logo-img" />' +
          '</span>' +
          '<p style="font-size:0.65rem;letter-spacing:0.12em;">DAY ' + day.day + ' · ' + day.format + '</p>';

        var mid = document.createElement('p');
        mid.style.fontFamily = 'var(--font-display)';
        mid.style.fontSize = '1.35rem';
        mid.style.fontWeight = '600';
        mid.style.lineHeight = '1.15';
        mid.textContent = day.hook;

        var bot = document.createElement('p');
        bot.style.fontSize = '0.72rem';
        bot.style.fontWeight = '600';
        bot.textContent = day.cta;

        canvas.appendChild(top);
        canvas.appendChild(mid);
        canvas.appendChild(bot);
      } else {
        var bgInfo = document.createElement('p');
        bgInfo.style.fontSize = '0.72rem';
        bgInfo.style.opacity = '0.72';
        bgInfo.style.marginTop = 'auto';
        bgInfo.textContent = 'Textless Canva Background · ' + tpl.name;
        canvas.appendChild(bgInfo);
      }

      var body = document.createElement('div');
      body.className = 'feed-card__body';
      body.innerHTML =
        '<strong>Day ' + day.day + ' · ' + day.pillar + '</strong>' +
        '<span style="color:var(--color-plum-muted);">' + day.platforms + ' · ' + day.postingTime + '</span>' +
        '<span style="font-size:0.76rem;">Status: ' + day.content_status + '</span>';

      card.appendChild(canvas);
      card.appendChild(body);
      root.appendChild(card);
    }
  }

  function renderTemplatesAndHighlights() {
    var hlRoot = document.getElementById('highlights-row');
    if (hlRoot) {
      hlRoot.innerHTML = '';
      for (var i = 0; i < C.socialPack.highlights.length; i++) {
        var hl = C.socialPack.highlights[i];
        var box = document.createElement('div');
        box.className = 'highlight-item';
        box.innerHTML = '<div class="highlight-circle">' + hl.label.charAt(0) + '</div><span style="font-size:0.78rem;font-weight:600;">' + hl.label + '</span>';
        hlRoot.appendChild(box);
      }
    }

    var tblWrap = document.getElementById('templates-spec-table');
    if (tblWrap) {
      var rows = C.socialPack.templates.map(function (t) {
        var sz = C.socialPack.sizes.find(function (s) { return s.id === t.format; });
        return '<tr><td><strong>' + t.name + '</strong></td><td>' + sz.label + '</td><td class="tabular-nums">' + sz.width + ' × ' + sz.height + ' px</td><td>' + t.theme + '</td><td>' + (t.containsDemo ? 'Sample mark outside safe zone' : 'Verified / Draft Copy') + '</td><td><a href="template-renderer.html?id=' + encodeURIComponent(t.id) + '&mode=example" target="_blank" rel="noopener">Preview</a></td></tr>';
      }).join('');
      tblWrap.innerHTML = '<table class="data-table"><thead><tr><th>Template</th><th>Format</th><th>Size</th><th>Palette Theme</th><th>Content Mark</th><th>Render</th></tr></thead><tbody>' + rows + '</tbody></table>';
    }
  }

  function renderCalendar() {
    var wrap = document.getElementById('calendar-table-wrap');
    if (!wrap) return;
    var rows = C.socialPack.calendar.map(function (d) {
      return '<tr>' +
        '<td class="tabular-nums"><strong>Day ' + d.day + '</strong><br>' + d.postingTime + '</td>' +
        '<td>' + d.platforms + '<br><span style="color:var(--color-plum-muted);">' + d.format + '</span></td>' +
        '<td>' + d.pillar + '</td>' +
        '<td><strong>' + d.hook + '</strong><br>' + d.caption + '<br><span style="color:var(--color-pink-accent);">' + d.hashtags.join(' ') + '</span></td>' +
        '<td>' + d.visualBrief + '</td>' +
        '<td>' + d.content_status + '</td>' +
        '</tr>';
    }).join('');
    wrap.innerHTML = '<table class="data-table"><thead><tr><th>Day &amp; Time</th><th>Platforms &amp; Format</th><th>Pillar</th><th>Hook, Caption &amp; Hashtags</th><th>Visual Brief</th><th>content_status</th></tr></thead><tbody>' + rows + '</tbody></table>';
  }

  function renderReels() {
    var root = document.getElementById('reels-grid');
    if (!root) return;
    root.innerHTML = '';
    for (var i = 0; i < C.socialPack.reels.length; i++) {
      var r = C.socialPack.reels[i];
      var card = document.createElement('article');
      card.className = 'service-card';
      var shotsHtml = r.shots.map(function (s) {
        return '<li style="padding-block:0.35rem;border-bottom:1px solid var(--color-hairline);"><strong>' + s.time + '</strong>: ' + s.shot + ' <em>(“' + s.onScreenText + '”)</em></li>';
      }).join('');
      card.innerHTML =
        '<p class="meta-inline">' + r.format + ' · ' + r.durationSec + 's</p>' +
        '<h3 class="service-card__title">' + r.title + '</h3>' +
        '<p class="field__hint">Gear: ' + r.equipment + '</p>' +
        '<ul style="font-size:0.84rem;">' + shotsHtml + '</ul>';
      root.appendChild(card);
    }
  }

  function renderExtrasAndCanva() {
    var extrasWrap = document.getElementById('extras-wrap');
    if (extrasWrap) {
      var ex = C.socialPack.extras;
      var qrHtml = ex.whatsappBusiness.quickReplies.map(function (q) {
        return '<li style="padding-block:0.35rem;border-bottom:1px solid var(--color-hairline);"><strong>' + q.shortcut + '</strong>: ' + q.text + '</li>';
      }).join('');
      extrasWrap.innerHTML =
        '<div class="contact-card"><h3 class="menu-card__title">Instagram &amp; Facebook Profiles</h3>' +
        '<p><strong>Instagram Bio:</strong></p><pre style="white-space:pre-wrap;font-family:inherit;font-size:0.86rem;">' + ex.instagramBio + '</pre>' +
        '<p><strong>Link CTA:</strong> ' + ex.instagramLinkText + '</p>' +
        '<p><strong>Facebook About:</strong> ' + ex.facebookAbout + '</p></div>' +
        '<div class="contact-card"><h3 class="menu-card__title">WhatsApp Business Messages</h3>' +
        '<p><strong>Greeting:</strong> ' + ex.whatsappBusiness.greeting + '</p>' +
        '<p><strong>Away:</strong> ' + ex.whatsappBusiness.away + '</p>' +
        '<p><strong>Quick Replies:</strong></p><ul style="font-size:0.84rem;">' + qrHtml + '</ul></div>';
    }

    var bankList = document.getElementById('caption-bank-list');
    if (bankList) {
      bankList.innerHTML = C.socialPack.extras.captionBank.map(function (line) {
        return '<li>' + line.replace(/^\d+\.\s*/, '') + '</li>';
      }).join('');
    }

    var canvaWrap = document.getElementById('canva-kit-wrap');
    if (canvaWrap) {
      var swatches = C.canvaHandoff.palette.map(function (p) {
        return '<div class="swatch-row"><span class="swatch-box" style="background:' + p.hex + '"></span><div><strong>' + p.name + ' (' + p.hex + ')</strong><br><span style="font-size:0.8rem;color:var(--color-plum-muted);">' + p.usage + '</span></div></div>';
      }).join('');
      var fonts = C.canvaHandoff.fonts.map(function (f) {
        return '<li style="padding-block:0.45rem;border-bottom:1px solid var(--color-hairline);"><strong>' + f.role + ':</strong> ' + f.canvaEquivalent + ' (weight ' + f.weight + ')</li>';
      }).join('');
      canvaWrap.innerHTML =
        '<div class="contact-card"><h3 class="menu-card__title">Brand Palette Swatches</h3>' + swatches + '</div>' +
        '<div class="contact-card"><h3 class="menu-card__title">Canva Fonts &amp; Workflow</h3><ul>' + fonts + '</ul>' +
        '<p style="font-size:0.88rem;">Upload the textless background PNGs from <code>social/exports/backgrounds/</code> (never relying on SVG editable text in Canva), then drop Canva text boxes into the documented safe zones in <code>social/CANVA-HANDOFF.md</code>.</p></div>';
    }
  }

  function init() {
    var exBtn = document.getElementById('mode-example-btn');
    var bgBtn = document.getElementById('mode-bg-btn');
    if (exBtn && bgBtn) {
      exBtn.addEventListener('click', function () {
        previewMode = 'example';
        exBtn.setAttribute('aria-pressed', 'true');
        bgBtn.setAttribute('aria-pressed', 'false');
        renderGrid();
      });
      bgBtn.addEventListener('click', function () {
        previewMode = 'background';
        exBtn.setAttribute('aria-pressed', 'false');
        bgBtn.setAttribute('aria-pressed', 'true');
        renderGrid();
      });
    }
    renderGrid();
    renderTemplatesAndHighlights();
    renderCalendar();
    renderReels();
    renderExtrasAndCanva();

    var backToTopBtn = document.getElementById('back-to-top-btn');
    if (backToTopBtn) {
      var updateBackToTop = function () {
        var y = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
        backToTopBtn.classList.toggle('is-visible', y > 180);
      };
      window.addEventListener('scroll', updateBackToTop, { passive: true });
      updateBackToTop();

      backToTopBtn.addEventListener('click', function () {
        var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({
          top: 0,
          behavior: prefersReduced ? 'auto' : 'smooth'
        });
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
