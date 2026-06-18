/**
 * ═══════════════════════════════════════════════════════════════
 *  ALGORITHM — مستحصله حذفی
 * ═══════════════════════════════════════════════════════════════
 */

import { runAllTests } from '../engine/tests.js';

/**
 * اجرای الگوریتم حذفی
 * حرف مردود از سطر مستحصلات حذف می‌شود
 * @param {string[]} letters  حروف ورودی
 * @param {object}   config   تنظیمات آزمون‌ها
 * @returns {{ mostahsalat: string[], steps: object[] }}
 */
export function runDeletion(letters, config) {
  const mostahsalat = [];
  const steps       = [];

  mostahsalat.push(letters[0]);
  steps.push({ type: 'first', original: letters[0], final: letters[0], outcome: 'accepted', tests: null });

  for (let i = 1; i < letters.length; i++) {
    const original      = letters[i];
    const snapshotBefore = [...mostahsalat];
    const test           = runAllTests(original, mostahsalat, config);

    if (test.passed) {
      mostahsalat.push(original);
      steps.push({ type: 'normal', original, final: original, outcome: 'accepted', path: [original], tests: test.results, snapshotBefore });
    } else {
      steps.push({ type: 'deleted', original, final: null, outcome: 'deleted', path: [original], tests: test.results, snapshotBefore });
    }
  }

  return { mostahsalat, steps };
}
