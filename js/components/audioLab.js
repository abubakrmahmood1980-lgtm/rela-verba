// RELA / Verba — Audio & Listening Lab (All 19 Authentic MP3 Tracks + Speed + Repeat + Unlock-After-First-Attempt Transcript)

import { icon } from './logo.js';
import { t, pick } from '../i18n.js';
import { AUDIO_TRACKS } from '../data/audioTracks.js';
import { barzanSpeech } from '../speech.js';

export function renderAudioLab(root, state, actions) {
  const lang = state.lang;
  const activeId = state.activeAudioId || AUDIO_TRACKS[0].id;
  const track = AUDIO_TRACKS.find(tr => tr.id === activeId) || AUDIO_TRACKS[0];
  const unlocked = state.unlockedTranscripts.includes(track.id);

  let playbackRate = 1.0;
  let isLooping = false;

  root.innerHTML = `
    <div style="display:grid;grid-template-columns:300px minmax(0,1fr);gap:20px;align-items:start;" class="audio-lab-grid">
      <!-- Track Selector Sidebar -->
      <div class="card" style="padding:14px;max-height:78vh;overflow-y:auto;">
        <h3 style="margin:0 0 10px;font-size:0.98rem;font-weight:800;">
          ${icon('headphones', 16)} ${lang === 'ku' ? 'هەموو تۆمارە دەنگییەکانی کتێب (١٩ تراک)' : lang === 'ar' ? 'جميع المسارات الصوتية (١٩ مساراً)' : 'All Textbook Tracks (19 MP3s)'}
        </h3>
        <div style="display:flex;flex-direction:column;gap:6px;">
          ${AUDIO_TRACKS.map(tr => {
            const isU = state.unlockedTranscripts.includes(tr.id);
            return `
              <button class="choice-btn ${tr.id === track.id ? 'selected' : ''}" data-track-id="${tr.id}" style="padding:9px 11px;font-size:0.84rem;justify-content:space-between;">
                <span><strong>${tr.id}</strong> — ${pick(tr.title, lang).replace(tr.id + ' ', '')}</span>
                <span style="font-size:0.72rem;color:${isU ? 'var(--success)' : 'var(--text-muted)'};">${isU ? icon('unlock', 13) : icon('lock', 13)}</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Active Player & First-Attempt Gate -->
      <div style="display:flex;flex-direction:column;gap:18px;">
        <div class="audio-player-card">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
            <div>
              <span class="pill" style="background:rgba(255,255,255,0.16);color:#fff;">Lesson ${track.lesson} • Track ${track.id}</span>
              <h2 style="margin:8px 0 0;font-size:1.25rem;font-weight:800;">${pick(track.title, lang)}</h2>
            </div>
            <button class="btn btn-crimson btn-sm" id="barzanReadTrackBtn">
              ${icon('volume', 15)} ${lang === 'ku' ? 'خوێندنەوە بە دەنگی بارزان' : lang === 'ar' ? 'قراءة بصوت بارزان' : 'Read with Barzan Voice'}
            </button>
          </div>

          <audio id="labAudioEl" controls src="${track.file}" style="width:100%;margin-bottom:14px;"></audio>

          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <button class="btn btn-sm" style="background:rgba(255,255,255,0.14);color:#fff;" id="rewindBtn">-5s</button>
              <button class="btn btn-sm" style="background:rgba(255,255,255,0.14);color:#fff;" id="restartAudioBtn">${icon('repeat', 14)} ${t('replay', lang)}</button>
              <button class="btn btn-sm" style="background:rgba(255,255,255,0.14);color:#fff;" id="loopAudioBtn">Loop: OFF</button>
            </div>
            <div style="display:flex;align-items:center;gap:5px;">
              <span style="font-size:0.78rem;opacity:0.8;">${lang === 'ku' ? 'خێرایی:' : lang === 'ar' ? 'السرعة:' : 'Speed:'}</span>
              ${[0.5, 0.75, 1, 1.25, 1.5].map(sp => `
                <button class="speed-pill ${sp === 1 ? 'active' : ''}" data-audio-speed="${sp}">${sp}x</button>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- First-Attempt Quick Comprehension Check -->
        <div class="card">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
            <h3 style="margin:0;font-size:1.02rem;font-weight:800;">
              ${icon('check', 17)} ${lang === 'ku' ? 'پرسیاری هەوڵی یەکەم (بۆ کردنەوەی دەقی یارمەتیدەر)' : lang === 'ar' ? 'سؤال المحاولة الأولى (لفتح النص المساعد)' : 'First-Attempt Listening Check (Unlocks Transcript)'}
            </h3>
            ${unlocked ? `<span class="pill pill-green">${icon('unlock', 13)} Transcript Unlocked</span>` : `<span class="pill pill-red">${icon('lock', 13)} Locked</span>`}
          </div>

          <p style="font-weight:700;margin:0 0 12px;">${pick(track.checkQuestion, lang)}</p>
          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:12px;">
            ${track.checkQuestion.options.map((opt, idx) => `
              <button class="choice-btn" data-audio-opt="${idx}">${String.fromCharCode(65 + idx)}. ${opt}</button>
            `).join('')}
          </div>
          <div id="audioCheckFeedback" style="font-size:0.88rem;font-weight:700;"></div>
        </div>

        <!-- Transcript Box (Hidden until First Attempt!) -->
        <div class="card">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
            <h3 style="margin:0;font-size:1.04rem;font-weight:800;">
              ${unlocked ? icon('unlock', 18) : icon('lock', 18)}
              ${lang === 'ku' ? 'دەقی یارمەتیدەر (Transcript) و وەرگێڕانی کوردی/عەرەبی' : lang === 'ar' ? 'النص المساعد (Transcript) والترجمة' : 'Interactive Transcript & Trilingual Support'}
            </h3>
            ${unlocked ? `<button class="btn btn-sm btn-outline" id="readTranscriptBtn">${icon('volume', 14)} Barzan Read</button>` : ''}
          </div>

          ${unlocked ? `
            <div class="ltr-text" style="display:flex;flex-direction:column;gap:8px;margin-bottom:16px;">
              ${track.transcript.map(line => `<div style="padding:10px 13px;background:var(--bg);border-radius:10px;border-inline-start:3px solid var(--uk-navy);font-size:0.92rem;">${line}</div>`).join('')}
            </div>
            <div class="grid-2">
              <div class="rtl-text" style="padding:13px;background:var(--info-soft);border-radius:12px;">
                <strong style="display:block;margin-bottom:6px;color:var(--uk-navy);">کوردی سۆرانی:</strong>
                ${track.translationKu.map(l => `<p style="margin:0 0 6px;font-size:0.88rem;">${l}</p>`).join('')}
              </div>
              <div class="rtl-text" style="padding:13px;background:var(--uk-gold-soft);border-radius:12px;">
                <strong style="display:block;margin-bottom:6px;color:#9a6b00;">العربية:</strong>
                ${track.translationAr.map(l => `<p style="margin:0 0 6px;font-size:0.88rem;">${l}</p>`).join('')}
              </div>
            </div>
          ` : `
            <div style="padding:24px;text-align:center;background:var(--bg);border:1.5px dashed var(--border-strong);border-radius:14px;">
              <div style="color:var(--uk-red);margin-bottom:8px;">${icon('lock', 28)}</div>
              <p style="margin:0 0 14px;color:var(--text-secondary);max-width:520px;margin-inline:auto;">${t('transcriptLocked', lang)}</p>
              <button class="btn btn-primary btn-sm" id="manualUnlockBtn">${icon('unlock', 15)} ${t('unlockFirstAttempt', lang)}</button>
            </div>
          `}
        </div>
      </div>
    </div>
  `;

  // Responsive adjustment for small screens
  if (window.innerWidth < 860) {
    const grid = root.querySelector('.audio-lab-grid');
    if (grid) grid.style.gridTemplateColumns = '1fr';
  }

  const audioEl = root.querySelector('#labAudioEl');
  audioEl.addEventListener('ended', () => {
    if (!unlocked) actions.unlockTranscript(track.id);
  });

  root.querySelectorAll('[data-track-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      barzanSpeech.stop();
      actions.setActiveAudio(btn.dataset.trackId);
    });
  });

  root.querySelector('#rewindBtn').addEventListener('click', () => {
    audioEl.currentTime = Math.max(0, audioEl.currentTime - 5);
  });

  root.querySelector('#restartAudioBtn').addEventListener('click', () => {
    audioEl.currentTime = 0;
    audioEl.play();
  });

  const loopBtn = root.querySelector('#loopAudioBtn');
  loopBtn.addEventListener('click', () => {
    isLooping = !isLooping;
    audioEl.loop = isLooping;
    loopBtn.textContent = isLooping ? 'Loop: ON' : 'Loop: OFF';
    loopBtn.style.background = isLooping ? 'var(--uk-red)' : 'rgba(255,255,255,0.14)';
  });

  root.querySelectorAll('[data-audio-speed]').forEach(btn => {
    btn.addEventListener('click', () => {
      playbackRate = parseFloat(btn.dataset.audioSpeed);
      audioEl.playbackRate = playbackRate;
      root.querySelectorAll('[data-audio-speed]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  root.querySelector('#barzanReadTrackBtn').addEventListener('click', () => {
    audioEl.pause();
    barzanSpeech.speak(track.transcript.join(' '));
  });

  const readTransBtn = root.querySelector('#readTranscriptBtn');
  if (readTransBtn) {
    readTransBtn.addEventListener('click', () => barzanSpeech.speak(track.transcript.join(' ')));
  }

  root.querySelectorAll('[data-audio-opt]').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.audioOpt, 10);
      const isRight = idx === track.checkQuestion.correct;
      root.querySelectorAll('[data-audio-opt]').forEach((b, i) => {
        b.classList.remove('correct', 'wrong');
        if (i === track.checkQuestion.correct) b.classList.add('correct');
        else if (i === idx && !isRight) b.classList.add('wrong');
      });
      const fb = root.querySelector('#audioCheckFeedback');
      fb.style.color = isRight ? 'var(--success)' : 'var(--danger)';
      fb.textContent = isRight
        ? (lang === 'ku' ? 'ئافەرین! وەڵامەکەت ڕاستە و دەقی یارمەتیدەر کرایەوە.' : lang === 'ar' ? 'أحسنت! إجابة صحيحة وتم فتح النص المساعد.' : 'Correct! Transcript is now unlocked below.')
        : (lang === 'ku' ? 'وەڵامە ڕاستەکە بە سەوز دیاریکرا — ئێستا دەقی یارمەتیدەر کرایەوە!' : lang === 'ar' ? 'الإجابة الصحيحة محددة بالأخضر — تم فتح النص المساعد!' : 'See the green answer — Transcript is now unlocked so you can review!');
      if (!unlocked) {
        setTimeout(() => actions.unlockTranscript(track.id), 650);
      }
    });
  });

  const unlockBtn = root.querySelector('#manualUnlockBtn');
  if (unlockBtn) {
    unlockBtn.addEventListener('click', () => actions.unlockTranscript(track.id));
  }
}
