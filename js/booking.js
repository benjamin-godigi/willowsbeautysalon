/**
 * @fileoverview Pure booking logic, date rule enforcement, South African mobile validation,
 * estimate calculation, and WhatsApp message/URL builder for Willows Beauty Salon.
 * Classic script attached to window.WillowsBooking (also CommonJS-compatible for Node tests).
 */
(function (root) {
  'use strict';

  const MONTHS = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  /**
   * Normalizes a Date to local midnight (00:00:00.000).
   * @param {Date|string} input
   * @returns {Date}
   */
  function toLocalMidnight(input) {
    if (input instanceof Date) {
      return new Date(input.getFullYear(), input.getMonth(), input.getDate());
    }
    if (typeof input === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(input)) {
      const parts = input.split('-');
      return new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    }
    const d = new Date(input);
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }

  /**
   * Formats a date as YYYY-MM-DD in local time.
   * @param {Date} date
   * @returns {string}
   */
  function toIsoDateLocal(date) {
    const d = toLocalMidnight(date);
    const y = String(d.getFullYear());
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  /**
   * Computes the earliest selectable booking date (today + leadTimeDays, default 2).
   * @param {Date} [referenceDate]
   * @param {number} [leadTimeDays=2]
   * @returns {Date}
   */
  function getMinBookingDate(referenceDate, leadTimeDays) {
    const days = typeof leadTimeDays === 'number' ? leadTimeDays : 2;
    const base = toLocalMidnight(referenceDate || new Date());
    base.setDate(base.getDate() + days);
    return base;
  }

  /**
   * Returns true if candidateDate is on or after today + 2 days.
   * @param {Date|string} candidateDate
   * @param {Date} [referenceDate]
   * @param {number} [leadTimeDays=2]
   * @returns {boolean}
   */
  function isDateSelectable(candidateDate, referenceDate, leadTimeDays) {
    if (!candidateDate) return false;
    const candidate = toLocalMidnight(candidateDate);
    if (Number.isNaN(candidate.getTime())) return false;
    const minDate = getMinBookingDate(referenceDate, leadTimeDays);
    return candidate.getTime() >= minDate.getTime();
  }

  /**
   * Formats a date in South African English format: "DD Month YYYY".
   * @param {Date|string} dateInput
   * @returns {string}
   */
  function formatDateSA(dateInput) {
    const d = toLocalMidnight(dateInput);
    if (Number.isNaN(d.getTime())) return '';
    const day = String(d.getDate()).padStart(2, '0');
    const month = MONTHS[d.getMonth()];
    const year = String(d.getFullYear());
    return day + ' ' + month + ' ' + year;
  }

  /**
   * Validates South African mobile numbers:
   * Accepts 06x, 07x, 08x (10 digits starting with 0) or +27 / 27 + 9 digits starting with 6, 7, or 8.
   * Rejects landlines, short numbers, or non-numeric garbage.
   * @param {string} rawPhone
   * @returns {{ valid: boolean, normalized: string, display: string, error: string }}
   */
  function validateSAMobile(rawPhone) {
    const input = typeof rawPhone === 'string' ? rawPhone.trim() : '';
    if (!input) {
      return { valid: false, normalized: '', display: '', error: 'Please enter your WhatsApp or mobile number.' };
    }
    if (!/^[\d\s\-+()]+$/.test(input)) {
      return { valid: false, normalized: '', display: '', error: 'Use numbers only (e.g. 071 039 2095 or +27 71 039 2095).' };
    }
    const digits = input.replace(/\D/g, '');
    let local = '';
    if (digits.length === 10 && digits.charAt(0) === '0') {
      local = digits;
    } else if (digits.length === 11 && digits.slice(0, 2) === '27') {
      local = '0' + digits.slice(2);
    } else {
      return {
        valid: false,
        normalized: '',
        display: '',
        error: 'Enter a valid 10-digit South African mobile number (e.g. 071 039 2095).'
      };
    }

    const prefix = local.slice(0, 2);
    if (prefix !== '06' && prefix !== '07' && prefix !== '08') {
      return {
        valid: false,
        normalized: '',
        display: '',
        error: 'Mobile number must start with 06, 07, 08, or +27 6/7/8.'
      };
    }

    const intl = '27' + local.slice(1);
    const display = local.slice(0, 3) + ' ' + local.slice(3, 6) + ' ' + local.slice(6);
    return {
      valid: true,
      normalized: intl,
      display: display,
      error: ''
    };
  }

  /**
   * Computes running booking estimate from selected service IDs and visit type.
   * Unpriced services (priceZar === null) are excluded from the numeric total and listed separately.
   * @param {Array<string>} selectedIds
   * @param {'salon'|'house-call'} visitType
   * @param {string} houseCallAreaId
   * @param {object} content
   * @returns {object}
   */
  function calculateEstimate(selectedIds, visitType, houseCallAreaId, content) {
    const ids = Array.isArray(selectedIds) ? selectedIds : [];
    const seen = Object.create(null);
    const pricedItems = [];
    const unpricedItems = [];
    let servicesSubtotalZar = 0;

    for (let i = 0; i < ids.length; i++) {
      const id = ids[i];
      if (!id || seen[id]) continue;
      seen[id] = true;
      const found = content.findServiceById(id);
      if (!found) continue;
      const item = found.item;
      if (typeof item.priceZar === 'number') {
        servicesSubtotalZar += item.priceZar;
        pricedItems.push({
          id: item.id,
          name: item.name,
          categoryTitle: found.categoryTitle,
          priceZar: item.priceZar,
          flag: item.flag,
          unit: item.unit || null
        });
      } else {
        unpricedItems.push({
          id: item.id,
          name: item.name,
          categoryTitle: found.categoryTitle,
          priceText: item.priceText || 'Price on request, ask on WhatsApp',
          flag: item.flag
        });
      }
    }

    let houseCallFeeZar = 0;
    let visitLabel = 'Salon visit (Atlantis)';
    let selectedArea = null;

    if (visitType === 'house-call') {
      for (let h = 0; h < content.houseCalls.length; h++) {
        if (content.houseCalls[h].id === houseCallAreaId || content.houseCalls[h].area.toLowerCase() === String(houseCallAreaId || '').toLowerCase()) {
          selectedArea = content.houseCalls[h];
          break;
        }
      }
      if (!selectedArea) {
        selectedArea = content.houseCalls[0];
      }
      houseCallFeeZar = selectedArea.feeZar;
      visitLabel = 'House call — ' + selectedArea.area + ' (+R' + selectedArea.feeZar + ')';
    }

    const totalZar = servicesSubtotalZar + houseCallFeeZar;
    return {
      pricedItems: pricedItems,
      unpricedItems: unpricedItems,
      hasUnpricedServices: unpricedItems.length > 0,
      servicesSubtotalZar: servicesSubtotalZar,
      houseCallFeeZar: houseCallFeeZar,
      totalZar: totalZar,
      visitType: visitType === 'house-call' ? 'house-call' : 'salon',
      houseCallArea: selectedArea ? selectedArea.area : null,
      visitLabel: visitLabel
    };
  }

  /**
   * Builds the plain-text WhatsApp message for a validated booking request.
   * @param {object} bookingState
   * @param {object} content
   * @returns {string}
   */
  function buildWhatsAppMessage(bookingState, content) {
    const estimate = calculateEstimate(
      bookingState.selectedServiceIds,
      bookingState.visitType,
      bookingState.houseCallAreaId,
      content
    );

    const serviceLines = [];
    for (let i = 0; i < estimate.pricedItems.length; i++) {
      const p = estimate.pricedItems[i];
      serviceLines.push('- ' + p.name + ' (R' + p.priceZar + ')');
    }
    for (let u = 0; u < estimate.unpricedItems.length; u++) {
      const up = estimate.unpricedItems[u];
      serviceLines.push('- ' + up.name + ' (Price on request)');
    }

    const dateText = bookingState.date ? formatDateSA(bookingState.date) : 'To be confirmed';
    const timeText = bookingState.time || 'To be confirmed';
    const estimateText = estimate.pricedItems.length > 0 || estimate.houseCallFeeZar > 0
      ? 'R' + estimate.totalZar + (estimate.hasUnpricedServices ? ' + quote for unpriced services' : '') + ' (Estimate only, confirmed on WhatsApp)'
      : 'Price on request, ask on WhatsApp';

    const lines = [
      'Hi ' + content.brand.fullName + ', I would like to request a booking:',
      '',
      'Name: ' + (bookingState.clientName || '').trim(),
      'Client WhatsApp: ' + (bookingState.clientPhoneDisplay || bookingState.clientPhone || '').trim(),
      'Services:',
      serviceLines.length > 0 ? serviceLines.join('\n') : '- None selected',
      'Visit type & area: ' + estimate.visitLabel,
      'Preferred date: ' + dateText,
      'Preferred time: ' + timeText + ' (Demo availability)',
      'Estimate: ' + estimateText
    ];

    const notes = (bookingState.notes || '').trim();
    if (notes) {
      lines.push('Notes: ' + notes);
    }
    lines.push('');
    lines.push('Sent from Willows Beauty Salon booking preview (booked 2+ days in advance).');
    return lines.join('\n');
  }

  /**
   * Builds the full https://wa.me/27710392095?text=... URL using the single constant in content.js.
   * @param {object} bookingState
   * @param {object} content
   * @returns {string}
   */
  function buildWhatsAppUrl(bookingState, content) {
    const base = content.contact.whatsappBaseUrl;
    const message = buildWhatsAppMessage(bookingState, content);
    return base + '?text=' + encodeURIComponent(message);
  }

  const api = {
    toLocalMidnight: toLocalMidnight,
    toIsoDateLocal: toIsoDateLocal,
    getMinBookingDate: getMinBookingDate,
    isDateSelectable: isDateSelectable,
    formatDateSA: formatDateSA,
    validateSAMobile: validateSAMobile,
    calculateEstimate: calculateEstimate,
    buildWhatsAppMessage: buildWhatsAppMessage,
    buildWhatsAppUrl: buildWhatsAppUrl
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.WillowsBooking = api;
  }
})(typeof window !== 'undefined' ? window : null);
