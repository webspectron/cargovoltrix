import { test } from 'node:test';
import assert from 'node:assert/strict';
import { toDeliveryWindow } from '../src/shared/deliveryTime.js';

test('typed times are stored as "by h:mm AM/PM"', () => {
  for (const typed of ['9pm', '9:00 PM', 'by 9 p.m.', '21:00']) assert.equal(toDeliveryWindow(typed), 'by 9:00 PM', typed);
  assert.equal(toDeliveryWindow('00:30'), 'by 12:30 AM');
  assert.equal(toDeliveryWindow('12 pm'), 'by 12:00 PM');
});

test('other wording and unclear values are left alone', () => {
  for (const typed of ['End of Day', '9', '25:00', '13pm']) assert.equal(toDeliveryWindow(typed), typed);
  assert.equal(toDeliveryWindow('  '), '');
});
