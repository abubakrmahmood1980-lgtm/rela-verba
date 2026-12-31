// RELA — Audio & Listening Lab (All 23 Official Tracks: 19 Textbook MP3s + 4 Teacher's Book Barzan Tracks)
// ONE-CLICK DEDICATED FULL-PAGE FLOW:
// Screen 1: Clean Colorful Grid of All 23 Tracks -> Click ANY track ->
// Screen 2: Opens Fresh Dedicated Full-Page Player at Top of Window (NO scrolling down past list!)

import { icon } from './logo.js';
import { t, pick } from '../i18n.js';
import { AUDIO_TRACKS } from '../data/audioTracks.js';
import { barzanSpeech } from '../speech.js';
import { ambientMusic } from '../ambientMusic.js';

export function renderAudioLab(root, state, actions) {
  const lang = state.lang;
  const activeId = state.activeAudioId || null; // null = Track Directory Page; id = Dedicated Full-Page Player!
  const trackIdx = activeId ? AUDIO_TRACKS.findIndex(tr => tr.id === activeId) : -1;
  const track = trackIdx >= 0 ? AUDIO_TRACKS[trackIdx] : null;

  // ===================== SCREEN 1: ONE-CLICK TRACK DIRECTORY PAGE =====================
  if (!track) {
    const tileAccents = ['#58CC02', '#00A896', '#1CB0F6', '#A560E8', '#FF9600', '#FF4B4B'];
    root.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:20px;">
        <div class="card" style="border-top:5px solid var(--duo-sky);background:linear-gradient(135deg, var(--surface) 0%, var(--info-soft) 100%);">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
            <div>
              <span class="pill pill-navy">${icon('headphones', 14)} ${AUDIO_TRACKS.length} ${lang === 'ku' ? 'تراکی فەرمی' : lang === 'ar' ? 'مساراً رسمياً' : 'Official Tracks'}</span>
              <h2 style="margin:8px 0 4px;font-size:1.38rem;font-weight:800;">
                ${lang === 'ku' ? 'هەموو تۆمارە دەنگییەکانی کتێب و کتێبی مامۆستا' : lang === 'ar' ? 'جميع المسارات الصوتية للكتاب وكتاب المدرس' : 'All Official Audio & Listening Tracks (1.1 – 1.25)'}
              </h2>
              <p style="margin:0;color:var(--text-secondary);font-size:0.94rem;">
                ${lang === 'ku' ? 'تەنها بە یەک کلیک لەسەر هەر تۆمارێک، ڕاستەوخۆ پەڕەی تایبەتی خۆی دەکرێتەوە بە کۆنترۆڵی خێرایی و دووبارەکردنەوە و دەقی یارمەتیدەر!' : lang === 'ar' ? 'بنقرة واحدة على أي مسار تفتح صفحته المخصصة فوراً مع التحكم بالسرعة والتكرار والنص المساعد!' : 'Tap any track card to open its dedicated full-screen listening page instantly!'}
              </p>
            </div>
            <span class="pill pill-green">${state.unlockedTranscripts.length} / ${AUDIO_TRACKS.length} ${lang === 'ku' ? 'کراوەتەوە' : lang === 'ar' ? 'مفتوح' : 'Unlocked'}</span>
          </div>
        </div>

        <div class="grid-3">
          ${AUDIO_TRACKS.map((tr, i) => {
            const isU = state.unlockedTranscripts.includes(tr.id);
            const acc = tileAccents[i % tileAccents.length];
            return `
              <button class="card card-hover audio-dir-card" data-open-track="${tr.id}" style="text-align:start;cursor:pointer;border-top:5px solid ${acc};">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
                  <span class="pill" style="background:${acc}20;color:${acc};font-weight:800;">Track ${tr.id} • L${tr.lesson}</span>
                  <span style="font-size:0.8rem;font-weight:800;color:${isU ? 'var(--success)' : 'var(--text-muted)'};">
                    ${isU ? icon('unlock', 15) : icon('lock', 15)}
                  </span>
                </div>
                <strong style="display:block;font-size:1.03rem;line-height:1.45;color:var(--text);margin-bottom:8px;">
                  ${pick(tr.title, lang).replace(tr.id + ' ', '')}
                </strong>
                <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.82rem;color:var(--text-muted);margin-top:auto;">
                  <span>${tr.barzanCloned ? '🎙️ Barzan OmniVoice' : '🎧 Textbook MP3'}</span>
                  <span style="color:${acc};font-weight:800;">${lang === 'ku' ? 'کردنەوە ←' : lang === 'ar' ? 'فتح ←' : 'Open →'}</span>
                </div>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;

    root.querySelectorAll('[data-open-track]').forEach(btn => {
      btn.addEventListener('click', () => {
        barzanSpeech.stop();
        actions.setActiveAudio(btn.dataset.openTrack);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
    return;
  }

  // ===================== SCREEN 2: DEDICATED FULL-WIDTH TRACK PAGE =====================
  const unlocked = state.unlockedTranscripts.includes(track.id);
  const prevTrack = trackIdx > 0 ? AUDIO_TRACKS[trackIdx - 1] : null;
  const nextTrack = trackIdx < AUDIO_TRACKS.length - 1 ? AUDIO_TRACKS[trackIdx + 1] : null;
  let playbackRate = 1.0;
  let isLooping = false;

  root.innerHTML = `
    <div style="display:flex;flex-direction:column;gap:20px;max-width:960px;margin-inline:auto;">
      <!-- Top Bar: One-Click Return to All Tracks + Prev / Next Track -->
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
        <button class="btn btn-outline" id="backToTracksBtn">
          ${icon('arrowLeft', 16)} ${t('backToTracks', lang)}
        </button>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-sm btn-ghost" id="prevTrackBtn" ${!prevTrack ? 'disabled' : ''}>
            ${icon('arrowLeft', 14)} ${prevTrack ? prevTrack.id : ''}
          </button>
          <span class="pill pill-navy">${trackIdx + 1} / ${AUDIO_TRACKS.length}</span>
          <button class="btn btn-sm btn-primary" id="nextTrackBtn" ${!nextTrack ? 'disabled' : ''}>
            ${nextTrack ? nextTrack.id : ''} ${icon('arrowRight', 14)}
          </button>
        </div>
      </div>

      <!-- Dedicated Full-Width Audio Player Card -->
      <div class="audio-player-card">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px;margin-bottom:16px;">
          <div>
            <span class="pill" style="background:rgba(255,255,255,0.18);color:#fff;">Lesson ${track.lesson} • Track ${track.id}</span>
            <h2 style="margin:8px 0 0;font-size:1.38rem;font-weight:800;">${pick(track.title, lang)}</h2>
          </div>
          <button class="btn btn-primary btn-sm" id="barzanReadTrackBtn">
            ${icon('volume', 15)} ${lang === 'ku' ? 'خوێندنەوە بە دەنگی بارزان' : lang === 'ar' ? 'قراءة بصوت بارزان' : 'Read with Barzan Voice'}
          </button>
        </div>

        ${track.file ? `
          <audio id="labAudioEl" controls src="${track.file}" style="width:100%;margin-bottom:16px;"></audio>
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <button class="btn btn-sm" style="background:rgba(255,255,255,0.16);color:#fff;" id="rewindBtn">-5s</button>
              <button class="btn btn-sm" style="background:rgba(255,255,255,0.16);color:#fff;" id="restartAudioBtn">${icon('repeat', 14)} ${t('replay', lang)}</button>
              <button class="btn btn-sm" style="background:rgba(255,255,255,0.16);color:#fff;" id="loopAudioBtn">Loop: OFF</button>
            </div>
            <div style="display:flex;align-items:center;gap:5px;">
              <span style="font-size:0.82rem;opacity:0.85;">${lang === 'ku' ? 'خێرایی:' : lang === 'ar' ? 'السرعة:' : 'Speed:'}</span>
              ${[0.5, 0.75, 1, 1.25, 1.5].map(sp => `
                <button class="speed-pill ${sp === 1 ? 'active' : ''}" data-audio-speed="${sp}">${sp}x</button>
              `).join('')}
            </div>
          </div>
        ` : `
          <div style="padding:16px 18px;border-radius:14px;background:rgba(255,255,255,0.14);border:1px solid rgba(255,255,255,0.24);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">
            <div style="font-size:0.92rem;line-height:1.6;">
              <strong>🎙️ ${lang === 'ku' ? 'تراکی کتێبی مامۆستا — تۆمارکراو بە دەنگی بارزان' : lang === 'ar' ? 'مسار كتاب المدرس — مسجّل بصوت بارزان' : 'Teacher’s Book Restored Track — Barzan Official Voice'}</strong>
              <div style="opacity:0.86;font-size:0.84rem;">${lang === 'ku' ? 'کلیک لەسەر دوگمەی خوێندنەوە بکە بۆ گوێگرتنی تەواو، پاشان پرسیارەکە وەڵام بدەرەوە!' : lang === 'ar' ? 'انقر للاستماع الكامل بصوت بارزان ثم أجب عن السؤال!' : 'Click Play Barzan Track to listen, then answer the check question to unlock the transcript!'}</div>
            </div>
            <button class="btn btn-primary" id="playBarzanTrackPrimary">${icon('play', 16)} ${lang === 'ku' ? 'لێدان بە دەنگی بارزان' : lang === 'ar' ? 'تشغيل بصوت بارزان' : 'Play Barzan Track'}</button>
          </div>
        `}
      </div>

      <!-- First-Attempt Quick Comprehension Check -->
      <div class="card">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
          <h3 style="margin:0;font-size:1.1rem;font-weight:800;">
            ${icon('check', 18)} ${lang === 'ku' ? 'پرسیاری هەوڵی یەکەم (بۆ کردنەوەی دەقی یارمەتیدەر)' : lang === 'ar' ? 'سؤال المحاولة الأولى (لفتح النص المساعد)' : 'First-Attempt Listening Check (Unlocks Transcript)'}
          </h3>
          ${unlocked ? `<span class="pill pill-green">${icon('unlock', 13)} Transcript Unlocked</span>` : `<span class="pill pill-red">${icon('lock', 13)} Locked</span>`}
        </div>

        <p style="font-weight:700;font-size:1.02rem;margin:0 0 12px;">${pick(track.checkQuestion, lang)}</p>
        <div style="display:flex;flex-direction:column;gap:9px;margin-bottom:12px;">
          ${track.checkQuestion.options.map((opt, idx) => `
            <button class="choice-btn" data-audio-opt="${idx}"><strong>${String.fromCharCode(65 + idx)}.</strong> ${opt}</button>
          `).join('')}
        </div>
        <div id="audioCheckFeedback" style="font-size:0.94rem;font-weight:700;"></div>
      </div>

      <!-- Transcript Box (Hidden until First Attempt!) -->
      <div class="card">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
          <h3 style="margin:0;font-size:1.1rem;font-weight:800;">
            ${unlocked ? icon('unlock', 18) : icon('lock', 18)}
            ${lang === 'ku' ? 'دەقی یارمەتیدەر (Transcript) و وەرگێڕانی کوردی/عەرەبی' : lang === 'ar' ? 'النص المساعد (Transcript) والترجمة' : 'Interactive Transcript & Trilingual Support'}
          </h3>
          ${unlocked ? `<button class="btn btn-sm btn-outline" id="readTranscriptBtn">${icon('volume', 14)} Barzan Read</button>` : ''}
        </div>

        ${unlocked ? `
          <div class="ltr-text" style="display:flex;flex-direction:column;gap:9px;margin-bottom:16px;">
            ${track.transcript.map(line => `<div style="padding:12px 15px;background:var(--bg);border-radius:12px;border-inline-start:4px solid var(--duo-teal);font-size:0.98rem;line-height:1.75;">${line}</div>`).join('')}
          </div>
          <div class="grid-2">
            <div class="rtl-text" style="padding:15px;background:var(--info-soft);border-radius:14px;">
              <strong style="display:block;margin-bottom:8px;color:var(--uk-navy);">کوردی سۆرانی:</strong>
              ${track.translationKu.map(l => `<p style="margin:0 0 8px;font-size:0.95rem;line-height:1.8;">${l}</p>`).join('')}
            </div>
            <div class="rtl-text" style="padding:15px;background:var(--uk-gold-soft);border-radius:14px;">
              <strong style="display:block;margin-bottom:8px;color:#9a6b00;">العربية:</strong>
              ${track.translationAr.map(l => `<p style="margin:0 0 8px;font-size:0.95rem;line-height:1.8;">${l}</p>`).join('')}
            </div>
          </div>
        ` : `
          <div style="padding:26px;text-align:center;background:var(--bg);border:2px dashed var(--border-strong);border-radius:16px;">
            <div style="color:var(--uk-red);margin-bottom:8px;">${icon('lock', 30)}</div>
            <p style="margin:0 0 14px;color:var(--text-secondary);max-width:560px;margin-inline:auto;font-size:0.96rem;">${t('transcriptLocked', lang)}</p>
            <button class="btn btn-primary" id="manualUnlockBtn">${icon('unlock', 15)} ${t('unlockFirstAttempt', lang)}</button>
          </div>
        `}
      </div>
    </div>
  `;

  root.querySelector('#backToTracksBtn').addEventListener('click', () => {
    barzanSpeech.stop();
    actions.setActiveAudio(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  if (prevTrack) {
    root.querySelector('#prevTrackBtn').addEventListener('click', () => {
      barzanSpeech.stop();
      actions.setActiveAudio(prevTrack.id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
  if (nextTrack) {
    root.querySelector('#nextTrackBtn').addEventListener('click', () => {
      barzanSpeech.stop();
      actions.setActiveAudio(nextTrack.id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  const audioEl = root.querySelector('#labAudioEl');
  if (audioEl) {
    audioEl.addEventListener('play', () => { barzanSpeech.stop(); ambientMusic.stop(); });
    audioEl.addEventListener('ended', () => { if (!unlocked) actions.unlockTranscript(track.id); });
    root.querySelector('#rewindBtn').addEventListener('click', () => { audioEl.currentTime = Math.max(0, audioEl.currentTime - 5); });
    root.querySelector('#restartAudioBtn').addEventListener('click', () => { audioEl.currentTime = 0; audioEl.play(); });
    const loopBtn = root.querySelector('#loopAudioBtn');
    loopBtn.addEventListener('click', () => {
      isLooping = !isLooping;
      audioEl.loop = isLooping;
      loopBtn.textContent = isLooping ? 'Loop: ON' : 'Loop: OFF';
      loopBtn.style.background = isLooping ? 'var(--duo-green)' : 'rgba(255,255,255,0.16)';
    });
    root.querySelectorAll('[data-audio-speed]').forEach(btn => {
      btn.addEventListener('click', () => {
        playbackRate = parseFloat(btn.dataset.audioSpeed);
        audioEl.playbackRate = playbackRate;
        root.querySelectorAll('[data-audio-speed]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
  }

  const playBarzanPrimary = root.querySelector('#playBarzanTrackPrimary');
  if (playBarzanPrimary) {
    playBarzanPrimary.addEventListener('click', () => {
      barzanSpeech.speak(track.transcript.join(' '), {
        onEnd: () => { if (!unlocked) actions.unlockTranscript(track.id); },
      });
    });
  }

  root.querySelector('#barzanReadTrackBtn').addEventListener('click', () => {
    if (audioEl) audioEl.pause();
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
