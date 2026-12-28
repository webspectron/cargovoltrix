// Tests for reference numbers (BRAND_GUIDE §7).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { generateReference, referenceFor, REFERENCE_PATTERN } from '../src/shared/references.ts';

test('generateReference: CV-SL/TKT/INV/REV + 6 digits', () => {
  for (const [kind, prefix] of [['seal', 'CV-SL-'], ['ticket', 'CV-TKT-'], ['invoice', 'CV-INV-'], ['review', 'CV-REV-']] as const) {
    for (let i = 0; i < 500; i++) {
      const ref = generateReference(kind);
      assert.ok(ref.startsWith(prefix), ref);
      assert.match(ref, REFERENCE_PATTERN);
    }
  }
});

test('referenceFor is stable per seed and well-formed', () => {
  assert.equal(referenceFor('invoice', 'INV-2026-48213'), referenceFor('invoice', 'INV-2026-48213'));
  assert.notEqual(referenceFor('invoice', 'INV-2026-48213'), referenceFor('invoice', 'INV-2026-48214'));
  assert.match(referenceFor('invoice', 'x'), /^CV-INV-\d{6}$/);
});
