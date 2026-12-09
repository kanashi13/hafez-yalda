import test from 'node:test';
import assert from 'node:assert/strict';
import { randomIndex, pickPoem, couplets, toFa, daysToYalda, shareText } from '../site/js/core.js';

test('randomIndex در بازه می‌ماند', () => {
  for (let i = 0; i < 2000; i++) {
    const n = randomIndex(495);
    assert.ok(n >= 0 && n < 495);
  }
});
test('فال تکراری پشت‌سرهم نمی‌آید', () => {
  const poems = [{ id: 1 }, { id: 2 }];
  for (let i = 0; i < 50; i++) assert.equal(pickPoem(poems, 1).id, 2);
});
test('بیت‌بندی و ارقام فارسی', () => {
  assert.deepEqual(couplets(['a', 'b', 'c']), [['a', 'b'], ['c']]);
  assert.equal(toFa(495), '۴۹۵');
  assert.match(shareText({ id: 3, poem: ['a', 'b'] }), /۳[\s\S]*a\nb/);
});
test('شمارش تا یلدا: ۳۰ آذر ۱۴۰۵ برابر ۲۱ دسامبر ۲۰۲۶ است', () => {
  assert.equal(daysToYalda(new Date(2026, 11, 8)), 13);
  assert.equal(daysToYalda(new Date(2026, 11, 21)), 0);
});
