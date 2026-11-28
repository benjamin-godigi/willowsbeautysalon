/**
 * @fileoverview Main UI controller for Willows Beauty Salon.
 * Reads single-source-of-truth data from window.WILLOWS_CONTENT and pure rules from window.WillowsBooking.
 * Classic script (no ES module imports, no fetch() of local files) so index.html works from file:// and static hosts.
 */
(function () {
  'use strict';

  const C = window.WILLOWS_CONTENT;
  const B = window.WillowsBooking;
  if (!C || !B) return;

  const state = {
    activeFilter: 'all',
    showDemoHighlights: false,
    bookingStep: 1,
    activeServiceTab: 'mani-pedi',
    selectedServiceIds: [],
    visitType: 'salon',
    houseCallAreaId: C.houseCalls[0].id,
    selectedDateIso: '',
    selectedTime: C.demoData.timeSlots.slots[0],
    clientName: '',
    clientPhone: '',
    notes: '',
    submitting: false,
    submittedUrl: '',
    submittedSummary: ''
  };

  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      const keys = Object.keys(attrs);
      for (let i = 0; i < keys.length; i++) {
        const k = keys[i];
        const v = attrs[k];
        if (k === 'className') node.className = v;
        else if (k === 'textContent') node.textContent = v;
        else if (k === 'html') node.innerHTML = v;
        else if (v !== null && v !== undefined) node.setAttribute(k, String(v));
      }
    }
    if (Array.isArray(children)) {
      for (let c = 0; c < children.length; c++) {
        if (children[c]) node.appendChild(children[c]);
      }
    }
    return node;
  }

  function svgIcon(kind) {
    const common = 'width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
    if (kind === 'nails') {
      return '<svg ' + common + '><path d="M8 10V6a4 4 0 0 1 8 0v4"/><rect x="6" y="10" width="12" height="11" rx="3"/><path d="M10 14h4"/></svg>';
    }
    if (kind === 'hair') {
      return '<svg ' + common + '><path d="M7 4c0 5 3 7 3 12v4"/><path d="M17 4c0 5-3 7-3 12v4"/><path d="M12 3v17"/></svg>';
    }
    if (kind === 'brows-lashes') {
      return '<svg ' + common + '><path d="M3 10c3-4 15-4 18 0"/><path d="M4 14c3 3 13 3 16 0"/><path d="M8 14l-1 3M12 15v3M16 14l1 3"/></svg>';
    }
    if (kind === 'makeup') {
      return '<svg ' + common + '><path d="M9 11V5l6-2v8"/><rect x="7" y="11" width="10" height="10" rx="2"/></svg>';
    }
    return '<svg ' + common + '><path d="M12 20c4.5-3.2 7-6.8 7-10.5A4.5 4.5 0 0 0 12 6a4.5 4.5 0 0 0-7 3.5C5 13.2 7.5 16.8 12 20z"/></svg>';
  }

  function galleryArtworkSvg(motif) {
    if (motif === 'nails') {
      return '<svg viewBox="0 0 240 300" width="240" height="300" aria-hidden="true">' +
        '<path d="M75 235 L75 110 A45 45 0 0 1 165 110 L165 235 Z" fill="#FBF5F2" stroke="#4A1838" stroke-width="2"/>' +
        '<path d="M95 115 C95 82, 145 82, 145 115 L145 210 L95 210 Z" fill="#F1B89E" fill-opacity="0.55"/>' +
        '<path d="M95 115 C95 86, 145 86, 145 115" fill="none" stroke="#FAF7F2" stroke-width="8" stroke-linecap="round"/>' +
        '<circle cx="176" cy="74" r="10" fill="#BA2D36" fill-opacity="0.85"/>' +
        '</svg>';
    }
    if (motif === 'chrome') {
      return '<svg viewBox="0 0 240 300" width="240" height="300" aria-hidden="true">' +
        '<defs><linearGradient id="chr" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FAF7F2"/><stop offset="50%" stop-color="#DEC7A8"/><stop offset="100%" stop-color="#BD3462"/></linearGradient></defs>' +
        '<rect x="52" y="65" width="136" height="170" rx="68" fill="url(#chr)" stroke="#4A1838" stroke-width="1.5"/>' +
        '<path d="M84 115 C98 92, 134 90, 152 110" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M72 212 C110 198, 138 208, 174 192" fill="none" stroke="#4A1838" stroke-width="2" stroke-linecap="round"/>' +
        '</svg>';
    }
    if (motif === 'hair') {
      return '<svg viewBox="0 0 240 300" width="240" height="300" aria-hidden="true">' +
        '<rect x="35" y="45" width="170" height="210" rx="85" fill="#231E21"/>' +
        '<path d="M88 78 C72 135, 110 185, 84 235" fill="none" stroke="#C88A36" stroke-width="3.5" stroke-linecap="round"/>' +
        '<path d="M116 74 C98 135, 140 185, 112 238" fill="none" stroke="#DEC7A8" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M144 80 C128 138, 166 185, 140 232" fill="none" stroke="#C88A36" stroke-width="2.5" stroke-linecap="round"/>' +
        '</svg>';
    }
    if (motif === 'brows') {
      return '<svg viewBox="0 0 240 300" width="240" height="300" aria-hidden="true">' +
        '<path d="M46 132 C84 96, 154 96, 194 128" fill="none" stroke="#1F191C" stroke-width="6" stroke-linecap="round"/>' +
        '<path d="M56 168 C94 192, 150 190, 188 158" fill="none" stroke="#E46B92" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M78 175 L72 192 M104 182 L100 201 M134 182 L136 201 M162 174 L170 192" stroke="#1F191C" stroke-width="2.2" stroke-linecap="round"/>' +
        '</svg>';
    }
    if (motif === 'pedi') {
      return '<svg viewBox="0 0 240 300" width="240" height="300" aria-hidden="true">' +
        '<rect x="42" y="48" width="156" height="204" rx="78" fill="#143C33"/>' +
        '<circle cx="120" cy="126" r="20" fill="none" stroke="#FAF7F2" stroke-width="2"/>' +
        '<circle cx="120" cy="126" r="8" fill="#DEC7A8"/>' +
        '<path d="M120 146 C116 182, 110 206, 98 228" fill="none" stroke="#DEC7A8" stroke-width="2.2" stroke-linecap="round"/>' +
        '<path d="M114 178 C92 170, 84 184, 108 192 M111 200 C138 192, 144 206, 106 214" fill="none" stroke="#FAF7F2" stroke-width="2" stroke-linecap="round"/>' +
        '</svg>';
    }
    return '<svg viewBox="0 0 240 300" width="240" height="300" aria-hidden="true">' +
      '<circle cx="120" cy="148" r="66" fill="#F1B89E" stroke="#4A1838" stroke-width="2"/>' +
      '<circle cx="120" cy="148" r="46" fill="#E46B92" fill-opacity="0.45"/>' +
      '<path d="M84 218 C112 204, 134 218, 166 196" fill="none" stroke="#BD3462" stroke-width="3.5" stroke-linecap="round"/>' +
      '</svg>';
  }

  function renderBrandConstants() {
    const brandNodes = document.querySelectorAll('[data-brand-wordmark]');
    for (let i = 0; i < brandNodes.length; i++) {
      brandNodes[i].textContent = C.brand.wordmark;
    }
    const fullNodes = document.querySelectorAll('[data-brand-fullname]');
    for (let f = 0; f < fullNodes.length; f++) {
      fullNodes[f].textContent = C.brand.fullName;
    }
    const phoneNodes = document.querySelectorAll('[data-phone-display]');
    for (let p = 0; p < phoneNodes.length; p++) {
      phoneNodes[p].textContent = C.contact.phoneDisplay;
    }
    const telLinks = document.querySelectorAll('[data-phone-href]');
    for (let t = 0; t < telLinks.length; t++) {
      telLinks[t].setAttribute('href', 'tel:+' + C.contact.whatsappIntl);
    }
    const waLinks = document.querySelectorAll('[data-wa-direct]');
    for (let w = 0; w < waLinks.length; w++) {
      waLinks[w].setAttribute(
        'href',
        C.contact.whatsappBaseUrl + '?text=' + encodeURIComponent('Hi ' + C.brand.fullName + ', I would like to ask about an appointment.')
      );
    }
    const creditNode = document.getElementById('builder-credit');
    if (creditNode) {
      creditNode.textContent = C.builderCredit;
    }
  }

  function renderServicesOverview() {
    const container = document.getElementById('services-overview-grid');
    if (!container) return;
    container.innerHTML = '';

    for (let i = 0; i < C.serviceCategories.length; i++) {
      const cat = C.serviceCategories[i];
      const card = el('article', {
        className: 'service-card',
        'data-content-status': cat.status
      });

      const iconBox = el('div', { className: 'service-card__icon', html: svgIcon(cat.id) });
      const title = el('h3', { className: 'service-card__title', textContent: cat.title });
      const desc = el('p', { className: 'service-card__desc', textContent: cat.subtitle });

      let extraMeta = '';
      if (cat.id === 'brows-lashes') {
        extraMeta = 'Lashes listed on sign — confirm availability';
      } else if (cat.id === 'nails') {
        extraMeta = 'From R10 nail art to R200 sets';
      } else if (cat.id === 'hair') {
        extraMeta = 'Short R70 · Long R90 · Xtralong R200 · Pensioner R100';
      } else {
        extraMeta = 'Price on request, ask on WhatsApp';
      }
      const meta = el('p', { className: 'meta-inline', textContent: extraMeta });

      const link = el('a', {
        className: 'service-card__link',
        href: '#prices',
        'data-jump-filter': cat.id,
        textContent: 'See ' + cat.title + ' prices \u2192'
      });

      link.addEventListener('click', (function (catId) {
        return function () {
          state.activeFilter = catId;
          renderPriceMenu();
        };
      })(cat.id));

      card.appendChild(iconBox);
      card.appendChild(title);
      card.appendChild(desc);
      card.appendChild(meta);
      if (cat.id === 'brows-lashes') {
        card.appendChild(el('span', { className: 'confirm-stamp', textContent: 'Confirm Lashes' }));
      }
      card.appendChild(link);
      container.appendChild(card);
    }
  }

  function renderPriceMenu() {
    const filterBar = document.getElementById('menu-filter-bar');
    const grid = document.getElementById('price-menu-grid');
    if (!filterBar || !grid) return;

    filterBar.innerHTML = '';
    const filters = [{ id: 'all', label: 'All services' }];
    for (let f = 0; f < C.serviceCategories.length; f++) {
      filters.push({ id: C.serviceCategories[f].id, label: C.serviceCategories[f].title });
    }

    for (let b = 0; b < filters.length; b++) {
      const flt = filters[b];
      const btn = el('button', {
        type: 'button',
        className: 'filter-tab',
        textContent: flt.label,
        'aria-pressed': state.activeFilter === flt.id ? 'true' : 'false'
      });
      btn.addEventListener('click', (function (filterId) {
        return function () {
          state.activeFilter = filterId;
          renderPriceMenu();
          if (window.ScrollTrigger && typeof window.ScrollTrigger.refresh === 'function') {
            window.ScrollTrigger.refresh();
          }
        };
      })(flt.id));
      filterBar.appendChild(btn);
    }

    grid.innerHTML = '';
    for (let i = 0; i < C.serviceCategories.length; i++) {
      const cat = C.serviceCategories[i];
      if (state.activeFilter !== 'all' && state.activeFilter !== cat.id) continue;

      let cardClass = 'menu-card';
      if (cat.id === 'nails') cardClass += ' menu-card--ink';
      else if (cat.id === 'hair') cardClass += ' menu-card--charcoal';

      const card = el('article', {
        className: cardClass,
        'data-content-status': cat.status
      });

      const headLeft = el('div', {}, [
        el('h3', { className: 'menu-card__title', textContent: cat.title }),
        el('p', { className: 'meta-inline', textContent: cat.subtitle + ' · Source: ' + cat.source })
      ]);

      const bookBtn = el('a', {
        href: '#booking',
        className: 'btn btn--sm ' + (cat.id === 'nails' || cat.id === 'hair' ? 'btn--accent' : 'btn--secondary'),
        textContent: 'Book ' + cat.title
      });

      card.appendChild(el('div', { className: 'menu-card__head' }, [headLeft, bookBtn]));

      if (cat.specialNotice) {
        card.appendChild(el('p', {
          className: 'menu-notice',
          textContent: cat.specialNotice.text
        }));
      }

      for (let g = 0; g < cat.groups.length; g++) {
        const grp = cat.groups[g];
        if (cat.groups.length > 1) {
          card.appendChild(el('h4', { className: 'menu-card__group-title', textContent: grp.name }));
        }

        const list = el('ul', { className: 'price-list' });
        for (let k = 0; k < grp.items.length; k++) {
          const item = grp.items[k];
          const row = el('li', {
            className: 'price-row',
            'data-content-status': item.status
          });

          const nameWrap = el('span', { className: 'price-row__name' });
          nameWrap.textContent = item.name + ' ';
          if (item.flag === 'confirm') {
            nameWrap.appendChild(el('span', { className: 'confirm-stamp', textContent: 'Confirm' }));
          }

          let amount;
          if (typeof item.priceZar === 'number') {
            amount = el('span', { className: 'price-row__amount tabular-nums', textContent: 'R' + item.priceZar });
          } else {
            amount = el('span', {
              className: 'price-row__amount--request',
              textContent: item.priceText || 'Price on request, ask on WhatsApp'
            });
          }

          row.appendChild(nameWrap);
          row.appendChild(amount);

          if (item.unit || item.note) {
            const notes = [];
            if (item.unit) notes.push(item.unit);
            if (item.note) notes.push(item.note);
            row.appendChild(el('p', { className: 'price-row__note', textContent: notes.join(' · ') }));
          }
          list.appendChild(row);
        }
        card.appendChild(list);

        if (grp.incompleteList && grp.incompleteNote) {
          card.appendChild(el('p', {
            className: 'menu-notice',
            textContent: 'Incomplete list: ' + grp.incompleteNote
          }));
        }
      }

      grid.appendChild(card);
    }
  }

  function renderBookingStepsAndHouseCalls() {
    const stepsGrid = document.getElementById('how-booking-steps');
    if (stepsGrid) {
      stepsGrid.innerHTML = '';
      for (let i = 0; i < C.copyDeck.howBookingWorks.length; i++) {
        const st = C.copyDeck.howBookingWorks[i];
        stepsGrid.appendChild(el('article', {
          className: 'step-card',
          'data-content-status': st.status
        }, [
          el('span', { className: 'step-card__num tabular-nums', textContent: st.step }),
          el('h3', { className: 'step-card__title', textContent: st.title }),
          el('p', { className: 'step-card__body', textContent: st.body })
        ]));
      }
    }

    const feesEl = document.getElementById('house-calls-fees');
    if (feesEl) {
      feesEl.innerHTML = '';
      for (let h = 0; h < C.houseCalls.length; h++) {
        const hc = C.houseCalls[h];
        feesEl.appendChild(el('div', {
          className: 'fee-tile',
          'data-content-status': hc.status
        }, [
          el('p', { className: 'fee-tile__area', textContent: hc.area + ' house call' }),
          el('p', { className: 'fee-tile__amount tabular-nums', textContent: 'R' + hc.feeZar })
        ]));
      }
    }
  }

  function renderGallery() {
    const track = document.getElementById('gallery-track');
    if (!track) return;
    track.innerHTML = '';

    for (let i = 0; i < C.demoData.gallery.items.length; i++) {
      const item = C.demoData.gallery.items[i];
      const fig = el('figure', {
        className: 'gallery-item',
        'data-content-status': item.status
      });

      const arch = el('div', { className: 'gallery-arch' });
      if (item.imageSrc) {
        arch.appendChild(el('img', {
          className: 'gallery-arch__img',
          src: item.imageSrc,
          alt: item.title + ' — ' + item.caption,
          loading: 'lazy',
          decoding: 'async'
        }));
      } else {
        arch.innerHTML = galleryArtworkSvg(item.motif);
      }

      fig.appendChild(arch);
      fig.appendChild(el('figcaption', { className: 'gallery-item__meta' }, [
        el('div', { className: 'gallery-item__head' }, [
          el('p', { className: 'gallery-item__title', textContent: item.title }),
          el('span', { className: 'demo-stamp', textContent: 'Demo' })
        ]),
        el('p', { className: 'gallery-item__caption', textContent: item.caption })
      ]));
      track.appendChild(fig);
    }
  }

  function renderAboutAndTestimonials() {
    const draftEl = document.getElementById('about-draft-copy');
    const demoEl = document.getElementById('about-demo-story');
    if (draftEl) {
      draftEl.textContent = C.copyDeck.about.draftParagraph.text;
    }
    if (demoEl) {
      demoEl.innerHTML = '';
      demoEl.setAttribute('data-content-status', 'DEMO');
      demoEl.appendChild(el('div', { className: 'meta-inline' }, [
        el('span', { className: 'demo-stamp', textContent: 'Demo' }),
        el('span', { textContent: C.copyDeck.about.demoStoryNote.title })
      ]));
      demoEl.appendChild(el('p', { textContent: C.copyDeck.about.demoStoryNote.text }));
    }

    const tGrid = document.getElementById('testimonials-grid');
    if (tGrid) {
      tGrid.innerHTML = '';
      for (let i = 0; i < C.demoData.testimonials.items.length; i++) {
        const t = C.demoData.testimonials.items[i];
        tGrid.appendChild(el('article', {
          className: 'testimonial-card',
          'data-content-status': t.status
        }, [
          el('div', { className: 'meta-inline' }, [
            el('span', { className: 'demo-stamp', textContent: 'Demo' }),
            el('span', { textContent: t.service })
          ]),
          el('p', { className: 'testimonial-card__quote', textContent: '“' + t.quote + '”' }),
          el('p', { className: 'meta-inline', textContent: t.name + ' · ' + t.area })
        ]));
      }
    }
  }

  function renderFaqs() {
    const list = document.getElementById('faq-list');
    if (!list) return;
    list.innerHTML = '';

    for (let i = 0; i < C.demoData.faqs.length; i++) {
      const fq = C.demoData.faqs[i];
      const item = el('div', {
        className: 'faq-item',
        'data-content-status': fq.status
      });
      const panelId = 'faq-panel-' + i;
      const btn = el('button', {
        type: 'button',
        className: 'faq-trigger',
        'aria-expanded': i === 0 ? 'true' : 'false',
        'aria-controls': panelId
      });
      const labelSpan = el('span', { textContent: fq.question + ' ' });
      if (fq.status === 'DEMO') {
        labelSpan.appendChild(el('span', { className: 'demo-stamp', textContent: 'Demo' }));
      }
      const chev = el('span', { textContent: i === 0 ? '−' : '+', 'aria-hidden': 'true' });
      btn.appendChild(labelSpan);
      btn.appendChild(chev);

      const panel = el('div', {
        id: panelId,
        className: 'faq-panel',
        hidden: i === 0 ? null : ''
      }, [
        el('p', { textContent: fq.answer })
      ]);

      btn.addEventListener('click', (function (button, contentPanel, symbol) {
        return function () {
          const expanded = button.getAttribute('aria-expanded') === 'true';
          button.setAttribute('aria-expanded', expanded ? 'false' : 'true');
          symbol.textContent = expanded ? '+' : '−';
          if (expanded) contentPanel.setAttribute('hidden', '');
          else contentPanel.removeAttribute('hidden');
          if (window.ScrollTrigger && typeof window.ScrollTrigger.refresh === 'function') {
            window.ScrollTrigger.refresh();
          }
        };
      })(btn, panel, chev));

      item.appendChild(btn);
      item.appendChild(panel);
      list.appendChild(item);
    }
  }

  function renderContactAndFooter() {
    const hoursList = document.getElementById('demo-hours-list');
    if (hoursList) {
      hoursList.innerHTML = '';
      for (let i = 0; i < C.demoData.hours.rows.length; i++) {
        const r = C.demoData.hours.rows[i];
        hoursList.appendChild(el('li', {
          className: 'price-row'
        }, [
          el('span', { textContent: r.day }),
          el('span', { className: 'tabular-nums', textContent: r.time })
        ]));
      }
    }

    const addressEl = document.getElementById('demo-location-text');
    if (addressEl) {
      addressEl.textContent = C.demoData.location.streetPlaceholder;
    }

    const aboutPreviewList = document.getElementById('about-preview-checklist');
    if (aboutPreviewList) {
      aboutPreviewList.innerHTML = '';
      const items = [
        'Verified: Business name, 071 039 2095, "Appointments 2 days in advance", Nails prices (R10–R200), Hair prices (R70–R200), Atlantis (R40) & Mamre (R60) house-call fees.',
        'Flagged to confirm: Lashes (on sign, omitted on card), Nail art unit (per nail vs set), cropped Pedicure line, "Pensioner" & Hair service scope, whether "Special" nail prices are permanent, and unpriced services (Makeup, Brows, Lashes, Massage).',
        'Demo placeholders: Opening hours, street address, gallery art, sample testimonials, availability slots, and deposit/cancellation FAQ answers.'
      ];
      for (let k = 0; k < items.length; k++) {
        aboutPreviewList.appendChild(el('li', { textContent: items[k] }));
      }
    }
  }

  function buildServiceTabDefs() {
    const byId = {};
    for (let c = 0; c < C.serviceCategories.length; c++) {
      byId[C.serviceCategories[c].id] = C.serviceCategories[c];
    }
    const nails = byId.nails;
    const hair = byId.hair;
    const brows = byId['brows-lashes'];
    const makeup = byId.makeup;
    const massage = byId.massage;

    const tabs = [];
    if (nails && nails.groups) {
      const maniPediGroups = [];
      const nailArtGroups = [];
      for (let g = 0; g < nails.groups.length; g++) {
        if (nails.groups[g].id === 'nail-art') {
          nailArtGroups.push({ title: nails.title + ' — ' + nails.groups[g].name, items: nails.groups[g].items });
        } else {
          maniPediGroups.push({ title: nails.groups[g].name, items: nails.groups[g].items });
        }
      }
      if (maniPediGroups.length > 0) {
        tabs.push({ id: 'mani-pedi', label: 'Mani & Pedi', groups: maniPediGroups });
      }
      if (nailArtGroups.length > 0) {
        tabs.push({ id: 'nail-art', label: 'Nail Art', groups: nailArtGroups });
      }
    }
    if (hair && hair.groups) {
      tabs.push({
        id: 'hair',
        label: 'Hair',
        groups: hair.groups.map(function (grp) {
          return { title: hair.title, items: grp.items };
        })
      });
    }
    const extraGroups = [];
    [brows, makeup, massage].forEach(function (cat) {
      if (!cat || !cat.groups) return;
      for (let g = 0; g < cat.groups.length; g++) {
        extraGroups.push({ title: cat.title, items: cat.groups[g].items });
      }
    });
    if (extraGroups.length > 0) {
      tabs.push({ id: 'beauty-spa', label: 'Brows & Beauty', groups: extraGroups });
    }
    return tabs;
  }

  function renderBookingServicePicker() {
    const root = document.getElementById('booking-services-picker');
    if (!root) return;
    root.innerHTML = '';

    const tabs = buildServiceTabDefs();
    if (tabs.length === 0) return;

    const validTab = tabs.some(function (t) { return t.id === state.activeServiceTab; });
    if (!validTab) state.activeServiceTab = tabs[0].id;

    const tabBar = el('div', {
      className: 'booking-picker-tabs',
      role: 'tablist',
      'aria-label': 'Service categories'
    });
    const panelsWrap = el('div', { className: 'booking-picker-panels' });

    for (let t = 0; t < tabs.length; t++) {
      const tab = tabs[t];
      const isTabActive = tab.id === state.activeServiceTab;

      let selectedInTab = 0;
      for (let g = 0; g < tab.groups.length; g++) {
        const items = tab.groups[g].items;
        for (let i = 0; i < items.length; i++) {
          if (state.selectedServiceIds.indexOf(items[i].id) !== -1) {
            selectedInTab += 1;
          }
        }
      }

      const tabBtn = el('button', {
        type: 'button',
        className: 'booking-picker-tab' + (isTabActive ? ' is-active' : ''),
        role: 'tab',
        'aria-selected': isTabActive ? 'true' : 'false',
        'data-picker-tab': tab.id
      }, [
        el('span', { textContent: tab.label }),
        selectedInTab > 0
          ? el('span', { className: 'booking-picker-tab__count tabular-nums', textContent: String(selectedInTab) })
          : null
      ]);

      tabBtn.addEventListener('click', (function (tabId) {
        return function () {
          state.activeServiceTab = tabId;
          renderBookingServicePicker();
        };
      })(tab.id));

      tabBar.appendChild(tabBtn);

      const panel = el('div', {
        className: 'booking-picker-panel' + (isTabActive ? ' is-active' : ''),
        role: 'tabpanel',
        'data-picker-panel': tab.id
      });
      if (!isTabActive) panel.hidden = true;

      for (let g = 0; g < tab.groups.length; g++) {
        const grp = tab.groups[g];
        const groupBox = el('div', { className: 'service-picker-group' });
        groupBox.appendChild(el('p', { className: 'service-picker-group__title', textContent: grp.title }));

        const grid = el('div', { className: 'service-options-grid' });
        for (let i = 0; i < grp.items.length; i++) {
          const item = grp.items[i];
          const isSelected = state.selectedServiceIds.indexOf(item.id) !== -1;
          const label = el('label', {
            className: 'service-check-label' + (isSelected ? ' is-selected' : '')
          });

          const checkbox = el('input', {
            type: 'checkbox',
            className: 'service-check-label__input',
            value: item.id,
            checked: isSelected ? 'checked' : null
          });

          checkbox.addEventListener('change', (function (serviceId) {
            return function (ev) {
              const idx = state.selectedServiceIds.indexOf(serviceId);
              if (ev.target.checked && idx === -1) {
                state.selectedServiceIds.push(serviceId);
              } else if (!ev.target.checked && idx !== -1) {
                state.selectedServiceIds.splice(idx, 1);
              }
              state.submittedUrl = '';
              const step1Err = document.getElementById('step1-error');
              if (step1Err) step1Err.textContent = '';
              renderBookingServicePicker();
              renderBookingSummary();
            };
          })(item.id));

          const left = el('span', { className: 'service-check-label__left' }, [
            checkbox,
            el('span', { textContent: item.name })
          ]);

          const priceLabel = typeof item.priceZar === 'number' ? 'R' + item.priceZar : 'Quote';
          const right = el('span', {
            className: 'service-check-label__price tabular-nums',
            textContent: priceLabel
          });

          label.appendChild(left);
          label.appendChild(right);
          grid.appendChild(label);
        }
        groupBox.appendChild(grid);
        panel.appendChild(groupBox);
      }

      panelsWrap.appendChild(panel);
    }

    root.appendChild(tabBar);
    root.appendChild(panelsWrap);
  }

  function renderVisitOptions() {
    const root = document.getElementById('booking-visit-options');
    if (!root) return;
    root.innerHTML = '';

    const options = [
      { key: 'salon', title: 'Salon visit', sub: 'Atlantis · No travel fee', visitType: 'salon', areaId: null }
    ];
    for (let h = 0; h < C.houseCalls.length; h++) {
      const hc = C.houseCalls[h];
      options.push({
        key: hc.id,
        title: 'House call: ' + hc.area,
        sub: '+R' + hc.feeZar + ' call-out fee',
        visitType: 'house-call',
        areaId: hc.id
      });
    }

    for (let i = 0; i < options.length; i++) {
      const opt = options[i];
      const selected = (opt.visitType === 'salon' && state.visitType === 'salon') ||
        (opt.visitType === 'house-call' && state.visitType === 'house-call' && state.houseCallAreaId === opt.areaId);

      const label = el('label', {
        className: 'visit-radio-label' + (selected ? ' is-selected' : '')
      });

      const radio = el('input', {
        type: 'radio',
        name: 'visitTypeOption',
        value: opt.key,
        checked: selected ? 'checked' : null
      });

      radio.addEventListener('change', (function (o) {
        return function () {
          state.visitType = o.visitType;
          if (o.areaId) state.houseCallAreaId = o.areaId;
          state.submittedUrl = '';
          renderVisitOptions();
          renderBookingSummary();
        };
      })(opt));

      const topRow = el('span', { className: 'service-check-label__left' }, [
        radio,
        el('strong', { textContent: opt.title })
      ]);
      const sub = el('span', { className: 'field__hint tabular-nums', textContent: opt.sub });

      label.appendChild(topRow);
      label.appendChild(sub);
      root.appendChild(label);
    }
  }

  function renderTimeSlots() {
    const root = document.getElementById('booking-time-slots');
    if (!root) return;
    root.innerHTML = '';

    const slots = C.demoData.timeSlots.slots;
    for (let i = 0; i < slots.length; i++) {
      const slot = slots[i];
      const btn = el('button', {
        type: 'button',
        className: 'slot-btn',
        textContent: slot,
        'aria-pressed': state.selectedTime === slot ? 'true' : 'false'
      });
      btn.addEventListener('click', (function (chosenSlot) {
        return function () {
          state.selectedTime = chosenSlot;
          state.submittedUrl = '';
          renderTimeSlots();
          renderBookingSummary();
        };
      })(slot));
      root.appendChild(btn);
    }
  }

  function renderBookingSummary() {
    const estimate = B.calculateEstimate(
      state.selectedServiceIds,
      state.visitType,
      state.houseCallAreaId,
      C
    );

    const emptyEl = document.getElementById('summary-empty-state');
    const listEl = document.getElementById('summary-items-list');
    const totalEl = document.getElementById('summary-total-amount');
    const unpricedEl = document.getElementById('summary-unpriced-note');
    const metaEl = document.getElementById('summary-schedule-meta');

    if (!listEl || !totalEl) return;

    listEl.innerHTML = '';
    const hasAny = estimate.pricedItems.length > 0 || estimate.unpricedItems.length > 0;
    if (emptyEl) {
      emptyEl.hidden = hasAny;
    }

    for (let i = 0; i < estimate.pricedItems.length; i++) {
      const p = estimate.pricedItems[i];
      listEl.appendChild(el('li', { className: 'price-row' }, [
        el('span', { textContent: p.name }),
        el('span', { className: 'tabular-nums', textContent: 'R' + p.priceZar })
      ]));
    }

    for (let u = 0; u < estimate.unpricedItems.length; u++) {
      const up = estimate.unpricedItems[u];
      listEl.appendChild(el('li', { className: 'price-row' }, [
        el('span', { textContent: up.name }),
        el('span', { className: 'price-row__amount--request', textContent: 'Price on request' })
      ]));
    }

    if (estimate.houseCallFeeZar > 0) {
      listEl.appendChild(el('li', { className: 'price-row' }, [
        el('span', { textContent: 'House call fee (' + estimate.houseCallArea + ')' }),
        el('span', { className: 'tabular-nums', textContent: 'R' + estimate.houseCallFeeZar })
      ]));
    }

    let totalLabel;
    if (estimate.pricedItems.length === 0 && estimate.unpricedItems.length > 0 && estimate.houseCallFeeZar === 0) {
      totalLabel = 'Price on request';
    } else {
      totalLabel = 'R' + estimate.totalZar;
    }
    totalEl.textContent = totalLabel;

    const mobilePill = document.getElementById('booking-mobile-pill');
    if (mobilePill) {
      const count = state.selectedServiceIds.length;
      const countWord = count === 1 ? '1 service' : count + ' services';
      const shortTotal = totalLabel === 'Price on request' ? 'Quote' : totalLabel;
      mobilePill.textContent = countWord + ' · ' + shortTotal;
    }

    if (unpricedEl) {
      if (estimate.hasUnpricedServices) {
        unpricedEl.hidden = false;
        unpricedEl.textContent = 'Unpriced services (' + estimate.unpricedItems.map(function (x) { return x.name; }).join(', ') + ') are excluded from the total — ask on WhatsApp.';
      } else {
        unpricedEl.hidden = true;
      }
    }

    if (metaEl) {
      const dateStr = state.selectedDateIso ? B.formatDateSA(state.selectedDateIso) : 'Choose date (2+ days ahead)';
      metaEl.textContent = estimate.visitLabel + ' · ' + dateStr + ' · ' + state.selectedTime;
    }
  }

  function initDatePicker() {
    const dateInput = document.getElementById('booking-date');
    if (!dateInput) return;

    const minDate = B.getMinBookingDate(new Date(), C.contact.leadTimeDays);
    const minIso = B.toIsoDateLocal(minDate);
    state.selectedDateIso = minIso;
    dateInput.setAttribute('min', minIso);
    dateInput.value = minIso;

    if (typeof window.flatpickr === 'function') {
      window.flatpickr(dateInput, {
        minDate: minDate,
        defaultDate: minDate,
        dateFormat: 'Y-m-d',
        altInput: true,
        altFormat: 'd F Y',
        disableMobile: true,
        onReady: function (_selectedDates, _dateStr, fp) {
          if (fp && fp.altInput) {
            fp.altInput.setAttribute('aria-label', 'Preferred appointment date');
          }
        },
        onChange: function (selectedDates) {
          if (selectedDates && selectedDates[0]) {
            state.selectedDateIso = B.toIsoDateLocal(selectedDates[0]);
            state.submittedUrl = '';
            renderBookingSummary();
          }
        }
      });
    } else {
      dateInput.addEventListener('change', function () {
        state.selectedDateIso = dateInput.value;
        state.submittedUrl = '';
        renderBookingSummary();
      });
    }
  }

  function setBookingStep(stepNumber, scrollIfOut) {
    const nextStep = Math.max(1, Math.min(3, stepNumber));
    state.bookingStep = nextStep;

    const form = document.getElementById('booking-form');
    if (!form) return;

    const stepPanels = form.querySelectorAll('[data-booking-step]');
    for (let i = 0; i < stepPanels.length; i++) {
      const num = parseInt(stepPanels[i].getAttribute('data-booking-step'), 10);
      const active = num === nextStep;
      stepPanels[i].hidden = !active;
      stepPanels[i].classList.toggle('is-active', active);
    }

    const pills = form.querySelectorAll('[data-step-target]');
    for (let p = 0; p < pills.length; p++) {
      const target = parseInt(pills[p].getAttribute('data-step-target'), 10);
      const isActive = target === nextStep;
      const isDone = target < nextStep;
      pills[p].classList.toggle('is-active', isActive);
      pills[p].classList.toggle('is-complete', isDone);
      pills[p].setAttribute('aria-selected', isActive ? 'true' : 'false');
    }

    const countEl = document.getElementById('booking-step-count');
    if (countEl) {
      countEl.textContent = 'Step ' + nextStep + ' of 3';
    }

    if (typeof window.ScrollTrigger === 'function') {
      window.ScrollTrigger.refresh();
    }

    if (scrollIfOut) {
      const rect = form.getBoundingClientRect();
      if (rect.top < 72 || rect.top > window.innerHeight - 120) {
        const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        form.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
      }
    }
  }

  function initBookingForm() {
    const form = document.getElementById('booking-form');
    const nameInput = document.getElementById('client-name');
    const phoneInput = document.getElementById('client-phone');
    const notesInput = document.getElementById('client-notes');
    const errorBox = document.getElementById('booking-error-box');
    const step1Error = document.getElementById('step1-error');
    const nameError = document.getElementById('name-error');
    const phoneError = document.getElementById('phone-error');
    const dateError = document.getElementById('date-error');
    const submitBtn = document.getElementById('booking-submit-btn');
    const successBox = document.getElementById('booking-success-box');
    const waLink = document.getElementById('booking-wa-link');
    const summaryPre = document.getElementById('booking-confirm-summary');

    if (!form) return;

    function validateStep1() {
      if (step1Error) step1Error.textContent = '';
      if (state.selectedServiceIds.length === 0) {
        if (step1Error) step1Error.textContent = 'Please select at least one service to continue.';
        return false;
      }
      return true;
    }

    function validateStep2() {
      if (dateError) dateError.textContent = '';
      if (!B.isDateSelectable(state.selectedDateIso, new Date(), C.contact.leadTimeDays)) {
        if (dateError) dateError.textContent = 'Please choose a date at least 2 days from today.';
        return false;
      }
      return true;
    }

    const next1Btn = document.getElementById('booking-next-1');
    const back2Btn = document.getElementById('booking-back-2');
    const next2Btn = document.getElementById('booking-next-2');
    const back3Btn = document.getElementById('booking-back-3');

    if (next1Btn) {
      next1Btn.addEventListener('click', function () {
        if (validateStep1()) setBookingStep(2, true);
      });
    }
    if (back2Btn) {
      back2Btn.addEventListener('click', function () {
        setBookingStep(1, true);
      });
    }
    if (next2Btn) {
      next2Btn.addEventListener('click', function () {
        if (validateStep2()) setBookingStep(3, true);
      });
    }
    if (back3Btn) {
      back3Btn.addEventListener('click', function () {
        setBookingStep(2, true);
      });
    }

    const stepPills = form.querySelectorAll('[data-step-target]');
    for (let i = 0; i < stepPills.length; i++) {
      stepPills[i].addEventListener('click', function () {
        const target = parseInt(this.getAttribute('data-step-target'), 10);
        if (target <= state.bookingStep) {
          setBookingStep(target, false);
          return;
        }
        if (!validateStep1()) {
          setBookingStep(1, false);
          return;
        }
        if (target >= 3 && !validateStep2()) {
          setBookingStep(2, false);
          return;
        }
        setBookingStep(target, false);
      });
    }

    setBookingStep(1, false);

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (state.submitting) return;

      state.clientName = nameInput ? nameInput.value.trim() : '';
      state.clientPhone = phoneInput ? phoneInput.value.trim() : '';
      state.notes = notesInput ? notesInput.value.trim() : '';

      const errors = [];
      let errorStep = 3;
      if (step1Error) step1Error.textContent = '';
      if (nameError) nameError.textContent = '';
      if (phoneError) phoneError.textContent = '';
      if (dateError) dateError.textContent = '';
      if (errorBox) {
        errorBox.hidden = true;
        errorBox.textContent = '';
      }

      if (state.selectedServiceIds.length === 0) {
        if (step1Error) step1Error.textContent = 'Please select at least one service to continue.';
        errors.push('Select at least one service from Step 1.');
        errorStep = 1;
      }

      if (!B.isDateSelectable(state.selectedDateIso, new Date(), C.contact.leadTimeDays)) {
        if (dateError) dateError.textContent = 'Please choose a date at least 2 days from today.';
        errors.push('Date must be at least 2 days ahead.');
        if (errorStep === 3) errorStep = 2;
      }

      if (!state.clientName || state.clientName.length < 2) {
        if (nameError) nameError.textContent = 'Please enter your name.';
        errors.push('Enter your name.');
      }

      const phoneCheck = B.validateSAMobile(state.clientPhone);
      if (!phoneCheck.valid) {
        if (phoneError) phoneError.textContent = phoneCheck.error;
        errors.push(phoneCheck.error);
      }

      if (errors.length > 0) {
        setBookingStep(errorStep, true);
        if (errorStep === 3 && errorBox) {
          errorBox.hidden = false;
          errorBox.textContent = errors[0];
        }
        if (successBox) successBox.hidden = true;
        return;
      }

      state.submitting = true;
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Preparing WhatsApp summary...';
      }

      const bookingPayload = {
        clientName: state.clientName,
        clientPhoneDisplay: phoneCheck.display,
        selectedServiceIds: state.selectedServiceIds.slice(),
        visitType: state.visitType,
        houseCallAreaId: state.houseCallAreaId,
        date: state.selectedDateIso,
        time: state.selectedTime,
        notes: state.notes
      };

      const waUrl = B.buildWhatsAppUrl(bookingPayload, C);
      const waMessage = B.buildWhatsAppMessage(bookingPayload, C);

      setTimeout(function () {
        state.submitting = false;
        state.submittedUrl = waUrl;
        state.submittedSummary = waMessage;

        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Send booking on WhatsApp';
        }
        if (successBox && waLink && summaryPre) {
          waLink.setAttribute('href', waUrl);
          summaryPre.textContent = waMessage;
          successBox.hidden = false;
          successBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          // Trigger anchor navigation to open WhatsApp in a new tab without window.open()
          waLink.click();
        }
      }, 180);
    });
  }

  function initDemoToggleAndNav() {
    const toggleBtn = document.getElementById('toggle-demo-btn');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        state.showDemoHighlights = !state.showDemoHighlights;
        document.body.classList.toggle('show-demo-highlights', state.showDemoHighlights);
        toggleBtn.setAttribute('aria-pressed', state.showDemoHighlights ? 'true' : 'false');
        toggleBtn.textContent = state.showDemoHighlights ? 'Hide demo highlights' : 'Show demo content';
      });
    }

    const menuBtn = document.getElementById('mobile-menu-btn');
    const drawer = document.getElementById('mobile-drawer');
    if (menuBtn && drawer) {
      menuBtn.addEventListener('click', function () {
        const open = drawer.classList.toggle('is-open');
        menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      const links = drawer.querySelectorAll('a');
      for (let i = 0; i < links.length; i++) {
        links[i].addEventListener('click', function () {
          drawer.classList.remove('is-open');
          menuBtn.setAttribute('aria-expanded', 'false');
        });
      }
    }

    const backToTopBtn = document.getElementById('back-to-top-btn');
    if (backToTopBtn) {
      const updateBackToTop = function () {
        const y = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
        backToTopBtn.classList.toggle('is-visible', y > 180);
      };
      window.addEventListener('scroll', updateBackToTop, { passive: true });
      updateBackToTop();

      backToTopBtn.addEventListener('click', function () {
        const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({
          top: 0,
          behavior: prefersReduced ? 'auto' : 'smooth'
        });
      });
    }
  }

  function initMotion() {
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    if (typeof window.gsap !== 'function') return;

    const gsap = window.gsap;
    if (typeof window.ScrollTrigger === 'function') {
      gsap.registerPlugin(window.ScrollTrigger);
    }

    gsap.from('.hero__copy > *', {
      y: 18,
      opacity: 0,
      duration: 0.6,
      stagger: 0.08,
      ease: 'power3.out',
      clearProps: 'transform,opacity'
    });

    gsap.from('.hero__panels .arch-panel', {
      y: 26,
      opacity: 0,
      scale: 0.96,
      duration: 0.68,
      stagger: 0.14,
      delay: 0.1,
      ease: 'power3.out',
      clearProps: 'transform,opacity'
    });

    gsap.from('.hero__panels .arch-panel__photo', {
      scale: 1.15,
      duration: 0.95,
      delay: 0.2,
      ease: 'power2.out',
      clearProps: 'transform'
    });

    if (typeof window.ScrollTrigger === 'function') {
      const headers = document.querySelectorAll('.section-header');
      for (let h = 0; h < headers.length; h++) {
        const headerChildren = headers[h].children;
        if (headerChildren.length === 0) continue;
        gsap.from(headerChildren, {
          scrollTrigger: {
            trigger: headers[h],
            start: 'top 95%',
            once: true
          },
          y: 16,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity'
        });
      }

      const galleryTrack = document.getElementById('gallery-track');
      if (galleryTrack) {
        gsap.from('#gallery-track .gallery-item', {
          scrollTrigger: {
            trigger: galleryTrack,
            start: 'top 95%',
            once: true
          },
          y: 22,
          opacity: 0,
          duration: 0.6,
          stagger: 0.09,
          ease: 'power2.out',
          clearProps: 'transform,opacity'
        });

        gsap.from('#gallery-track .gallery-arch__img', {
          scrollTrigger: {
            trigger: galleryTrack,
            start: 'top 95%',
            once: true
          },
          scale: 1.09,
          duration: 0.85,
          stagger: 0.09,
          ease: 'power2.out',
          clearProps: 'transform'
        });
      }

      const revealEls = document.querySelectorAll(
        '.service-card, .menu-card, .step-card, .fee-tile, .house-calls-band, .about-story-box, .testimonial-card, .faq-item, .booking-form-card, .booking-summary-card, .contact-card'
      );
      for (let i = 0; i < revealEls.length; i++) {
        gsap.from(revealEls[i], {
          scrollTrigger: {
            trigger: revealEls[i],
            start: 'top 95%',
            once: true
          },
          y: 16,
          opacity: 0,
          duration: 0.5,
          ease: 'power2.out',
          clearProps: 'transform,opacity'
        });
      }

      window.ScrollTrigger.refresh();
    }
  }

  function init() {
    renderBrandConstants();
    renderServicesOverview();
    renderPriceMenu();
    renderBookingStepsAndHouseCalls();
    renderGallery();
    renderAboutAndTestimonials();
    renderFaqs();
    renderContactAndFooter();
    renderBookingServicePicker();
    renderVisitOptions();
    renderTimeSlots();
    initDatePicker();
    renderBookingSummary();
    initBookingForm();
    initDemoToggleAndNav();
    initMotion();
    document.body.setAttribute('data-app-ready', 'true');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
