/**
 * ═══════════════════════════════════════════════════════════════
 *  UI — RENDERER
 *  رندر نتایج و گزارش مرحله‌به‌مرحله
 * ═══════════════════════════════════════════════════════════════
 */

/**
 * رندر بدنه جزئیات هر مرحله (داخل collapse)
 * @param {object} step
 * @returns {string} HTML
 */
export function renderStepBody(step) {
  if (step.type === 'first') {
    return `<div class="step-detail-row">
      <span class="step-detail-label">وضعیت:</span>
      <span class="step-detail-value">اولین حرف رشته — بدون آزمون پذیرفته می‌شود</span>
    </div>`;
  }

  let html = '';

  if (step.snapshotBefore) {
    html += `<div class="step-detail-row">
      <span class="step-detail-label">مستحصلات قبل:</span>
      <span class="step-detail-value">${step.snapshotBefore.join(' ') || '—'}</span>
    </div>`;
  }

  if (step.type === 'out-of-circle') {
    return html + `<div class="step-detail-row">
      <span class="step-detail-label">نتیجه:</span>
      <span class="step-detail-value fail">این حرف در دایره دلخواه وجود ندارد</span>
    </div>`;
  }

  if (step.tests) {
    const t = step.tests;
    if (!t.tanaqoz.skipped) {
      html += `<div class="step-detail-row">
        <span class="step-detail-label">تناقض آوایی:</span>
        <span class="step-detail-value ${t.tanaqoz.pass ? 'pass' : 'fail'}">
          ${t.tanaqoz.pass ? '✓ قبول' : '✗ مردود'} — ${t.tanaqoz.reason}
        </span>
      </div>
      <div class="step-detail-row">
        <span class="step-detail-label">حروف بررسی‌شده:</span>
        <span class="step-detail-value">${t.tanaqoz.checked.join(' ') || '—'}</span>
      </div>`;
    }
    if (!t.hamavai.skipped) {
      html += `<div class="step-detail-row">
        <span class="step-detail-label">هم‌آوایی:</span>
        <span class="step-detail-value ${t.hamavai.pass ? 'pass' : 'fail'}">
          ${t.hamavai.pass ? '✓ قبول' : '✗ مردود'} — ${t.hamavai.reason}
        </span>
      </div>`;
    }
    if (!t.takrar.skipped) {
      html += `<div class="step-detail-row">
        <span class="step-detail-label">تکرار:</span>
        <span class="step-detail-value ${t.takrar.pass ? 'pass' : 'fail'}">
          ${t.takrar.pass ? '✓ قبول' : '✗ مردود'} — ${t.takrar.reason}
        </span>
      </div>`;
    }
  }

  if (step.path && step.path.length > 1) {
    const pathHTML = step.path.map((c, i) => {
      const isFinal = i === step.path.length - 1 && step.final;
      return `<span class="up-char ${isFinal ? 'final-char' : ''}">${c}</span>` +
             (i < step.path.length - 1 ? '<span class="up-arrow">←</span>' : '');
    }).join('');
    html += `<div class="step-detail-row" style="align-items:center">
      <span class="step-detail-label">مسیر:</span>
      <div class="upgrade-path">${pathHTML}</div>
    </div>`;
  }

  if (step.source) {
    html += `<div class="step-detail-row">
      <span class="step-detail-label">منبع:</span>
      <span class="step-detail-value">${step.source === 'queue' ? 'صف انتظار' : 'سطر اصلی'}</span>
    </div>`;
  }

  return html;
}

/**
 * رندر کامل صفحه نتیجه
 * @param {object} result      خروجی الگوریتم
 * @param {string} inputStr    رشته ورودی اصلی
 * @param {string} mode        حالت انتخابی
 * @param {string} modeLbl     برچسب فارسی حالت
 */
export function renderResults(result, inputStr, mode, modeLbl) {
  const { mostahsalat, steps, remainingQueue } = result;

  // اطلاعات خلاصه
  document.getElementById('final-row').textContent = mostahsalat.join(' ');
  document.getElementById('result-meta-info').textContent =
    `ورودی: ${inputStr}  |  الگو: ${modeLbl}  |  ${new Date().toLocaleDateString('fa-IR')}`;
  document.getElementById('result-note').value = '';

  const accepted = steps.filter(s => s.outcome === 'accepted' && s.type !== 'first' && s.type !== 'queue-accept').length;
  const changed  = steps.filter(s => s.outcome === 'changed').length;
  const removed  = steps.filter(s => s.outcome === 'failed'  || s.outcome === 'deleted').length;

  document.getElementById('sum-accepted').textContent = accepted;
  document.getElementById('sum-changed').textContent  = changed;
  document.getElementById('sum-removed').textContent  = removed + (remainingQueue ? remainingQueue.length : 0);

  // گزارش مرحله‌به‌مرحله
  const log = document.getElementById('step-log');
  log.innerHTML = '';

  steps.forEach((step, idx) => {
    const entry = document.createElement('div');
    entry.className = 'step-entry';

    let badgeClass = 'accepted', badgeText = 'پذیرفته شد';
    if (step.type === 'first')             { badgeText = 'اول رشته'; }
    else if (step.outcome === 'changed')   { badgeClass = 'changed'; badgeText = 'تغییر یافت'; }
    else if (step.outcome === 'deleted')   { badgeClass = 'deleted'; badgeText = 'حذف شد'; }
    else if (step.outcome === 'failed')    { badgeClass = 'deleted'; badgeText = 'ناممتحن'; }
    else if (step.outcome === 'queued')    { badgeClass = 'queued';  badgeText = 'وارد صف شد'; }
    else if (step.type === 'queue-accept') { badgeText = 'از صف پذیرفته شد'; }
    else if (step.type === 'out-of-circle'){ badgeClass = 'deleted'; badgeText = 'خارج از دایره'; }

    const finalChar  = step.final || '—';
    const finalClass = step.outcome === 'accepted' ? 'unchanged'
                     : step.outcome === 'changed'  ? 'accepted' : 'rejected';

    const arrowHTML = (step.original !== finalChar && finalChar !== '—')
      ? '<span class="step-arrow">←</span>' : '';

    entry.innerHTML = `
      <div class="step-header" onclick="this.parentElement.classList.toggle('open')">
        <div class="step-num">${idx + 1}</div>
        <span class="step-char-orig">${step.original}</span>
        ${arrowHTML}
        <span class="step-char-final ${finalClass}">${finalChar}</span>
        <span class="step-badge ${badgeClass}">${badgeText}</span>
        <span class="step-chevron">›</span>
      </div>
      <div class="step-body">${renderStepBody(step)}</div>`;

    log.appendChild(entry);
  });

  // حروف باقی‌مانده در صف
  if (remainingQueue && remainingQueue.length > 0) {
    const qDiv = document.createElement('div');
    qDiv.style.cssText = 'margin-top:.8rem;padding:.8rem;background:#0d0a05;border:1px solid #2e2415;border-radius:3px';
    qDiv.innerHTML = `<div style="font-size:.8rem;color:var(--mist);margin-bottom:.4rem">حروف باقی‌مانده در صف:</div>
      <div style="font-family:Amiri,serif;font-size:1.2rem;color:#7a9aad;letter-spacing:.2em">${remainingQueue.join(' ')}</div>`;
    log.appendChild(qDiv);
  }
}
