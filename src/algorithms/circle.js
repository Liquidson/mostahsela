/**
 * ═══════════════════════════════════════════════════════════════
 *  ALGORITHM — ترقی / تنزل دایره دلخواه
 * ═══════════════════════════════════════════════════════════════
 */

import { runAllTests }  from '../engine/tests.js';
import { getNextInSequence, getDirection } from '../engine/sequence.js';

/**
 * اجرای الگوریتم ترقی یا تنزل در دایره دلخواه
 * @param {string[]} letters       حروف ورودی
 * @param {object}   config        تنظیمات آزمون‌ها
 * @param {string}   mode          'circle-up' | 'circle-down'
 * @param {string[]} customCircle  دایره دلخواه کاربر
 * @returns {{ mostahsalat: string[], steps: object[] }}
 */
export function runCircle(letters, config, mode, customCircle) {
  const seq       = customCircle;
  const direction = getDirection(mode);
  const mostahsalat = [];
  const steps       = [];

  // اعتبارسنجی حرف اول در دایره
  if (!seq.includes(letters[0])) {
    steps.push({ type: 'out-of-circle', original: letters[0], final: null, outcome: 'failed', path: [letters[0]], tests: null });
  } else {
    mostahsalat.push(letters[0]);
    steps.push({ type: 'first', original: letters[0], final: letters[0], outcome: 'accepted', path: [letters[0]], tests: null });
  }

  for (let i = 1; i < letters.length; i++) {
    const original      = letters[i];
    const snapshotBefore = [...mostahsalat];

    if (!seq.includes(original)) {
      steps.push({ type: 'out-of-circle', original, final: null, outcome: 'failed', path: [original], tests: null, snapshotBefore });
      continue;
    }

    const origTest = runAllTests(original, mostahsalat, config);

    if (origTest.passed) {
      mostahsalat.push(original);
      steps.push({ type: 'normal', original, final: original, outcome: 'accepted', path: [original], tests: origTest.results, snapshotBefore });
      continue;
    }

    // فرآیند ترقی/تنزل در دایره — حداکثر یک دور کامل
    const path = [original];
    let current   = original;
    let found     = false;
    let lastTests = origTest.results;

    for (let t = 0; t < seq.length - 1; t++) {
      const next = getNextInSequence(current, seq, direction);
      if (!next) break;
      current = next;
      if (current === original) break;
      if (!path.includes(current)) path.push(current);

      const test = runAllTests(current, mostahsalat, config);
      lastTests  = test.results;

      if (test.passed) {
        mostahsalat.push(current);
        steps.push({ type: 'changed', original, final: current, outcome: 'changed', path, tests: test.results, snapshotBefore });
        found = true;
        break;
      }
    }

    if (!found) {
      steps.push({ type: 'failed', original, final: null, outcome: 'failed', path, tests: lastTests, snapshotBefore });
    }
  }

  return { mostahsalat, steps };
}
