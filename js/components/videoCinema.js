// RELA — Motion-Graphics Smartboard Studio + Official Textbook DVD1 & DVD2 Videos
// Native HTML5 WebVTT Subtitles (works inline + Fullscreen on iOS, Android, Windows)
// Strictly mutually exclusive: Off | Kurdish Sorani | Arabic — instant live switching without restarting playback!

import { icon } from './logo.js';
import { t, pick } from '../i18n.js';
import { SMARTBOARD_LESSONS, OFFICIAL_DVD_VIDEOS } from '../data/smartboard.js';
import { mountSmartboardPlayer } from './smartboardPlayer.js';
import { barzanSpeech } from '../speech.js';
import { ambientMusic } from '../ambientMusic.js';

function formatTimeSec(sec) {
  const s = Math.max(0, Math.floor(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export function renderSmartboardStudio(root, state, actions) {
  const lang = state.lang;
  const activeSbId = state.activeSmartboardId || 'listening-intro';
  const activeDvdId = state.activeDvdId || 'dvd-1';
  let subMode = state.subtitleMode || 'ku'; // strictly 'off' | 'ku' | 'ar'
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

      <!-- Official Textbook DVD 1 & DVD 2 Videos + Native WebVTT Kurdish/Arabic Subtitles + Interactive Tests -->
      <div class="card" id="officialDvdSection">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:14px;">
          <div>
            <span class="pill pill-green">${icon('video', 13)} ${lang === 'ku' ? 'ڤیدیۆ ڕەسەنەکانی کتێب (DVD1 & DVD2) + سەبتایتڵی کوردی و عەرەبی' : lang === 'ar' ? 'فيديوهات الكتاب الرسمية (DVD1 و DVD2) + ترجمة كردية وعربية' : 'Official Textbook Videos (DVD1 & DVD2) + Kurdish & Arabic Subtitles'}</span>
            <h3 style="margin:6px 0 0;font-size:1.22rem;font-weight:800;">${pick(activeDvd.title, lang)}</h3>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${OFFICIAL_DVD_VIDEOS.map(v => `
              <button class="btn btn-sm ${v.id === activeDvd.id ? 'btn-primary' : 'btn-outline'}" data-dvd-id="${v.id}">
                🎬 ${v.label || v.id.toUpperCase()}
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Strictly Mutually Exclusive Subtitle Selector (Off | Kurdish Sorani | Arabic) -->
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:14px;padding:12px 15px;background:var(--bg);border-radius:14px;border:1.5px solid var(--border);">
          <strong style="font-size:0.92rem;">
            ${lang === 'ku' ? 'بژاردەی سەبتایتڵی ڤیدیۆکە (بێ سەبتایتڵ / تەنها کوردی سۆرانی / تەنها عەرەبی):' : lang === 'ar' ? 'خيار ترجمة الفيديو (بدون ترجمة / كردي سوراني فقط / عربي فقط):' : 'Video Subtitle Mode (Off / Kurdish Sorani Only / Arabic Only):'}
          </strong>
          <div class="subtitle-toggle-group" style="background:var(--uk-navy-dark);">
            <button class="sub-toggle-btn ${subMode === 'off' ? 'active' : ''}" data-dvd-sub="off">${t('subOff', lang)}</button>
            <button class="sub-toggle-btn ${subMode === 'ku' ? 'active' : ''}" data-dvd-sub="ku">کوردی سۆرانی</button>
            <button class="sub-toggle-btn ${subMode === 'ar' ? 'active' : ''}" data-dvd-sub="ar">العربية</button>
          </div>
        </div>

        <!-- Video (with Native WebVTT <track> for Inline + Fullscreen) + Side Synchronized Subtitle Stream -->
        <div id="dvdSplitWindow" class="sb-split-window ${subMode !== 'off' ? 'has-motion-pane' : ''}" style="border-radius:18px;overflow:hidden;border:2px solid var(--border-strong);background:#091524;">
          <div class="video-cinema-wrap" style="border-radius:0;box-shadow:none;">
            <video id="officialDvdVideo" controls playsinline preload="metadata" crossorigin="anonymous">
              <source src="${activeDvd.file}" type="video/mp4" />
              <track id="dvdTrackKu" kind="subtitles" src="${activeDvd.vttKu}" srclang="ckb" label="کوردی سۆرانی" ${subMode === 'ku' ? 'default' : ''} />
              <track id="dvdTrackAr" kind="subtitles" src="${activeDvd.vttAr}" srclang="ar" label="العربية" ${subMode === 'ar' ? 'default' : ''} />
            </video>
          </div>

          <aside id="dvdMotionPane" class="sb-motion-pane" style="max-height:440px;${subMode === 'off' ? 'display:none;' : ''}">
            <div class="sb-motion-header">
              <span id="dvdMotionTitle">${subMode === 'ar' ? '🎬 ترجمة الفيديو المتزامنة (انقر للانتقال)' : '🎬 ژێرنووسی جوڵاوی ڤیدیۆ (کلیک بکە بۆ بازدان)'}</span>
              <span class="sb-motion-badge" id="dvdCueCounter">1 / ${activeDvd.cues.length}</span>
            </div>
            <div class="sb-motion-list" id="dvdCueList"></div>
          </aside>
        </div>

        <!-- Interactive 5-Question Video Comprehension Test -->
        ${activeDvd.quiz && activeDvd.quiz.length ? `
          <div style="margin-top:22px;padding-top:18px;border-top:2px solid var(--border);">
            <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
              <h4 style="margin:0;font-size:1.12rem;font-weight:800;color:var(--uk-navy);">
                📝 ${t('videoQuizTitle', lang)} — ${activeDvd.label || activeDvd.id.toUpperCase()} (${activeDvd.quiz.length} ${lang === 'ku' ? 'پرسیار' : lang === 'ar' ? 'أسئلة' : 'Questions'})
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

  // Bind DVD 1 / DVD 2 selector
  root.querySelectorAll('[data-dvd-id]').forEach(btn => {
    btn.addEventListener('click', () => actions.setActiveDvd(btn.dataset.dvdId));
  });

  // Live synced native WebVTT + Side Motion Subtitle Pane for DVD 1 & DVD 2
  const vid = root.querySelector('#officialDvdVideo');
  const splitWin = root.querySelector('#dvdSplitWindow');
  const motionPane = root.querySelector('#dvdMotionPane');
  const motionTitle = root.querySelector('#dvdMotionTitle');
  const cueListEl = root.querySelector('#dvdCueList');
  const cueCounter = root.querySelector('#dvdCueCounter');

  let lastActiveIdx = -1;
  let updatingTracks = false;

  function renderSideCueList() {
    if (!cueListEl) return;
    if (subMode === 'off') {
      cueListEl.innerHTML = '';
      return;
    }
    cueListEl.innerHTML = activeDvd.cues.map((c, idx) => `
      <div class="sb-motion-line ${idx === Math.max(0, lastActiveIdx) ? 'active-cue' : ''}" data-dvd-jump="${c.start}" data-dvd-cue="${idx}">
        <div class="sb-motion-en ltr-text" style="font-size:0.84rem;opacity:0.84;">⏱ ${formatTimeSec(c.start)} — ${c.en}</div>
        <div class="sb-motion-tr rtl-text">${subMode === 'ku' ? c.ku : c.ar}</div>
      </div>
    `).join('');

    cueListEl.querySelectorAll('[data-dvd-jump]').forEach(el => {
      el.addEventListener('click', () => {
        if (vid) {
          vid.currentTime = parseFloat(el.dataset.dvdJump);
          vid.play().catch(() => {});
        }
      });
    });
  }

  function syncNativeTracks() {
    if (!vid || !vid.textTracks) return;
    updatingTracks = true;
    try {
      for (let i = 0; i < vid.textTracks.length; i++) {
        const tr = vid.textTracks[i];
        if (subMode === 'ku') {
          tr.mode = tr.language === 'ckb' ? 'showing' : 'disabled';
        } else if (subMode === 'ar') {
          tr.mode = tr.language === 'ar' ? 'showing' : 'disabled';
        } else {
          tr.mode = 'disabled';
        }
      }
    } finally {
      setTimeout(() => { updatingTracks = false; }, 50);
    }
  }

  function highlightCurrentCue(forceScroll = false) {
    if (!vid || subMode === 'off') return;
    const tSec = vid.currentTime || 0;
    let idx = activeDvd.cues.findIndex(c => tSec >= c.start && tSec < c.end);
    if (idx < 0) {
      // Find closest preceding cue
      idx = 0;
      for (let i = 0; i < activeDvd.cues.length; i++) {
        if (tSec >= activeDvd.cues[i].start) idx = i;
      }
    }
    if (cueCounter) cueCounter.textContent = `${idx + 1} / ${activeDvd.cues.length}`;
    if (idx !== lastActiveIdx || forceScroll) {
      lastActiveIdx = idx;
      const nodes = root.querySelectorAll('[data-dvd-cue]');
      nodes.forEach((el, i) => {
        el.classList.toggle('active-cue', i === idx);
        el.classList.toggle('past-cue', i < idx);
      });
      const activeNode = nodes[idx];
      if (activeNode && cueListEl) {
        const targetTop = activeNode.offsetTop - cueListEl.offsetTop - 48;
        cueListEl.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
      }
    }
  }

  function applySubtitleModeLive(newMode) {
    if (!['off', 'ku', 'ar'].includes(newMode)) return;
    subMode = newMode;
    state.subtitleMode = newMode;
    try { localStorage.setItem('rela_verba_sub', newMode); } catch {}

    // Update toggle buttons in place without restarting video playback
    root.querySelectorAll('[data-dvd-sub]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.dvdSub === newMode);
    });

    // Update split window layout + side pane
    if (splitWin) splitWin.classList.toggle('has-motion-pane', newMode !== 'off');
    if (motionPane) motionPane.style.display = newMode === 'off' ? 'none' : '';
    if (motionTitle) {
      motionTitle.textContent = newMode === 'ar'
        ? '🎬 ترجمة الفيديو المتزامنة (انقر للانتقال)'
        : '🎬 ژێرنووسی جوڵاوی ڤیدیۆ (کلیک بکە بۆ بازدان)';
    }

    renderSideCueList();
    syncNativeTracks();
    highlightCurrentCue(true);
  }

  // Initial render of side cues & native WebVTT track state
  renderSideCueList();
  syncNativeTracks();

  // Bind DVD subtitle toggles — live switch WITHOUT reloading video!
  root.querySelectorAll('[data-dvd-sub]').forEach(btn => {
    btn.addEventListener('click', () => {
      applySubtitleModeLive(btn.dataset.dvdSub);
    });
  });

  if (vid) {
    vid.addEventListener('loadedmetadata', () => {
      syncNativeTracks();
      highlightCurrentCue(false);
    });
    vid.addEventListener('play', () => {
      barzanSpeech.stop();
      ambientMusic.stop();
      syncNativeTracks();
    });
    vid.addEventListener('timeupdate', () => {
      highlightCurrentCue(false);
    });
    // Also enforce strict mutual exclusivity if student uses native CC menu inside Fullscreen
    if (vid.textTracks && vid.textTracks.addEventListener) {
      vid.textTracks.addEventListener('change', () => {
        if (updatingTracks) return;
        let activeLang = 'off';
        for (let i = 0; i < vid.textTracks.length; i++) {
          if (vid.textTracks[i].mode === 'showing') {
            activeLang = vid.textTracks[i].language === 'ar' ? 'ar' : 'ku';
            break;
          }
        }
        if (activeLang !== subMode) {
          applySubtitleModeLive(activeLang);
        }
      });
    }
  }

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
