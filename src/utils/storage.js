/**
 * ═══════════════════════════════════════════════════════════════
 *  UTILS — مدیریت localStorage
 *  ذخیره، بازیابی و مدیریت تاریخچه نتایج
 * ═══════════════════════════════════════════════════════════════
 */

const STORAGE_KEY = 'mostahsela_history';
const MAX_HISTORY = 100;

/**
 * بارگذاری تاریخچه از localStorage
 * @returns {object[]}
 */
export function loadHistory() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

/**
 * ذخیره آرایه تاریخچه در localStorage
 * @param {object[]} arr
 */
export function saveHistory(arr) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
}

/**
 * اضافه‌کردن یک نتیجه جدید به تاریخچه
 * @param {object} entry
 */
export function addToHistory(entry) {
  const history = loadHistory();
  history.unshift({ id: Date.now(), ...entry });
  if (history.length > MAX_HISTORY) history.pop();
  saveHistory(history);
}

/**
 * حذف یک آیتم از تاریخچه با id
 * @param {number} id
 */
export function deleteHistoryItem(id) {
  saveHistory(loadHistory().filter(e => e.id !== id));
}

/**
 * پاک‌کردن کل تاریخچه
 */
export function clearHistory() {
  saveHistory([]);
}
