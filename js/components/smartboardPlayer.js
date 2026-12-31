// RELA — Motion-Graphics Interactive Smartboard Player
// Unified Single-Window Split View: Smartboard Motion Stage + Live Sentence-by-Sentence Motion Subtitles on One Side
// Strictly mutually exclusive subtitles: Off | Kurdish Sorani | Arabic

import { icon } from './logo.js';
import { t, pick } from '../i18n.js';
import { barzanSpeech } from '../speech.js';

function buildCueRanges(cues) {
  const weights = cues.map(c => Math.max(12, (c.en || '').length));
  const total = weights.reduce((a, b) => a + b, 0) || 1;
  let acc = 0;
  return cues.map((c, idx) => {
    const startRatio = acc / total;
    acc += weights[idx];
    const endRatio = acc / total;
    return { ...c, startRatio, endRatio };
  });
}

export function mountSmartboardPlayer(container, smartboardData, { lang = 'en', subtitleMode = 'ku', onSubtitleChange = null } = {}) {
  if (!container || !smartboardData) return;

  let currentSlide = 0;
  let isPlaying = false;
  let isLoadingAudio = false;
  let subMode = subtitleMode; // 'off' | 'ku' | 'ar' — strictly mutually exclusive
  let speed = 1.0;
  let playToken = 0;
  let activeCueIdx = 0;
  let activeProgressPct = 0;

  function updateMotionHighlight(cueIdx, pct) {
    activeCueIdx = cueIdx;
    activeProgressPct = pct;
    const fill = container.querySelector('#sbProgressFill');
    if (fill) fill.style.width = `${Math.min(100, Math.max(0, pct))}%`;

    const lines = container.querySelectorAll('.sb-motion-line');
    lines.forEach((el, idx) => {
      el.classList.toggle('active-cue', idx === cueIdx);
      el.classList.toggle('past-cue', idx < cueIdx);
    });
    const activeEl = container.querySelector('.sb-motion-line.active-cue');
    if (activeEl && isPlaying) {
      activeEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  function render() {
    const slides = smartboardData.slides;
    const s = slides[currentSlide];
    const cues = buildCueRanges(
      s.sentenceCues && s.sentenceCues.length
        ? s.sentenceCues
        : [{ en: s.narrationEn, ku: s.subKu, ar: s.subAr }]
    );

    const hasSubSide = subMode === 'ku' || subMode === 'ar';

    container.innerHTML = `
      <div class="smartboard-wrapper">
        <div class="smartboard-topbar">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <span class="barzan-voice-pill">
              <span class="voice-eq ${isPlaying ? 'playing' : ''}"><span></span><span></span><span></span><span></span></span>
              ${t('barzanVoice', lang)}
            </span>
            <strong style="font-size:0.96rem;color:#e2e8f0;">${pick(smartboardData.title, lang)}</strong>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span style="font-size:0.8rem;color:#94a3b8;font-weight:700;">${t('subtitles', lang)}:</span>
            <div class="subtitle-toggle-group" role="group" aria-label="Subtitle selector">
              <button class="sub-toggle-btn ${subMode === 'off' ? 'active' : ''}" data-sub="off">${t('subOff', lang)}</button>
              <button class="sub-toggle-btn ${subMode === 'ku' ? 'active' : ''}" data-sub="ku">کوردی سۆرانی</button>
              <button class="sub-toggle-btn ${subMode === 'ar' ? 'active' : ''}" data-sub="ar">العربية</button>
            </div>
          </div>
        </div>

        <!-- Unified Single-Window Split Stage: Smartboard + Live Motion Subtitles Side Pane -->
        <div class="sb-split-window ${hasSubSide ? 'has-motion-pane' : ''}">
          <div class="smartboard-stage">
            <div class="sb-laser-dot" title="Smartboard Laser Pointer"></div>
            <div class="sb-slide ltr-text">
              <div class="sb-step-badge">${icon('sparkles', 14)} ${s.badge} (${currentSlide + 1} / ${slides.length})</div>
              <h3 class="sb-title">${s.title}</h3>
              <div class="sb-board-cards">
                ${s.cards.map(c => `
                  <div class="sb-card">
                    <div class="sb-card-label">${c.label}</div>
                    <div class="sb-card-main">${c.main}</div>
                    <div class="sb-card-sub">${c.sub}</div>
                  </div>
                `).join('')}
              </div>
              <div class="sb-audio-progress-track">
                <div class="sb-audio-progress-fill" id="sbProgressFill" style="width:${activeProgressPct}%;"></div>
              </div>
            </div>
          </div>

          <!-- Side-by-Side Live Sentence-by-Sentence Motion Subtitle Stream -->
          ${hasSubSide ? `
            <aside class="sb-motion-pane" aria-live="polite">
              <div class="sb-motion-header">
                <span>${subMode === 'ku' ? '✨ شەرحی جوڵاو (ڕستە بە ڕستە — کوردی)' : '✨ الشرح المتحرك (جملة بجملة — عربي)'}</span>
                <span class="sb-motion-badge">${activeCueIdx + 1} / ${cues.length}</span>
              </div>
              <div class="sb-motion-list">
                ${cues.map((c, idx) => `
                  <div class="sb-motion-line ${idx === activeCueIdx ? 'active-cue' : idx < activeCueIdx ? 'past-cue' : ''}" data-cue-idx="${idx}">
                    <div class="sb-motion-en ltr-text">${c.en}</div>
                    <div class="sb-motion-tr rtl-text">${subMode === 'ku' ? c.ku : c.ar}</div>
                  </div>
                `).join('')}
              </div>
            </aside>
          ` : `
            <div class="subtitle-bar">
              <span class="subtitle-off-hint">${t('subOff', lang)} — English audio only (Select کوردی سۆرانی or العربية above for live Motion Subtitles)</span>
            </div>
          `}
        </div>

        <div class="smartboard-controls">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-primary btn-sm" id="sbPlayBtn">
              ${isPlaying ? icon('pause', 16) + ' ' + t('pauseLesson', lang) : icon('play', 16) + ' ' + t('playLesson', lang)}
            </button>
            <button class="btn btn-sm" style="background:rgba(255,255,255,0.14);color:#fff;" id="sbPrevBtn" ${currentSlide === 0 ? 'disabled' : ''}>
              ${icon('arrowLeft', 15)} ${t('prevSlide', lang)}
            </button>
            <button class="btn btn-sm" style="background:rgba(255,255,255,0.14);color:#fff;" id="sbNextBtn" ${currentSlide === slides.length - 1 ? 'disabled' : ''}>
              ${t('nextSlide', lang)} ${icon('arrowRight', 15)}
            </button>
            <button class="btn btn-sm" style="background:rgba(255,255,255,0.14);color:#fff;" id="sbReplayBtn">
              ${icon('repeat', 15)} ${t('replay', lang)}
            </button>
          </div>

          <div class="sb-progress-dots">
            ${slides.map((_, idx) => `<div class="sb-dot ${idx < currentSlide ? 'done' : idx === currentSlide ? 'current' : ''}" data-dot="${idx}"></div>`).join('')}
          </div>

          <div style="display:flex;align-items:center;gap:5px;">
            ${[0.85, 1.0, 1.2].map(sp => `
              <button class="speed-pill ${Math.abs(speed - sp) < 0.02 ? 'active' : ''}" data-speed="${sp}">${sp === 1.0 ? '1x' : sp + 'x'}</button>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    // Bind events
    container.querySelectorAll('[data-sub]').forEach(btn => {
      btn.addEventListener('click', () => {
        subMode = btn.dataset.sub;
        if (onSubtitleChange) onSubtitleChange(subMode);
        render();
      });
    });

    container.querySelectorAll('[data-speed]').forEach(btn => {
      btn.addEventListener('click', () => {
        speed = parseFloat(btn.dataset.speed);
        if (isPlaying) playSlide(currentSlide);
        else render();
      });
    });

    container.querySelectorAll('[data-dot]').forEach(dot => {
      dot.addEventListener('click', () => {
        playToken++;
        barzanSpeech.stop();
        currentSlide = parseInt(dot.dataset.dot, 10);
        activeCueIdx = 0;
        activeProgressPct = 0;
        if (isPlaying) playSlide(currentSlide);
        else render();
      });
    });

    container.querySelectorAll('[data-cue-idx]').forEach(el => {
      el.addEventListener('click', () => {
        const idx = parseInt(el.dataset.cueIdx, 10);
        updateMotionHighlight(idx, Math.round(((idx + 1) / cues.length) * 100));
      });
    });

    container.querySelector('#sbPlayBtn').addEventListener('click', () => {
      if (isPlaying) {
        playToken++;
        isPlaying = false;
        barzanSpeech.stop();
        render();
      } else {
        isPlaying = true;
        playSlide(currentSlide);
      }
    });

    container.querySelector('#sbPrevBtn').addEventListener('click', () => {
      if (currentSlide > 0) {
        playToken++;
        barzanSpeech.stop();
        currentSlide--;
        activeCueIdx = 0;
        activeProgressPct = 0;
        if (isPlaying) playSlide(currentSlide);
        else render();
      }
    });

    container.querySelector('#sbNextBtn').addEventListener('click', () => {
      if (currentSlide < slides.length - 1) {
        playToken++;
        barzanSpeech.stop();
        currentSlide++;
        activeCueIdx = 0;
        activeProgressPct = 0;
        if (isPlaying) playSlide(currentSlide);
        else render();
      }
    });

    container.querySelector('#sbReplayBtn').addEventListener('click', () => {
      playToken++;
      barzanSpeech.stop();
      currentSlide = 0;
      activeCueIdx = 0;
      activeProgressPct = 0;
      isPlaying = true;
      playSlide(0);
    });
  }

  function playSlide(idx) {
    const myToken = ++playToken;
    currentSlide = idx;
    activeCueIdx = 0;
    activeProgressPct = 0;
    render();
    const s = smartboardData.slides[idx];
    const cues = buildCueRanges(
      s.sentenceCues && s.sentenceCues.length
        ? s.sentenceCues
        : [{ en: s.narrationEn, ku: s.subKu, ar: s.subAr }]
    );

    barzanSpeech.speak(s.narrationEn, {
      rate: speed,
      onLoading: loading => {
        if (myToken !== playToken) return;
        isLoadingAudio = loading;
        const btn = container.querySelector('#sbPlayBtn');
        if (btn && loading) btn.textContent = '...';
      },
      onStart: () => {
        if (myToken !== playToken) return;
        isLoadingAudio = false;
        render();
      },
      onProgress: (cur, dur) => {
        if (myToken !== playToken || !dur) return;
        const ratio = Math.min(0.999, Math.max(0, cur / dur));
        let foundIdx = cues.findIndex(c => ratio >= c.startRatio && ratio < c.endRatio);
        if (foundIdx < 0) foundIdx = cues.length - 1;
        updateMotionHighlight(foundIdx, Math.round(ratio * 100));
      },
      onEnd: () => {
        if (myToken !== playToken || !isPlaying) return;
        if (currentSlide < smartboardData.slides.length - 1) {
          currentSlide++;
          playSlide(currentSlide);
        } else {
          isPlaying = false;
          render();
        }
      },
    });
  }

  render();
}
