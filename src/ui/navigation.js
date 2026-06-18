/**
 * ═══════════════════════════════════════════════════════════════
 *  UI — NAVIGATION
 *  سیستم صفحات، drawer، toast
 * ═══════════════════════════════════════════════════════════════
 */

import { ABJAD_ORDER, TANAQOZ_TABLE, HAMAVAI_TABLE } from '../data/tables.js';
import { loadHistory, saveHistory, deleteHistoryItem as _deleteItem } from '../utils/storage.js';
import { copyToClipboard } from '../utils/helpers.js';

const PAGE_LABELS = {
  'page-main':    'صفحه اصلی',
  'page-result':  'نتیجه',
  'page-history': 'تاریخچه',
  'page-help':    'راهنما',
  'page-tables':  'جداول آوایی',
};

/** رفتن به صفحه مشخص */
export function gotoPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  document.getElementById('nav-indicator').textContent = PAGE_LABELS[id] || '';
  document.querySelectorAll('[data-drawer-item]').forEach(d =>
    d.classList.toggle('active-page', d.dataset.goto === id)
  );
  closeDrawer();
  window.scrollTo(0, 0);
  if (id === 'page-history') renderHistoryPage();
  if (id === 'page-tables')  renderTablesPage();
}

/** باز کردن drawer */
export function openDrawer() {
  document.getElementById('drawer').classList.add('open');
  document.getElementById('drawer-overlay').classList.add('open');
}

/** بستن drawer */
export function closeDrawer() {
  document.getElementById('drawer').classList.remove('open');
  document.getElementById('drawer-overlay').classList.remove('open');
}

/** نمایش toast موقت */
export function showToast(msg, duration = 2000) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), duration);
}

/** رندر صفحه تاریخچه */
export function renderHistoryPage() {
  const history   = loadHistory();
  const container = document.getElementById('history-list');

  if (history.length === 0) {
    container.innerHTML = `<div class="history-empty">
      <div class="he-icon">◷</div>
      هنوز نتیجه‌ای ذخیره نشده است.
    </div>`;
    return;
  }

  container.innerHTML = history.map(entry => `
    <div class="history-item" id="hi-${entry.id}">
      <div class="history-item-header">
        <div>
          <div style="font-size:.75rem;color:var(--mist);margin-bottom:.3rem">
            ورودی: <span style="color:var(--parchment2);font-family:Amiri,serif">${entry.input}</span>
          </div>
          <div class="hi-result">${entry.result}</div>
        </div>
        <div class="hi-meta">
          ${entry.date}<br>
          <span style="color:var(--copper)">${entry.modeLabel}</span><br>
          ✓${entry.accepted} ↻${entry.changed} ✗${entry.removed}
        </div>
      </div>
      ${entry.note ? `<div class="hi-note">📝 ${entry.note}</div>` : ''}
      <div class="hi-actions">
        <button class="hi-btn" onclick="window._copyText('${entry.result}')">⎘ کپی نتیجه</button>
        <button class="hi-btn danger" onclick="window._deleteHI(${entry.id})">✕ حذف</button>
      </div>
    </div>`).join('');
}

/** حذف یک آیتم تاریخچه (از global window برای onclick inline) */
window._deleteHI = function(id) {
  _deleteItem(id);
  renderHistoryPage();
};

window._copyText = async function(text) {
  await copyToClipboard(text);
  showToast('کپی شد ✓');
};

/** رندر صفحه جداول آوایی */
export function renderTablesPage() {
  const td = document.getElementById('tanaqoz-table-display');
  td.innerHTML = ABJAD_ORDER.map(l => {
    const c = TANAQOZ_TABLE[l] || [];
    return `<div style="display:flex;gap:.5rem;padding:.2rem 0;border-bottom:1px solid #1a1408">
      <span style="color:var(--copper-glow);min-width:24px">${l}</span>
      <span style="color:var(--mist)">${c.length ? c.join(' ، ') : '—'}</span>
    </div>`;
  }).join('');

  const hd = document.getElementById('hamavai-table-display');
  hd.innerHTML = Object.entries(HAMAVAI_TABLE).map(([l, arr]) =>
    `<div style="display:flex;gap:.5rem;padding:.2rem 0;border-bottom:1px solid #1a1408">
      <span style="color:var(--copper-glow);min-width:24px">${l}</span>
      <span style="color:var(--mist)">${arr.join(' ، ')}</span>
    </div>`
  ).join('');
}
