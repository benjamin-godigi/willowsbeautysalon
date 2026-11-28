import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const sandbox = { window: {}, Date, Math, Array, Object, String, Number, encodeURIComponent, RegExp };
sandbox.window = sandbox;
vm.runInNewContext(fs.readFileSync(new URL('../js/content.js', import.meta.url), 'utf8'), sandbox);
vm.runInNewContext(fs.readFileSync(new URL('../js/booking.js', import.meta.url), 'utf8'), sandbox);

const CONTENT = sandbox.window.WILLOWS_CONTENT;
const Booking = sandbox.window.WillowsBooking;

test('2-day advance rule blocks today and tomorrow and allows today + 2 days', () => {
  const ref = new Date(2026, 10, 27); // 27 Nov 2026
  const minDate = Booking.getMinBookingDate(ref, CONTENT.contact.leadTimeDays);
  assert.equal(Booking.toIsoDateLocal(minDate), '2026-11-29');

  assert.equal(Booking.isDateSelectable('2026-11-27', ref, 2), false);
  assert.equal(Booking.isDateSelectable('2026-11-28', ref, 2), false);
  assert.equal(Booking.isDateSelectable('2026-11-29', ref, 2), true);
  assert.equal(Booking.isDateSelectable('2026-12-03', ref, 2), true);
});

test('South African date formatting outputs DD Month YYYY', () => {
  assert.equal(Booking.formatDateSA('2026-11-29'), '29 November 2026');
  assert.equal(Booking.formatDateSA('2026-04-05'), '05 April 2026');
});

test('South African mobile validation accepts valid numbers and rejects invalid ones', () => {
  const validLocal = Booking.validateSAMobile('071 039 2095');
  assert.equal(validLocal.valid, true);
  assert.equal(validLocal.normalized, '27710392095');
  assert.equal(validLocal.display, '071 039 2095');

  const validIntl = Booking.validateSAMobile('+27 82-555-0142');
  assert.equal(validIntl.valid, true);
  assert.equal(validIntl.normalized, '27825550142');

  assert.equal(Booking.validateSAMobile('').valid, false);
  assert.equal(Booking.validateSAMobile('0123').valid, false);
  assert.equal(Booking.validateSAMobile('021 555 0100').valid, false);
  assert.equal(Booking.validateSAMobile('abc1234567').valid, false);
});

test('Estimate math sums priced services + house-call fee and excludes unpriced services', () => {
  const salonEstimate = Booking.calculateEstimate(
    ['gel-hand', 'art-french', 'brows'],
    'salon',
    null,
    CONTENT
  );
  assert.equal(salonEstimate.servicesSubtotalZar, 200);
  assert.equal(salonEstimate.houseCallFeeZar, 0);
  assert.equal(salonEstimate.totalZar, 200);
  assert.equal(salonEstimate.hasUnpricedServices, true);
  assert.equal(salonEstimate.unpricedItems.length, 1);
  assert.equal(salonEstimate.unpricedItems[0].name, 'Brows');

  const mamreEstimate = Booking.calculateEstimate(
    ['rubber-base-overlay', 'art-chrome', 'hair-long', 'makeup-service'],
    'house-call',
    'house-mamre',
    CONTENT
  );
  assert.equal(mamreEstimate.servicesSubtotalZar, 340); // 200 + 50 + 90
  assert.equal(mamreEstimate.houseCallFeeZar, 60);
  assert.equal(mamreEstimate.totalZar, 400);
  assert.equal(mamreEstimate.hasUnpricedServices, true);
});

test('Generated WhatsApp URL uses single constant 27710392095 and encodes full summary', () => {
  const url = Booking.buildWhatsAppUrl({
    clientName: 'Chloe Daniels',
    clientPhoneDisplay: '082 555 0142',
    selectedServiceIds: ['gel-toes', 'hair-short', 'lashes'],
    visitType: 'house-call',
    houseCallAreaId: 'house-atlantis',
    date: '2026-11-29',
    time: '14:00',
    notes: 'Gate is near the corner shop'
  }, CONTENT);

  assert.ok(url.startsWith('https://wa.me/27710392095?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.ok(decoded.includes('Chloe Daniels'));
  assert.ok(decoded.includes('Gel toes (R100)'));
  assert.ok(decoded.includes('Short hair (R70)'));
  assert.ok(decoded.includes('Lashes (Price on request)'));
  assert.ok(decoded.includes('House call — Atlantis (+R40)'));
  assert.ok(decoded.includes('29 November 2026'));
  assert.ok(decoded.includes('14:00'));
  assert.ok(decoded.includes('R210 + quote for unpriced services'));
  assert.ok(decoded.includes('Gate is near the corner shop'));
});
