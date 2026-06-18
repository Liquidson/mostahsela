/**
 * ═══════════════════════════════════════════════════════════════
 *  APP.JS — کنترلر اصلی
 *  اتصال همه ماژول‌ها به یکدیگر
 * ═══════════════════════════════════════════════════════════════
 */

import { ABJAD_ORDER }          from './data/tables.js';
import { runAbjadUpDown }       from './algorithms/abjad.js';
import { runCircle }            from './algorithms/circle.js';
import { runDeletion }          from './algorithms/deletion.js';
import { runQueue }             from './algorithms/queue.js';
import { renderResults }        from './ui/renderer.js';
import { gotoPage, openDrawer, closeDrawer, showToast } from './ui/navigation.js';
import { addToHistory, loadHistory, saveHistory }       from './utils/storage.js';
import { clampMin1, modeLabel, copyToClipboard, nowFa } from './utils/helpers.js';

// ── وضعیت فعلی ──────────────────────────────────────────────────
let _lastResult = null;
let _lastInput  = '';
let _lastMode   = '';

// ── خواندن تنظیمات از UI ────────────────────────────────────────
function getConfig() {
  return {
    tanaqoz: { active: document.getElementById('toggle-tanaqoz').checked, num: clampMin1(document.getElementById('num-tanaqoz').value) },
    hamavai: { active: document.getElementById('toggle-hamavai').checked, num: clampMin1(document.getElementById('num-hamavai').value) },
    takrar:  { active: document.getElementById('toggle-takrar').checked,  num: clampMin1(document.getElementById('num-takrar').value)  },
  };
}

function getMode() {
  const a = document.querySelector('.mode-btn.active');
  return a ? a.dataset.mode : 'abjad-up';
}

// ── اعتبارسنجی ورودی ────────────────────────────────────────────
function validate(letters, mode, customCircle) {
  ['input-error','circle-error','tests-error'].forEach(id =>
    document.getElementById(id).classList.remove('visible')
  );
  if (!letters || letters.length === 0) {
    document.getElementById('input-error').classList.add('visible');
    return false;
  }
  const cfg = getConfig();
  if (!cfg.tanaqoz.active && !cfg.hamavai.active && !cfg.takrar.active) {
    document.getElementById('tests-error').classList.add('visible');
    return false;
  }
  if ((mode === 'circle-up' || mode === 'circle-down') && customCircle.length === 0) {
    document.getElementById('circle-error').classList.add('visible');
    return false;
  }
  return true;
}

// ── اجرای مستحصله ───────────────────────────────────────────────
function run() {
  const raw          = document.getElementById('input-string').value.trim();
  const letters      = raw.split(/\s+/).filter(Boolean);
  const mode         = getMode();
  const rawCircle    = document.getElementById('custom-circle').value.trim();
  const customCircle = rawCircle.split(/\s+/).filter(Boolean);
  const config       = getConfig();

  if (!validate(letters, mode, customCircle)) return;

  let result;
  if      (mode === 'abjad-up' || mode === 'abjad-down')   result = runAbjadUpDown(letters, config, mode);
  else if (mode === 'circle-up' || mode === 'circle-down')  result = runCircle(letters, config, mode, customCircle);
  else if (mode === 'deletion')                              result = runDeletion(letters, config);
  else if (mode === 'queue')                                 result = runQueue(letters, config);

  _lastResult = result;
  _lastInput  = raw;
  _lastMode   = mode;

  renderResults(result, raw, mode, modeLabel(mode));
  gotoPage('page-result');
}

// ── ذخیره نتیجه ─────────────────────────────────────────────────
function saveResult() {
  if (!_lastResult) return;
  const note = document.getElementById('result-note').value.trim();
  addToHistory({
    date:      nowFa(),
    input:     _lastInput,
    mode:      _lastMode,
    modeLabel: modeLabel(_lastMode),
    result:    _lastResult.mostahsalat.join(' '),
    accepted:  document.getElementById('sum-accepted').textContent,
    changed:   document.getElementById('sum-changed').textContent,
    removed:   document.getElementById('sum-removed').textContent,
    note,
  });
  showToast('نتیجه ذخیره شد ✓');
  const btn = document.getElementById('btn-save-result');
  btn.classList.add('success');
  setTimeout(() => btn.classList.remove('success'), 2000);
}

