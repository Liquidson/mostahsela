/**
 * ═══════════════════════════════════════════════════════════════
 *  MODULE 2 — TEST ENGINE
 *  سه آزمون مستقل: تناقض آوایی، هم‌آوایی، تکرار
 * ═══════════════════════════════════════════════════════════════
 */

import { TANAQOZ_TABLE, HAMAVAI_TABLE, isHaqException } from '../data/tables.js';

/**
 * آزمون تناقض آوایی
 * بررسی می‌کند حرف جدید با N حرف آخر سطر مستحصلات تناقض آوایی نداشته باشد
 * @param {string}   letter  حرف مورد آزمون
 * @param {string[]} lastN   آخرین N حرف سطر مستحصلات
 * @returns {{ pass: boolean, reason: string }}
 */
export function testTanaqoz(letter, lastN) {
  const conflicts = TANAQOZ_TABLE[letter] || [];
  if (conflicts.length === 0) return { pass: true, reason: 'این حرف تناقض آوایی ندارد' };

  const conflicting = lastN.filter(c => conflicts.includes(c));

  if (conflicting.length > 0 && isHaqException(letter, conflicting)) {
    return { pass: true, reason: `استثنای حق: ${letter} با ${conflicting.join('،')} در صوت حق خوانده می‌شود` };
  }
  if (conflicting.length > 0) {
    return { pass: false, reason: `تناقض با: ${conflicting.join('، ')}` };
  }
  return { pass: true, reason: 'بدون تناقض' };
}

/**
 * آزمون هم‌آوایی
 * بررسی می‌کند هم‌آوای حرف جدید در N حرف آخر سطر وجود نداشته باشد
 * @param {string}   letter
 * @param {string[]} lastN
 * @returns {{ pass: boolean, reason: string }}
 */
export function testHamavai(letter, lastN) {
  const homophones = HAMAVAI_TABLE[letter] || [];
  if (homophones.length === 0) return { pass: true, reason: 'این حرف هم‌آوا ندارد' };

  const found = lastN.filter(c => homophones.includes(c));
  if (found.length > 0) {
    return { pass: false, reason: `هم‌آوا با: ${found.join('، ')} در سطر موجود است` };
  }
  return { pass: true, reason: 'بدون هم‌آوا در سطر' };
}

/**
 * آزمون تکرار
 * بررسی می‌کند خود حرف در N حرف آخر سطر تکرار نشده باشد
 * @param {string}   letter
 * @param {string[]} lastN
 * @returns {{ pass: boolean, reason: string }}
 */
export function testTakrar(letter, lastN) {
  if (lastN.includes(letter)) {
    return { pass: false, reason: `حرف "${letter}" در ${lastN.length} حرف آخر تکرار شده` };
  }
  return { pass: true, reason: 'تکرار نشده' };
}

/**
 * اجرای همه آزمون‌های فعال روی یک حرف
 * @param {string}   letter        حرف مورد آزمون
 * @param {string[]} mostahsalat   سطر مستحصلات فعلی
 * @param {object}   config        تنظیمات آزمون‌ها
 * @returns {{ passed: boolean, results: object }}
 */
export function runAllTests(letter, mostahsalat, config) {
  const results = {};
  let passed = true;

  if (config.tanaqoz.active) {
    const lastN = mostahsalat.slice(-config.tanaqoz.num);
    const r = testTanaqoz(letter, lastN);
    results.tanaqoz = { ...r, checked: lastN };
    if (!r.pass) passed = false;
  } else {
    results.tanaqoz = { pass: true, reason: 'غیرفعال', checked: [], skipped: true };
  }

  if (config.hamavai.active) {
    const lastN = mostahsalat.slice(-config.hamavai.num);
    const r = testHamavai(letter, lastN);
    results.hamavai = { ...r, checked: lastN };
    if (!r.pass) passed = false;
  } else {
    results.hamavai = { pass: true, reason: 'غیرفعال', checked: [], skipped: true };
  }

  if (config.takrar.active) {
    const lastN = mostahsalat.slice(-config.takrar.num);
    const r = testTakrar(letter, lastN);
    results.takrar = { ...r, checked: lastN };
    if (!r.pass) passed = false;
  } else {
    results.takrar = { pass: true, reason: 'غیرفعال', checked: [], skipped: true };
  }

  return { passed, results };
}
