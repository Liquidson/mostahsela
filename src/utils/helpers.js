/**
 * ═══════════════════════════════════════════════════════════════
 *  UTILS — توابع کمکی عمومی
 * ═══════════════════════════════════════════════════════════════
 */

/** نگاشت حالت به برچسب فارسی */
export const MODE_LABELS = {
  'abjad-up':   'ترقی ابجدی',
  'abjad-down': 'تنزل ابجدی',
  'circle-up':  'ترقی دایره',
  'circle-down':'تنزل دایره',
  'deletion':   'حذفی',
  'queue':      'صفی',
};

/**
 * برگرداندن برچسب فارسی حالت
 * @param {string} mode
 * @returns {string}
 */
export function modeLabel(mode) {
  return MODE_LABELS[mode] || mode;
}

/**
 * محدود کردن عدد به حداقل ۱ (جلوگیری از slice(-0))
 * @param {any} val
 * @returns {number}
 */
export function clampMin1(val) {
  return Math.max(1, parseInt(val) || 1);
}

/**
 * کپی متن در کلیپ‌بورد
 * @param {string} text
 * @returns {Promise<void>}
 */
export async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // fallback برای مرورگرهای قدیمی
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  }
}

/**
 * تبدیل تاریخ به فرمت فارسی
 * @returns {string}
 */
export function nowFa() {
  return new Date().toLocaleDateString('fa-IR') + ' ' +
         new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' });
}
