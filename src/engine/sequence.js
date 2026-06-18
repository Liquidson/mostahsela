/**
 * ═══════════════════════════════════════════════════════════════
 *  MODULE 3 — SEQUENCE HELPERS
 *  منطق دایره چرخه‌ای: ترتیب، حرکت، جهت
 * ═══════════════════════════════════════════════════════════════
 */

import { ABJAD_ORDER } from '../data/tables.js';

/**
 * برگرداندن دنباله مورد استفاده بر اساس حالت
 * @param {string}   mode
 * @param {string[]} customCircle  دایره دلخواه کاربر (فقط در حالت‌های circle)
 * @returns {string[]}
 */
export function getSequence(mode, customCircle = []) {
  if (mode === 'abjad-up' || mode === 'abjad-down') return [...ABJAD_ORDER];
  return [...customCircle];
}

/**
 * پیدا کردن حرف بعدی در دنباله (چرخه‌ای)
 * @param {string}   letter     حرف فعلی
 * @param {string[]} seq        دنباله
 * @param {string}   direction  'up' | 'down'
 * @returns {string|null}       حرف بعدی یا null اگر در دنباله نباشد
 */
export function getNextInSequence(letter, seq, direction) {
  const idx = seq.indexOf(letter);
  if (idx === -1) return null;
  if (direction === 'up')   return seq[(idx + 1) % seq.length];
  if (direction === 'down') return seq[(idx - 1 + seq.length) % seq.length];
  return null;
}

/**
 * تشخیص جهت حرکت از روی حالت
 * @param {string} mode
 * @returns {'up'|'down'}
 */
export function getDirection(mode) {
  return (mode === 'abjad-up' || mode === 'circle-up') ? 'up' : 'down';
}
