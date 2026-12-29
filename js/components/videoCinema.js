// RELA / Verba — Smartboard Lectures & Official DVD Cinema (with Off / Kurdish Sorani / Arabic Subtitles)
// Note: Raw reference files from Barzan Sound are NOT shown in the UI — Barzan's extracted voice tone powers all TTS narration directly!

import { icon } from './logo.js';
import { t, pick } from '../i18n.js';
import { SMARTBOARD_LESSONS, OFFICIAL_DVD_VIDEOS } from '../data/smartboard.js';
import { mountSmartboardPlayer } from './smartboardPlayer.js';
import { barzanSpeech } from '../speech.js';

export function renderSmartboardStudio(root, state, actions) {
  const lang = state.lang;
  const sbList = Object.values(SMARTBOARD_LESSONS);
  const selectedSbId = state.activeSmartboardId || sbList[0].id;
  const selectedDvdId = state.activeDvdId || OFFICIAL_DVD_VIDEOS[0].id;
  const activeDvd = OFFICIAL_DVD_VIDEOS.find(v => v.id === selectedDvdId) || OFFICIAL_DVD_VIDEOS[0];
  const subMode = state.subtitleMode || 'ku'; // strictly 'off' | 'ku' | 'ar'

  root.innerHTML = `
    <div style="display:flex;flex-direction:column;gap:24px;">
      <!-- Section 1: Motion-Graphics Smartboard Lessons -->
      <section>
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:14px;">
          <div>
            <h2 style="margin:0;font-size:1.35rem;font-weight:800;">
              ${icon('sparkles', 20)} ${lang === 'ku' ? 'وانە شەرحکراوەکان بە سمارت بۆرد (مۆشن گرافیک + دەنگی بارزان)' : lang === 'ar' ? 'دروس السبورة الذكية (موشن جرافيك + صوت بارزان)' : 'Motion-Graphics Smartboard Lectures (Barzan Studio Voice)'}
            </h2>
            <p style="margin:4px 0 0;color:var(--text-secondary);font-size:0.9rem;">
              ${lang === 'ku' ? 'شەرحی تەواوی وانەکانی یەکەی ١ بە ئینگلیزی بە تۆنی دەنگی بارزان، لەگەڵ بژاردەی بێ سەبتایتڵ، کوردی سۆرانی، یان عەرەبی.' : lang === 'ar' ? 'شرح كامل لدروس الوحدة الأولى بالإنجليزية بنبرة صوت بارزان، مع خيار بدون ترجمة أو كردي سوراني أو عربي.' : 'Animated smartboard explanations in English narrated in Barzan’s warm academic voice tone, with mutually exclusive Kurdish Sorani / Arabic / Off subtitles.'}
            </p>
          </div>
          <button class="btn btn-sm btn-crimson" id="testBarzanStudioBtn">
            ${icon('volume', 15)} ${lang === 'ku' ? 'تاقیکردنەوەی دەنگی بارزان' : lang === 'ar' ? 'استمع لصوت بارزان' : 'Preview Barzan Voice'}
          </button>
        </div>

        <div class="tab-bar">
          ${sbList.map(sb => `
            <button class="tab-btn ${sb.id === selectedSbId ? 'active' : ''}" data-select-sb="${sb.id}">
              ${icon('video', 16)} ${pick(sb.title, lang)}
            </button>
          `).join('')}
        </div>

        <div id="studioSmartboardMount"></div>
      </section>

      <!-- Section 2: Official Textbook DVD Videos with Exclusive Subtitles -->
      <section class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:16px;">
          <div>
            <span class="pill pill-red">${icon('video', 13)} DVD Cinema</span>
            <h3 style="margin:6px 0 2px;font-size:1.2rem;font-weight:800;">
              ${lang === 'ku' ? 'ڤیدیۆ ڕەسەنەکانی کتێبەکە (DVD 1.A – 1.F)' : lang === 'ar' ? 'فيديوهات الكتاب الأصلية (DVD 1.A – 1.F)' : 'Official Textbook DVD Videos (Theme 1)'}
            </h3>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span style="font-size:0.82rem;font-weight:700;color:var(--text-secondary);">${t('subtitles', lang)}:</span>
            <div class="lang-switcher" role="group" aria-label="DVD Subtitles">
              <button class="lang-btn ${subMode === 'off' ? 'active' : ''}" data-dvd-sub="off">${t('subOff', lang)}</button>
              <button class="lang-btn ${subMode === 'ku' ? 'active' : ''}" data-dvd-sub="ku">کوردی سۆرانی</button>
              <button class="lang-btn ${subMode === 'ar' ? 'active' : ''}" data-dvd-sub="ar">العربية</button>
            </div>
          </div>
        </div>

        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:14px;">
          ${OFFICIAL_DVD_VIDEOS.map(v => `
            <button class="btn btn-sm ${v.id === activeDvd.id ? 'btn-primary' : 'btn-outline'}" data-select-dvd="${v.id}">
              ${icon('play', 14)} ${pick(v.title, lang)}
            </button>
          `).join('')}
        </div>

        <div class="video-stage">
          <video id="officialDvdVideo" controls preload="metadata" src="${activeDvd.file}"></video>
          <div class="video-sub-overlay" id="dvdSubOverlay" style="display:${subMode === 'off' ? 'none' : 'block'};">
            <span id="dvdSubText">${subMode === 'ku' ? activeDvd.cues[0].ku : subMode === 'ar' ? activeDvd.cues[0].ar : ''}</span>
          </div>
        </div>
        <p style="margin:10px 0 0;font-size:0.82rem;color:var(--text-muted);">
          ${lang === 'ku' ? 'تێبینی: دەتوانیت تەنها کوردی سۆرانی یان تەنها عەرەبی یان بێ سەبتایتڵ هەڵبژێریت لە سەرەوەی ڤیدیۆکە.' : lang === 'ar' ? 'ملاحظة: يمكنك اختيار بدون ترجمة أو الكردية السورانية فقط أو العربية فقط من أعلى الفيديو.' : 'Subtitle control strictly allows No Subtitles, Kurdish Sorani only, or Arabic only.'}
        </p>
      </section>
    </div>
  `;

  // Mount Smartboard Player
  const mountEl = root.querySelector('#studioSmartboardMount');
  mountSmartboardPlayer(mountEl, SMARTBOARD_LESSONS[selectedSbId], {
    lang,
    subtitleMode: subMode,
    onSubtitleChange: m => actions.setSubtitleMode(m),
  });

  // Switch Smartboard lesson
  root.querySelectorAll('[data-select-sb]').forEach(btn => {
    btn.addEventListener('click', () => {
      barzanSpeech.stop();
      actions.setActiveSmartboard(btn.dataset.selectSb);
    });
  });

  // Switch DVD video
  root.querySelectorAll('[data-select-dvd]').forEach(btn => {
    btn.addEventListener('click', () => actions.setActiveDvd(btn.dataset.selectDvd));
  });

  // Switch DVD Subtitles
  root.querySelectorAll('[data-dvd-sub]').forEach(btn => {
    btn.addEventListener('click', () => actions.setSubtitleMode(btn.dataset.dvdSub));
  });

  // Sync DVD video time to exclusive subtitle cues
  const vid = root.querySelector('#officialDvdVideo');
  const subTextEl = root.querySelector('#dvdSubText');
  if (vid && subTextEl && subMode !== 'off') {
    vid.addEventListener('timeupdate', () => {
      const tSec = vid.currentTime;
      const cue = activeDvd.cues.find(c => tSec >= c.start && tSec < c.end) || activeDvd.cues[activeDvd.cues.length - 1];
      if (cue) {
        subTextEl.textContent = subMode === 'ku' ? cue.ku : cue.ar;
      }
    });
  }

  // Test Barzan Studio Voice
  const testBtn = root.querySelector('#testBarzanStudioBtn');
  if (testBtn) {
    testBtn.addEventListener('click', () => {
      barzanSpeech.speak('Dear students of Salahaddin University, welcome to RELA Verba. Today we are going to master Theme One, Education, together.');
    });
  }
}
