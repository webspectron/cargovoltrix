import { test } from 'node:test';
import assert from 'node:assert/strict';
import { recalculateETAOnDelay } from '../src/services/planningEngine.js';

test('a delay never invents a delivery date', () => {
  assert.deepEqual(recalculateETAOnDelay('', 24), { newETADate: '', newETATime: '' });
  assert.deepEqual(recalculateETAOnDelay('2-3 Business Days', 24), { newETADate: '2-3 Business Days', newETATime: '' });
});

test('a delay still moves a real delivery date', () => {
  assert.match(recalculateETAOnDelay('September 30, 2026', 48).newETADate, /Oct 2, 2026/);
});
