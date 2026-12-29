// RELA / Verba — Standalone Simple Grammar Hub
// Simple language explanations, compact tables, clear comparisons, and graded exercises (Level 1 → 3)

import { icon } from './logo.js';
import { t, pick } from '../i18n.js';
import { GRAMMAR_MODULES } from '../data/grammar.js';
import { barzanSpeech } from '../speech.js';

export function renderGrammarHub(root, state, actions) {
  const lang = state.lang;
  const activeId = state.activeGrammarId || GRAMMAR_MODULES[0].id;
  const mod = GRAMMAR_MODULES.find(m => m.id === activeId) || GRAMMAR_MODULES[0];

  root.innerHTML = `
    <div style="display:flex;flex-direction:column;gap:20px;">
      <div class="tab-bar">
        ${GRAMMAR_MODULES.map(m => `
          <button class="tab-btn ${m.id === mod.id ? 'active' : ''}" data-g-id="${m.id}">
            ${icon('grammar', 15)} ${pick(m.title, lang)}
          </button>
        `).join('')}
      </div>

      <div class="card" style="border-top:5px solid var(--uk-navy);">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
          <div>
            <span class="pill pill-red">Textbook Lesson ${mod.lessonRef}</span>
            <h2 style="margin:6px 0 0;font-size:1.3rem;font-weight:800;">${pick(mod.title, lang)}</h2>
          </div>
          <button class="btn btn-sm btn-crimson" id="speakGrammarRuleBtn">${icon('volume', 15)} Barzan Explain Rule</button>
        </div>

        <div style="padding:15px 18px;border-radius:14px;background:var(--info-soft);margin-bottom:16px;">
          <strong style="display:block;color:var(--uk-navy);margin-bottom:5px;">
            ${lang === 'ku' ? 'یاساکە بە زمانی سادە:' : lang === 'ar' ? 'القاعدة بأسلوب مبسط:' : 'The Rule in Simple Language:'}
          </strong>
          <p style="margin:0;line-height:1.75;">${pick(mod.simpleRule, lang)}</p>
        </div>

        <div style="overflow-x:auto;">
          <table class="grammar-table ltr-text">
            <thead><tr>${mod.headers.map(h => `<th>${h}</th>`).join('')}</tr></thead>
            <tbody>
              ${mod.rows.map(r => `<tr>${r.map((cell, i) => `<td>${i === 0 ? '<strong>' + cell + '</strong>' : cell}</td>`).join('')}</tr>`).join('')}
            </tbody>
          </table>
        </div>

        <div style="margin-top:14px;padding:12px 16px;border-radius:12px;background:var(--uk-red-soft);border-inline-start:4px solid var(--uk-red);font-size:0.9rem;">
          <strong style="color:var(--uk-red);">⚠️ ${lang === 'ku' ? 'هەڵەی باو:' : lang === 'ar' ? 'خطأ شائع انتبه له:' : 'Common Mistake Alert:'}</strong>
          <span style="margin-inline-start:6px;">${pick(mod.commonMistake, lang)}</span>
        </div>
      </div>

      <!-- Graded Interactive Exercises (Level 1 → Level 3) -->
      <div class="card">
        <h3 style="margin:0 0 14px;font-size:1.1rem;font-weight:800;">
          ${icon('check', 18)} ${lang === 'ku' ? 'ڕاهێنانی پلەبەندی (ئاستی ١ ئاسان ← ئاستی ٣ تاقیکردنەوە)' : lang === 'ar' ? 'تمارين متدرجة (المستوى ١ سهل ← المستوى ٣ تحدي الاختبار)' : 'Graded Practice (Level 1 Easy → Level 3 Exam Challenge)'}
        </h3>
        <div style="display:flex;flex-direction:column;gap:14px;">
          ${mod.exercises.map((ex, idx) => `
            <div class="exercise-card" style="margin-bottom:0;">
              <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
                <span class="pill ${ex.level === 1 ? 'pill-green' : ex.level === 2 ? 'pill-gold' : 'pill-red'}">Level ${ex.level}</span>
                <strong class="ltr-text">${ex.q}</strong>
              </div>
              <div class="grid-2 ltr-text" style="gap:8px;">
                ${ex.options.map((opt, oIdx) => `
                  <button class="choice-btn" data-gq="${idx}" data-go="${oIdx}">${String.fromCharCode(65 + oIdx)}. ${opt}</button>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>
        <div style="margin-top:16px;display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
          <button class="btn btn-primary" id="gradeGrammarBtn">${icon('check', 16)} ${t('checkAnswers', lang)}</button>
          <span id="grammarScoreOut" style="font-weight:800;font-size:1rem;"></span>
        </div>
      </div>
    </div>
  `;

  root.querySelectorAll('[data-g-id]').forEach(btn => {
    btn.addEventListener('click', () => actions.setActiveGrammar(btn.dataset.gId));
  });

  root.querySelector('#speakGrammarRuleBtn').addEventListener('click', () => {
    barzanSpeech.speak(mod.title.en + '. ' + mod.simpleRule.en);
  });

  const picks = {};
  root.querySelectorAll('[data-gq]').forEach(btn => {
    btn.addEventListener('click', () => {
      const qIdx = parseInt(btn.dataset.gq, 10);
      picks[qIdx] = parseInt(btn.dataset.go, 10);
      root.querySelectorAll(`[data-gq="${qIdx}"]`).forEach(b => b.classList.remove('selected', 'correct', 'wrong'));
      btn.classList.add('selected');
    });
  });

  root.querySelector('#gradeGrammarBtn').addEventListener('click', () => {
    let score = 0;
    mod.exercises.forEach((ex, idx) => {
      const chosen = picks[idx];
      root.querySelectorAll(`[data-gq="${idx}"]`).forEach((b, i) => {
        b.classList.remove('correct', 'wrong');
        if (i === ex.answer) b.classList.add('correct');
        else if (i === chosen) b.classList.add('wrong');
      });
      if (chosen === ex.answer) score++;
    });
    const out = root.querySelector('#grammarScoreOut');
    out.style.color = score >= 4 ? 'var(--success)' : 'var(--uk-red)';
    out.textContent = `${score} / ${mod.exercises.length} (${Math.round((score / mod.exercises.length) * 100)}%)`;
    actions.addXp(score * 8);
  });
}
