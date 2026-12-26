import test from 'node:test';
import assert from 'node:assert/strict';
import { MENU_ITEMS } from '../data/frostyData';
import {
  buildEnquiryMessage,
  buildTelUrl,
  buildWhatsAppUrl,
  filterMenuEntries,
  formatIndianPhone,
  toggleGalleryLike,
} from './whatsapp';

test('filterMenuEntries returns all items or exact category matches', () => {
  assert.equal(filterMenuEntries(MENU_ITEMS, 'all').length, MENU_ITEMS.length);

  const chicken = filterMenuEntries(MENU_ITEMS, 'chicken-specials');
  assert.deepEqual(
    chicken.map((i) => i.id),
    ['chilli-chicken', 'chicken-nuggets', 'chicken-lollipop']
  );

  const falooda = filterMenuEntries(MENU_ITEMS, 'falooda');
  assert.equal(falooda.length, 1);
  assert.equal(falooda[0].name, 'Layered Falooda');
});

test('formatIndianPhone formats 10-digit numbers cleanly', () => {
  assert.equal(formatIndianPhone('9787230381'), '+91 97872 30381');
  assert.equal(formatIndianPhone('7598071520'), '+91 75980 71520');
});

test('buildWhatsAppUrl and buildTelUrl generate valid encoded links', () => {
  const wa = buildWhatsAppUrl('8778834895', 'Hi Frosty Zesty!\nOrder check');
  assert.ok(wa.startsWith('https://wa.me/918778834895?text='));
  assert.ok(wa.includes(encodeURIComponent('Hi Frosty Zesty!')));

  assert.equal(buildTelUrl('9787230381'), 'tel:+919787230381');
});

test('buildEnquiryMessage supports general, menu, and celebration modes', () => {
  const general = buildEnquiryMessage({ topic: 'general' });
  assert.match(general, /Frosty Zesty/);

  const menu = buildEnquiryMessage({ topic: 'menu', itemName: 'Layered Falooda' });
  assert.match(menu, /Layered Falooda/);

  const event = buildEnquiryMessage({
    topic: 'event',
    occasionType: 'Wedding',
    guestCount: '150',
    eventDate: '2027-01-14',
    note: 'Ice cream and beeda',
  });
  assert.match(event, /Wedding/);
  assert.match(event, /150/);
  assert.match(event, /2027-01-14/);
  assert.match(event, /Ice cream and beeda/);
});

test('toggleGalleryLike adds and removes ids idempotently', () => {
  const first = toggleGalleryLike([], 'ig-falooda');
  assert.deepEqual(first, ['ig-falooda']);
  assert.deepEqual(toggleGalleryLike(first, 'ig-falooda'), []);
});
