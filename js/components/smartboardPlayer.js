// RELA — Motion-Graphics Interactive Smartboard Player
// Explains lessons in English (Barzan Voice Profile) with strictly exclusive subtitles: Off | Kurdish Sorani | Arabic

import { icon } from './logo.js';
import { t, pick } from '../i18n.js';
import { barzanSpeech } from '../speech.js';

export function mountSmartboardPlayer(container, smartboardData, { lang = 'en', subtitleMode = 'ku', onSubtitleChange = null } = {}) {
  if (!container || !smartboardData) return;

  let currentSlide = 0;
  let isPlaying = false;
  let isLoadingAudio = false;
  let subMode = subtitleMode; // 'off' | 'ku' | 'ar' — strictly mutually exclusive
  let speed = 1.0;
  let playToken = 0;

  function render() {
    const slides = smartboardData.slides;
    const s = slides[currentSlide];

    let subtitleHtml = `<span class="subtitle-off-hint">${t('subOff', lang)} — English audio only</span>`;
    if (subMode === 'ku') {
      subtitleHtml = `<div class="subtitle-text">${s.subKu}</div>`;
    } else if (subMode === 'ar') {
      subtitleHtml = `<div class="subtitle-text">${s.subAr}</div>`;
    }

    container.innerHTML = `
      <div class="smartboard-wrapper">
        <div class="smartboard-topbar">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <span class="barzan-voice-pill">
              <span class="voice-eq ${isPlaying ? 'playing' : ''}"><span></span><span></span><span></span><span></span></span>
              ${t('barzanVoice', lang)}
            </span>
            <strong style="font-size:0.9rem;color:#e2e8f0;">${pick(smartboardData.title, lang)}</strong>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span style="font-size:0.74rem;color:#94a3b8;">${t('subtitles', lang)}:</span>
            <div class="subtitle-toggle-group" role="group" aria-label="Subtitle selector">
              <button class="sub-toggle-btn ${subMode === 'off' ? 'active' : ''}" data-sub="off">${t('subOff', lang)}</button>
              <button class="sub-toggle-btn ${subMode === 'ku' ? 'active' : ''}" data-sub="ku">کوردی سۆرانی</button>
              <button class="sub-toggle-btn ${subMode === 'ar' ? 'active' : ''}" data-sub="ar">العربية</button>
            </div>
          </div>
        </div>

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
            <div style="margin-top:18px;padding:12px 15px;border-radius:12px;background:rgba(1,33,105,0.45);border:1px solid rgba(147,197,253,0.28);font-size:0.86rem;color:#dbeafe;display:flex;align-items:flex-start;gap:10px;">
              <span style="color:#fde047;margin-top:2px;">${icon('volume', 16)}</span>
              <span><strong>Barzan Narration (EN):</strong> ${s.narrationEn}</span>
            </div>
          </div>
        </div>

        <div class="subtitle-bar">
          ${subtitleHtml}
        </div>

        <div class="smartboard-controls">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-crimson btn-sm" id="sbPlayBtn">
              ${isPlaying ? icon('pause', 16) + ' ' + t('pauseLesson', lang) : icon('play', 16) + ' ' + t('playLesson', lang)}
            </button>
            <button class="btn btn-sm" style="background:rgba(255,255,255,0.12);color:#fff;" id="sbPrevBtn" ${currentSlide === 0 ? 'disabled' : ''}>
              ${icon('arrowLeft', 15)} ${t('prevSlide', lang)}
            </button>
            <button class="btn btn-sm" style="background:rgba(255,255,255,0.12);color:#fff;" id="sbNextBtn" ${currentSlide === slides.length - 1 ? 'disabled' : ''}>
              ${t('nextSlide', lang)} ${icon('arrowRight', 15)}
            </button>
            <button class="btn btn-sm" style="background:rgba(255,255,255,0.12);color:#fff;" id="sbReplayBtn">
              ${icon('repeat', 15)} ${t('replay', lang)}
            </button>
          </div>

          <div class="sb-progress-dots">
            ${slides.map((_, idx) => `<div class="sb-dot ${idx < currentSlide ? 'done' : idx === currentSlide ? 'current' : ''}" data-dot="${idx}"></div>`).join('')}
          </div>

          <div style="display:flex;align-items:center;gap:4px;">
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
        if (isPlaying) playSlide(currentSlide);
        else render();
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
        if (isPlaying) playSlide(currentSlide);
        else render();
      }
    });

    container.querySelector('#sbNextBtn').addEventListener('click', () => {
      if (currentSlide < slides.length - 1) {
        playToken++;
        barzanSpeech.stop();
        currentSlide++;
        if (isPlaying) playSlide(currentSlide);
        else render();
      }
    });

    container.querySelector('#sbReplayBtn').addEventListener('click', () => {
      playToken++;
      barzanSpeech.stop();
      currentSlide = 0;
      isPlaying = true;
      playSlide(0);
    });
  }

  function playSlide(idx) {
    const myToken = ++playToken;
    currentSlide = idx;
    render();
    const s = smartboardData.slides[idx];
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
