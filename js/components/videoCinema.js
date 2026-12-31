// RELA — Motion-Graphics Smartboard Studio + Official Textbook DVD Videos
// Strictly exclusive subtitles (Off | Kurdish Sorani | Arabic) + Synchronized Motion Timeline + Interactive Video Quizzes!

import { icon } from './logo.js';
import { t, pick } from '../i18n.js';
import { SMARTBOARD_LESSONS, OFFICIAL_DVD_VIDEOS } from '../data/smartboard.js';
import { mountSmartboardPlayer } from './smartboardPlayer.js';
import { barzanSpeech } from '../speech.js';
import { ambientMusic } from '../ambientMusic.js';

export function renderSmartboardStudio(root, state, actions) {
  const lang = state.lang;
  const activeSbId = state.activeSmartboardId || 'listening-intro';
  const activeDvdId = state.activeDvdId || 'dvd-1';
  const subMode = state.subtitleMode || 'ku'; // strictly 'off' | 'ku' | 'ar'
  const activeDvd = OFFICIAL_DVD_VIDEOS.find(v => v.id === activeDvdId) || OFFICIAL_DVD_VIDEOS[0];

  const dvdSelections = {};

  root.innerHTML = `
    <div style="display:flex;flex-direction:column;gap:24px;">
      <!-- Smartboard Lecture Selector -->
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
          <div>
            <h2 style="margin:0;font-size:1.28rem;font-weight:800;">
              ${icon('sparkles', 19)} ${lang === 'ku' ? 'وانە شەرحکراوەکانی سمارت بۆرد بە دەنگی مامۆستا بارزان' : lang === 'ar' ? 'دروس السبورة الذكية المتحركة بصوت الأستاذ بارزان' : 'Motion-Graphics Smartboard Lectures (Barzan OmniVoice)'}
            </h2>
            <p style="margin:4px 0 0;font-size:0.9rem;color:var(--text-secondary);">
              ${lang === 'ku' ? 'هەموو وانەکان بە ئینگلیزی و بە دەنگی ڕەسەنی بارزان شەرح دەکرێن لەگەڵ سەبتایتڵی جوڵاوی ڕستە بە ڕستە لە تەنیشتی (بێ سەبتایتڵ، تەنها کوردی سۆرانی، یان تەنها عەرەبی).' : lang === 'ar' ? 'شرح متحرك بالإنجليزية بصوت بارزان مع ترجمة متزامنة جملة بجملة بجانب الشاشة (بدون ترجمة، أو كردي فقط، أو عربي فقط).' : 'Every slide plays in Barzan’s real voice with sentence-by-sentence Motion Subtitles side-by-side in one window.'}
            </p>
          </div>
          <button class="btn btn-sm btn-primary" id="testBarzanStudioBtn">${icon('volume', 15)} ${lang === 'ku' ? 'تاقیکردنەوەی دەنگی بارزان' : lang === 'ar' ? 'اختبار صوت بارزان' : 'Preview Barzan Voice'}</button>
        </div>

        <div class="tab-bar" style="margin-bottom:0;border-bottom:none;padding-bottom:0;">
          ${Object.values(SMARTBOARD_LESSONS).map(sb => `
            <button class="tab-btn ${sb.id === activeSbId ? 'active' : ''}" data-sb-id="${sb.id}">
              ${icon('video', 15)} ${pick(sb.title, lang)}
            </button>
          `).join('')}
        </div>
      </div>

      <!-- Active Smartboard Player -->
      <div id="studioSmartboardMount"></div>

      <!-- Official Book DVD Videos + Full Timed Subtitles + Interactive Video Tests -->
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:14px;">
          <div>
            <span class="pill pill-green">${icon('video', 13)} ${lang === 'ku' ? 'ڤیدیۆ ڕەسەنەکانی کتێب + سەبتایتڵ + تاقیکردنەوە' : lang === 'ar' ? 'فيديوهات الكتاب + ترجمة + اختبار فهم' : 'Official Textbook Videos + Subtitles + Quiz'}</span>
            <h3 style="margin:6px 0 0;font-size:1.22rem;font-weight:800;">${pick(activeDvd.title, lang)}</h3>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${OFFICIAL_DVD_VIDEOS.map(v => `
              <button class="btn btn-sm ${v.id === activeDvd.id ? 'btn-primary' : 'btn-outline'}" data-dvd-id="${v.id}">${v.id.toUpperCase()}</button>
            `).join('')}
          </div>
        </div>

        <!-- Exclusive Subtitle Selector for DVD Video -->
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:14px;padding:12px 15px;background:var(--bg);border-radius:14px;border:1.5px solid var(--border);">
          <strong style="font-size:0.9rem;">
            ${lang === 'ku' ? 'بژاردەی سەبتایتڵی ڤیدیۆکە (بێ سەبتایتڵ / تەنها کوردی سۆرانی / تەنها عەرەبی):' : lang === 'ar' ? 'خيار ترجمة الفيديو (بدون ترجمة / كردي فقط / عربي فقط):' : 'Video Subtitle Mode (Strictly One Language or Off):'}
          </strong>
          <div class="subtitle-toggle-group" style="background:var(--uk-navy-dark);">
            <button class="sub-toggle-btn ${subMode === 'off' ? 'active' : ''}" data-dvd-sub="off">${t('subOff', lang)}</button>
            <button class="sub-toggle-btn ${subMode === 'ku' ? 'active' : ''}" data-dvd-sub="ku">کوردی سۆرانی</button>
            <button class="sub-toggle-btn ${subMode === 'ar' ? 'active' : ''}" data-dvd-sub="ar">العربية</button>
          </div>
        </div>

        <!-- Video + Side Synchronized Subtitle Stream in One Window -->
        <div class="sb-split-window ${subMode !== 'off' ? 'has-motion-pane' : ''}" style="border-radius:18px;overflow:hidden;border:2px solid var(--border-strong);background:#091524;">
          <div class="video-cinema-wrap" style="border-radius:0;box-shadow:none;">
            <video id="officialDvdVideo" controls playsinline preload="metadata" src="${activeDvd.file}"></video>
            ${subMode !== 'off' ? `
              <div class="video-sub-overlay" id="dvdSubOverlay">
                <span class="video-sub-pill" id="dvdSubText">
                  ${subMode === 'ku' ? activeDvd.cues[0].ku : activeDvd.cues[0].ar}
                </span>
              </div>
            ` : ''}
          </div>

          ${subMode !== 'off' ? `
            <aside class="sb-motion-pane" style="max-height:430px;">
              <div class="sb-motion-header">
                <span>${subMode === 'ku' ? '🎬 ژێرنووسی جوڵاوی ڤیدیۆ (کلیک بکە بۆ بازدان)' : '🎬 ترجمة الفيديو المتزامنة (انقر للانتقال)'}</span>
                <span class="sb-motion-badge" id="dvdCueCounter">1 / ${activeDvd.cues.length}</span>
              </div>
              <div class="sb-motion-list" id="dvdCueList">
                ${activeDvd.cues.map((c, idx) => `
                  <div class="sb-motion-line ${idx === 0 ? 'active-cue' : ''}" data-dvd-jump="${c.start}" data-dvd-cue="${idx}">
                    <div class="sb-motion-en ltr-text" style="font-size:0.84rem;opacity:0.82;">⏱ ${Math.floor(c.start / 60)}:${String(c.start % 60).padStart(2, '0')} — ${c.en}</div>
                    <div class="sb-motion-tr rtl-text">${subMode === 'ku' ? c.ku : c.ar}</div>
                  </div>
                `).join('')}
              </div>
            </aside>
          ` : ''}
        </div>

        <!-- Interactive 5-Question Video Comprehension Test -->
        ${activeDvd.quiz && activeDvd.quiz.length ? `
          <div style="margin-top:22px;padding-top:18px;border-top:2px solid var(--border);">
            <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
              <h4 style="margin:0;font-size:1.12rem;font-weight:800;color:var(--uk-navy);">
                📝 ${t('videoQuizTitle', lang)} — ${activeDvd.id.toUpperCase()} (${activeDvd.quiz.length} ${lang === 'ku' ? 'پرسیار' : lang === 'ar' ? 'أسئلة' : 'Questions'})
              </h4>
              <span class="pill pill-gold">+25 XP</span>
            </div>

            <div style="display:flex;flex-direction:column;gap:12px;">
              ${activeDvd.quiz.map((item, qIdx) => `
                <div class="exercise-card" style="margin-bottom:0;">
                  <div style="font-weight:800;margin-bottom:10px;font-size:1rem;">${pick(item.q, lang)}</div>
                  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px;">
                    ${item.options.map((opt, oIdx) => `
                      <button class="choice-btn ltr-text" data-dvd-q="${qIdx}" data-dvd-opt="${oIdx}">
                        <strong>${String.fromCharCode(65 + oIdx)}.</strong> ${opt}
                      </button>
                    `).join('')}
                  </div>
                </div>
              `).join('')}
            </div>

            <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-top:14px;">
              <button class="btn btn-primary" id="checkDvdQuizBtn">${icon('check', 16)} ${t('checkAnswers', lang)}</button>
              <button class="btn btn-ghost btn-sm" id="resetDvdQuizBtn">${icon('repeat', 15)} ${t('resetExercise', lang)}</button>
              <span id="dvdQuizResult" style="font-weight:800;font-size:1rem;"></span>
            </div>
          </div>
        ` : ''}
      </div>
    </div>
  `;

  // Mount Smartboard Player
  const sbMount = root.querySelector('#studioSmartboardMount');
  mountSmartboardPlayer(sbMount, SMARTBOARD_LESSONS[activeSbId], {
    lang,
    subtitleMode: subMode,
    onSubtitleChange: m => actions.setSubtitleMode(m),
  });

  // Bind Smartboard tabs
  root.querySelectorAll('[data-sb-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      barzanSpeech.stop();
      actions.setActiveSmartboard(btn.dataset.sbId);
    });
  });

  // Bind DVD selector
  root.querySelectorAll('[data-dvd-id]').forEach(btn => {
    btn.addEventListener('click', () => actions.setActiveDvd(btn.dataset.dvdId));
  });

  // Bind DVD subtitle toggles
  root.querySelectorAll('[data-dvd-sub]').forEach(btn => {
    btn.addEventListener('click', () => actions.setSubtitleMode(btn.dataset.dvdSub));
  });

  // Live synced subtitles for DVD video (both overlay & side motion list)
  const vid = root.querySelector('#officialDvdVideo');
  const subTextEl = root.querySelector('#dvdSubText');
  const cueCounter = root.querySelector('#dvdCueCounter');
  if (vid) {
    vid.addEventListener('play', () => {
      barzanSpeech.stop();
      ambientMusic.stop();
    });
    if (subMode !== 'off') {
      vid.addEventListener('timeupdate', () => {
        const tSec = vid.currentTime;
        let idx = activeDvd.cues.findIndex(c => tSec >= c.start && tSec < c.end);
        if (idx < 0) idx = activeDvd.cues.length - 1;
        const cue = activeDvd.cues[idx];
        if (cue && subTextEl) {
          subTextEl.textContent = subMode === 'ku' ? cue.ku : cue.ar;
        }
        if (cueCounter) cueCounter.textContent = `${idx + 1} / ${activeDvd.cues.length}`;
        root.querySelectorAll('[data-dvd-cue]').forEach((el, i) => {
          el.classList.toggle('active-cue', i === idx);
          el.classList.toggle('past-cue', i < idx);
        });
      });
    }
  }

  // Click any subtitle line to jump video to that exact second
  root.querySelectorAll('[data-dvd-jump]').forEach(el => {
    el.addEventListener('click', () => {
      if (vid) {
        vid.currentTime = parseFloat(el.dataset.dvdJump);
        vid.play().catch(() => {});
      }
    });
  });

  // Bind Video Comprehension Quiz
  root.querySelectorAll('[data-dvd-q]').forEach(btn => {
    btn.addEventListener('click', () => {
      const qIdx = parseInt(btn.dataset.dvdQ, 10);
      dvdSelections[qIdx] = parseInt(btn.dataset.dvdOpt, 10);
      root.querySelectorAll(`[data-dvd-q="${qIdx}"]`).forEach(b => b.classList.remove('selected', 'correct', 'wrong'));
      btn.classList.add('selected');
    });
  });

  const checkQuizBtn = root.querySelector('#checkDvdQuizBtn');
  if (checkQuizBtn && activeDvd.quiz) {
    checkQuizBtn.addEventListener('click', () => {
      let score = 0;
      activeDvd.quiz.forEach((item, qIdx) => {
        const chosen = dvdSelections[qIdx];
        root.querySelectorAll(`[data-dvd-q="${qIdx}"]`).forEach((b, oIdx) => {
          b.classList.remove('correct', 'wrong');
          if (oIdx === item.answer) b.classList.add('correct');
          else if (oIdx === chosen) b.classList.add('wrong');
        });
        if (chosen === item.answer) score++;
      });
      const pct = Math.round((score / activeDvd.quiz.length) * 100);
      const resEl = root.querySelector('#dvdQuizResult');
      resEl.style.color = pct >= 60 ? 'var(--success)' : 'var(--danger)';
      resEl.textContent = lang === 'ku'
        ? `ئەنجام: ${score} / ${activeDvd.quiz.length} (${pct}%)`
        : lang === 'ar'
        ? `النتيجة: ${score} / ${activeDvd.quiz.length} (${pct}%)`
        : `Score: ${score} / ${activeDvd.quiz.length} (${pct}%)`;
      actions.addXp(score * 5);
    });
  }

  const resetQuizBtn = root.querySelector('#resetDvdQuizBtn');
  if (resetQuizBtn) {
    resetQuizBtn.addEventListener('click', () => renderSmartboardStudio(root, state, actions));
  }

  // Test Barzan Studio Voice
  const testBtn = root.querySelector('#testBarzanStudioBtn');
  if (testBtn) {
    testBtn.addEventListener('click', () => {
      barzanSpeech.speak('Dear students of Salahaddin University, welcome to RELA. Today we are going to master Theme One, Education, together.');
    });
  }
}
