/**
 * ═══════════════════════════════════════════════════════════════
 *  ALGORITHM — ترقی / تنزل ابجدی
 * ═══════════════════════════════════════════════════════════════
 */

import { ABJAD_ORDER } from '../data/tables.js';
import { runAllTests }  from '../engine/tests.js';
import { getNextInSequence, getDirection } from '../engine/sequence.js';

/**
 * اجرای الگوریتم ترقی یا تنزل ابجدی
 * @param {string[]} letters  حروف ورودی
 * @param {object}   config   تنظیمات آزمون‌ها
 * @param {string}   mode     'abjad-up' | 'abjad-down'
 * @returns {{ mostahsalat: string[], steps: object[] }}
 */
export function runAbjadUpDown(letters, config, mode) {
  const seq       = ABJAD_ORDER;
  const direction = getDirection(mode);
  const mostahsalat = [];
  const steps       = [];

  // اولین حرف بدون آزمون پذیرفته می‌شود
  mostahsalat.push(letters[0]);
  steps.push({
    type: 'first', original: letters[0], final: letters[0],
    outcome: 'accepted', path: [letters[0]], tests: null,
  });

  for (let i = 1; i < letters.length; i++) {
    const original      = letters[i];
    const snapshotBefore = [...mostahsalat];
    const origTest       = runAllTests(original, mostahsalat, config);

    if (origTest.passed) {
      mostahsalat.push(original);
      steps.push({ type: 'normal', original, final: original, outcome: 'accepted', path: [original], tests: origTest.results, snapshotBefore });
      continue;
    }

    // فرآیند ترقی/تنزل — حداکثر یک دور کامل
    const path = [original];
    let current   = original;
    let found     = false;
    let lastTests = origTest.results;

    for (let t = 0; t < seq.length - 1; t++) {
      const next = getNextInSequence(current, seq, direction);
      if (!next) break;
      current = next;
      if (current === original) break;   // یک دور کامل زده شد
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