// ── کپی نتیجه ───────────────────────────────────────────────────
async function copyResult() {
  const txt = document.getElementById('final-row').textContent;
  await copyToClipboard(txt);
  showToast('کپی شد ✓');
}

async function copyFull() {
  const result = document.getElementById('final-row').textContent;
  const meta   = document.getElementById('result-meta-info').textContent;
  const note   = document.getElementById('result-note').value.trim();
  let text = `مستحصله\n${meta}\nنتیجه: ${result}`;
  if (note) text += `\nیادداشت: ${note}`;
  await copyToClipboard(text);
  showToast('کپی کامل شد ✓');
}

// ── اتصال رویدادها ───────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {

  // دکمه اجرا
  document.getElementById('run-btn').addEventListener('click', run);

  // دکمه‌های عملیاتی
  document.getElementById('btn-copy-result').addEventListener('click', copyResult);
  document.getElementById('btn-copy-full').addEventListener('click', copyFull);
  document.getElementById('btn-save-result').addEventListener('click', saveResult);

  // پاک‌کردن تاریخچه
  document.getElementById('btn-clear-history').addEventListener('click', () => {
    if (confirm('همه تاریخچه پاک شود؟')) { saveHistory([]); window.location.reload(); }
  });

  // انتخاب حالت
  document.querySelectorAll('.mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const m = btn.dataset.mode;
      document.getElementById('custom-circle-section')
        .classList.toggle('visible', m === 'circle-up' || m === 'circle-down');
    });
  });

  // toggle‌های آزمون
  ['toggle-tanaqoz','toggle-hamavai','toggle-takrar'].forEach(id => {
    const toggle   = document.getElementById(id);
    const blockId  = 'block-' + id.replace('toggle-', '');
    const numId    = 'num-'   + id.replace('toggle-', '');
    function updateState() {
      const block = document.getElementById(blockId);
      const num   = document.getElementById(numId);
      if (!toggle.checked) { block.classList.add('disabled'); num.setAttribute('disabled','disabled'); }
      else                  { block.classList.remove('disabled'); num.removeAttribute('disabled'); }
    }
    toggle.addEventListener('change', updateState);
    updateState();
  });

  // ناوبری صفحات (data-goto)
  document.querySelectorAll('[data-goto]').forEach(btn => {
    btn.addEventListener('click', () => gotoPage(btn.dataset.goto));
  });

  // drawer
  document.getElementById('hamburger-btn').addEventListener('click', openDrawer);
  document.getElementById('drawer-close').addEventListener('click', closeDrawer);
  document.getElementById('drawer-overlay').addEventListener('click', closeDrawer);

  // scroll to top
  window.addEventListener('scroll', () => {
    document.getElementById('scroll-top').classList.toggle('visible', window.scrollY > 400);
  });
  document.getElementById('scroll-top').addEventListener('click', () =>
    window.scrollTo({ top: 0, behavior: 'smooth' })
  );

  // canvas ambient
  initCanvas();
});

// ── Canvas حروف ابجدی پس‌زمینه ──────────────────────────────────
function initCanvas() {
  const canvas = document.getElementById('sigil-canvas');
  const ctx    = canvas.getContext('2d');
  let w, h, items = [];

  function resize() {
    w = canvas.width  = window.innerWidth;
    h = canvas.height = window.innerHeight;
    items = ABJAD_ORDER.concat(['☽','✦','◈','⬡']).map(ch => ({
      ch,
      x: Math.random() * w, y: Math.random() * h,
      size: 14 + Math.random() * 22,
      speedX: (Math.random() - .5) * .2,
      speedY: (Math.random() - .5) * .15,
      opacity: .2 + Math.random() * .5,
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    items.forEach(l => {
      ctx.save();
      ctx.globalAlpha = l.opacity * .6;
      ctx.fillStyle   = '#b8813d';
      ctx.font        = `${l.size}px 'Amiri', serif`;
      ctx.fillText(l.ch, l.x, l.y);
      ctx.restore();
      l.x += l.speedX; l.y += l.speedY;
      if (l.x < -30) l.x = w + 10;
      if (l.x > w + 30) l.x = -10;
      if (l.y < -30) l.y = h + 10;
      if (l.y > h + 30) l.y = -10;
    });
    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  resize();
  draw();
}
