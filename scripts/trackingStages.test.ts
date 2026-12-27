import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildTrackingStages, historyDate, historyTime, newestFirst, stageForStatus } from '../src/shared/trackingStages.js';

const scan = (status: string, hour: number) => ({ status, occurredAt: `2026-10-01T${String(hour).padStart(2, '0')}:00:00Z` });
const summary = (stages: ReturnType<typeof buildTrackingStages>) =>
  stages.map((s) => `${s.id}:${s.state}:${s.events.length}`);

test('legacy status codes map to a stage', () => {
  assert.equal(stageForStatus('AT_FACILITY'), 'transit');
  assert.equal(stageForStatus('CREATED'), 'booked');
  assert.equal(stageForStatus('ON_HOLD'), undefined);
});

test('a collected shipment shows Accepted as current and later stages empty', () => {
  assert.deepEqual(summary(buildTrackingStages('RECEIVED', [scan('BOOKED', 1), scan('RECEIVED', 2)])), [
    'delivered:upcoming:0', 'out:upcoming:0', 'preparing:upcoming:0', 'transit:upcoming:0', 'accepted:current:2',
  ]);
});

test('a booked shipment has not been accepted yet', () => {
  const stages = buildTrackingStages('BOOKED', [scan('BOOKED', 1)]);
  assert.deepEqual(summary(stages).slice(-2), ['accepted:upcoming:0', 'booked:current:1']);
});

test('a hold stays at the stage already reached', () => {
  const stages = buildTrackingStages('ON_HOLD', [scan('ON_HOLD', 5), scan('RECEIVED', 1), scan('IN_TRANSIT', 3)]);
  const current = stages.find((s) => s.state === 'current')!;
  assert.equal(current.id, 'transit');
  assert.deepEqual(current.events.map((e) => e.status), ['ON_HOLD', 'IN_TRANSIT']);
});

test('scans ahead of a moved-back status are kept', () => {
  const stages = buildTrackingStages('IN_TRANSIT', [scan('RECEIVED', 1), scan('OUT_FOR_DELIVERY', 2)]);
  assert.equal(stages.reduce((n, s) => n + s.events.length, 0), 2);
  assert.equal(stages.find((s) => s.state === 'current')!.events.length, 1);
});

test('history rows are newest first with a 24-hour time', () => {
  assert.deepEqual(newestFirst([scan('BOOKED', 1), scan('IN_TRANSIT', 3), scan('RECEIVED', 2)]).map((e) => e.status),
    ['IN_TRANSIT', 'RECEIVED', 'BOOKED']);
  assert.equal(historyDate('Dec 27, 2026'), '27 Dec 2026');
  assert.equal(historyTime('1:26 PM UTC+1'), '13:26');
  assert.equal(historyTime('12:05 AM UTC'), '00:05');
  assert.equal(historyTime(''), '—');
});
