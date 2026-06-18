/**
 * ═══════════════════════════════════════════════════════════════
 *  ALGORITHM — مستحصله صفی
 * ═══════════════════════════════════════════════════════════════
 */

import { runAllTests } from '../engine/tests.js';

/**
 * اجرای الگوریتم صفی
 * حرف مردود در صف انتظار می‌ماند و با هر تغییر سطر دوباره آزمون می‌شود
 * @param {string[]} letters  حروف ورودی
 * @param {object}   config   تنظیمات آزمون‌ها
 * @returns {{ mostahsalat: string[], steps: object[], remainingQueue: string[] }}
 */
export function runQueue(letters, config) {
  const mostahsalat = [];
  const queue       = [];
  const steps       = [];

  mostahsalat.push(letters[0]);
  steps.push({ type: 'first', original: letters[0], final: letters[0], outcome: 'accepted', tests: null, source: 'main' });

  /** تلاش برای خروج حروف صف پس از هر تغییر در سطر مستحصلات */
  function drainQueue() {
    let drained = true;
    while (drained) {
      drained = false;
      for (let q = 0; q < queue.length; q++) {
        const qLetter        = queue[q];
        const snapshotBefore = [...mostahsalat];
        const test           = runAllTests(qLetter, mostahsalat, config);

        if (test.passed) {
          mostahsalat.push(qLetter);
          queue.splice(q, 1);
          steps.push({ type: 'queue-accept', original: qLetter, final: qLetter, outcome: 'accepted', tests: test.results, snapshotBefore, source: 'queue' });
          drained = true;
          break; // از اول صف دوباره بررسی
        }
      }
    }
  }

  for (let i = 1; i < letters.length; i++) {
    const original      = letters[i];
    const snapshotBefore = [...mostahsalat];
    const test           = runAllTests(original, mostahsalat, config);

    if (test.passed) {
      mostahsalat.push(original);
      steps.push({ type: 'normal', original, final: original, outcome: 'accepted', tests: test.results, snapshotBefore, source: 'main' });
      drainQueue();
    } else {
      queue.push(original);
      steps.push({ type: 'queued', original, final: null, outcome: 'queued', tests: test.results, snapshotBefore, source: 'main' });
      drainQueue();
    }
  }

  drainQueue(); // بررسی نهایی صف

  return { mostahsalat, steps, remainingQueue: [...queue] };
}
