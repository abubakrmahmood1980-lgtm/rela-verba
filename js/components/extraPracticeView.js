// RELA / Verba — Extra Practice Pre-Exam Consolidation Packs

import { icon } from './logo.js';
import { t, pick } from '../i18n.js';
import { EXTRA_PRACTICE } from '../data/extraPractice.js';

export function renderExtraPractice(root, state, actions) {
  const lang = state.lang;
  let activePackId = state.activeExtraId || EXTRA_PRACTICE[0].id;
  const pack = EXTRA_PRACTICE.find(p => p.id === activePackId) || EXTRA_PRACTICE[0];
  const answers = {};

  root.innerHTML = `
    <div style="display:flex;flex-direction:column;gap:20px;">
      <div class="tab-bar">
        ${EXTRA_PRACTICE.map(p => `
          <button class="tab-btn ${p.id === pack.id ? 'active' : ''}" data-ep-id="${p.id}">
            ${icon('dumbbell', 15)} ${p.unit}
          </button>
        `).join('')}
      </div>

      <div class="card" style="border-top:5px solid var(--uk-red);">
        <span class="pill pill-red">${pack.unit}</span>
        <h2 style="margin:8px 0 6px;font-size:1.3rem;font-weight:800;">${pick(pack.title, lang)}</h2>
        <p style="margin:0 0 18px;color:var(--text-secondary);font-size:0.9rem;">
          ${lang === 'ku' ? 'ڕاهێنانی زیادە بۆ جێگیرکردنی زانیارییەکان پێش چوونە تاقیکردنەوەی گشتگیر.' : lang === 'ar' ? 'تمارين إضافية لترسيخ المعلومات قبل خوض الاختبار الشامل.' : 'Consolidate your knowledge before taking a 100-point Multi-Version Assessment.'}
        </p>

        <div style="display:flex;flex-direction:column;gap:14px;">
          ${pack.questions.map((item, idx) => `
            <div class="exercise-card" style="margin-bottom:0;">
              <div class="ltr-text" style="font-weight:700;margin-bottom:10px;">${idx + 1}. ${item.q}</div>
              <div style="display:flex;flex-direction:column;gap:7px;">
                ${item.options.map((opt, oIdx) => `
                  <button class="choice-btn ltr-text" data-epq="${idx}" data-epo="${oIdx}">${String.fromCharCode(65 + oIdx)}. ${opt}</button>
                `).join('')}
              </div>
              <div id="epExp-${idx}" class="ltr-text" style="display:none;margin-top:9px;padding:9px 12px;border-radius:9px;background:var(--info-soft);font-size:0.84rem;"></div>
            </div>
          `).join('')}
        </div>

        <div style="margin-top:18px;display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
          <button class="btn btn-primary" id="gradeExtraBtn">${icon('check', 16)} ${t('checkAnswers', lang)}</button>
          <button class="btn btn-crimson" id="goToExamFromExtra">${icon('award', 16)} ${t('navAssessments', lang)} →</button>
          <span id="extraScoreOut" style="font-weight:800;font-size:1rem;"></span>
        </div>
      </div>
    </div>
  `;

  root.querySelectorAll('[data-ep-id]').forEach(btn => {
    btn.addEventListener('click', () => actions.setActiveExtra(btn.dataset.epId));
  });

  root.querySelectorAll('[data-epq]').forEach(btn => {
    btn.addEventListener('click', () => {
      const qIdx = parseInt(btn.dataset.epq, 10);
      answers[qIdx] = parseInt(btn.dataset.epo, 10);
      root.querySelectorAll(`[data-epq="${qIdx}"]`).forEach(b => b.classList.remove('selected', 'correct', 'wrong'));
      btn.classList.add('selected');
    });
  });

  root.querySelector('#gradeExtraBtn').addEventListener('click', () => {
    let score = 0;
    pack.questions.forEach((item, idx) => {
      const chosen = answers[idx];
      root.querySelectorAll(`[data-epq="${idx}"]`).forEach((b, i) => {
        b.classList.remove('correct', 'wrong');
        if (i === item.answer) b.classList.add('correct');
        else if (i === chosen) b.classList.add('wrong');
      });
      if (chosen === item.answer) score++;
      const exp = root.querySelector(`#epExp-${idx}`);
      exp.style.display = 'block';
      exp.textContent = '💡 ' + item.explain;
    });
    const pct = Math.round((score / pack.questions.length) * 100);
    const out = root.querySelector('#extraScoreOut');
    out.style.color = pct >= 60 ? 'var(--success)' : 'var(--danger)';
    out.textContent = `Score: ${score} / ${pack.questions.length} (${pct}%)`;
    actions.addXp(score * 10);
  });

  root.querySelector('#goToExamFromExtra').addEventListener('click', () => actions.navigate('assessments'));
}
