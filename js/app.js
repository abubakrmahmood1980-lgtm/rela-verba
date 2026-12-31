// RELA — Main SPA Shell, Router, State Persistence & Floating Quick 3-Language Dictionary

import { renderRelaLogo, icon } from './components/logo.js';
import { t } from './i18n.js';
import { VOCABULARY } from './data/vocabulary.js';
import { LESSONS } from './data/lessons.js';
import { barzanSpeech } from './speech.js';
import { ambientMusic } from './ambientMusic.js';

import { renderDashboard } from './components/dashboard.js';
import { renderReadingHub } from './components/readingHub.js';
import { renderCoursebook } from './components/coursebook.js';
import { renderSmartboardStudio } from './components/videoCinema.js';
import { renderAudioLab } from './components/audioLab.js';
import { renderGrammarHub } from './components/grammarHub.js';
import { renderVocabularyHub } from './components/vocabularyHub.js';
import { renderSpeakingStudio } from './components/speakingStudio.js';
import { renderFlashcards } from './components/flashcards.js';
import { renderExtraPractice } from './components/extraPracticeView.js';
import { renderAssessmentCenter } from './components/assessmentCenter.js';

const STORAGE_KEY = 'rela_su_state_v2';
const VALID_ACTIVATION_CODES = ['1234'];

const defaultState = {
  authenticated: false,
  lang: 'en', // 'en' | 'ku' | 'ar'
  theme: 'light',
  fontSize: 'md',
  route: 'dashboard',
  subtitleMode: 'ku', // strictly 'off' | 'ku' | 'ar'
  studentName: '',
  activationCode: '',
  collegeIdx: 0,
  xp: 0,
  activeLessonCode: 'Intro',
  activeReadingCode: '1.12',
  activeSmartboardId: 'listening-intro',
  activeDvdId: 'dvd-1',
  activeAudioId: null,
  activeGrammarId: 'g-syntax-core',
  vocabFilter: 'all',
  speakingCategory: 'all',
  activeSpeakingId: 'sp-campus-1',
  flashcardDeck: 'all',
  activeExtraId: 'ep-listening',
  ambientMusicEnabled: true,
  lastClickedTile: '',
  completedLessons: [],
  unlockedTranscripts: [],
  bookmarkedVocab: [],
  flashcardStatus: {},
  examHistory: [],
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultState };
    return { ...defaultState, ...JSON.parse(raw) };
  } catch {
    return { ...defaultState };
  }
}

const state = loadState();
let sidebarOpen = false;
let quickDictQuery = null;
let deferredInstallPrompt = null;
let installBannerDismissed = false;

window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  deferredInstallPrompt = e;
  renderApp();
});

const isStandaloneMode = () =>
  window.matchMedia('(display-mode: standalone)').matches ||
  window.navigator.standalone === true ||
  location.hostname === 'rela-verba.local' ||
  new URLSearchParams(location.search).get('mode') === 'mobile-win';

const isIOSDevice = () => /iphone|ipad|ipod/i.test(navigator.userAgent);

function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
}

function showToast(msg) {
  document.querySelectorAll('.toast').forEach(el => el.remove());
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 3200);
}

const actions = {
  navigate(route) {
    barzanSpeech.stop();
    if (route === 'audio' && state.route !== 'audio') {
      // Entering Audio Lab opens the clean one-click directory screen first
      state.activeAudioId = null;
    }
    state.route = route;
    sidebarOpen = false;
    saveState();
    renderApp();
    ambientMusic.playPageChime(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },
  toggleAmbientMusic() {
    state.ambientMusicEnabled = state.ambientMusicEnabled === false ? true : false;
    ambientMusic.setEnabled(state.ambientMusicEnabled);
    saveState();
    renderApp();
    if (state.ambientMusicEnabled) ambientMusic.playPageChime(state.route);
    showToast(state.ambientMusicEnabled ? t('ambientMusicOn', state.lang) : t('ambientMusicOff', state.lang));
  },
  setLastClickedTile(id) {
    state.lastClickedTile = id;
    saveState();
  },
  setActiveReading(code) {
    state.activeReadingCode = code;
    saveState();
  },
  setLang(lang) {
    state.lang = lang;
    saveState();
    renderApp();
  },
  toggleTheme() {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    saveState();
    applyDocumentPrefs();
    renderApp();
  },
  cycleFontSize() {
    const order = ['sm', 'md', 'lg'];
    state.fontSize = order[(order.indexOf(state.fontSize) + 1) % order.length];
    saveState();
    applyDocumentPrefs();
    showToast(`Font size: ${state.fontSize.toUpperCase()}`);
  },
  setSubtitleMode(mode) {
    state.subtitleMode = mode; // 'off' | 'ku' | 'ar'
    saveState();
    renderApp();
  },
  setStudentProfile(patch) {
    Object.assign(state, patch);
    saveState();
  },
  openLesson(code) {
    barzanSpeech.stop();
    state.activeLessonCode = code;
    state.route = 'coursebook';
    sidebarOpen = false;
    saveState();
    renderApp();
    ambientMusic.playPageChime('coursebook');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },
  toggleLessonComplete(code) {
    if (state.completedLessons.includes(code)) {
      state.completedLessons = state.completedLessons.filter(c => c !== code);
    } else {
      state.completedLessons = [...state.completedLessons, code];
      state.xp += 25;
      showToast('+25 XP — Lesson Completed!');
    }
    saveState();
    renderApp();
  },
  setActiveSmartboard(id) {
    state.activeSmartboardId = id;
    saveState();
    renderApp();
  },
  setActiveDvd(id) {
    state.activeDvdId = id;
    saveState();
    renderApp();
  },
  setActiveAudio(id) {
    state.activeAudioId = id;
    saveState();
    renderApp();
  },
  unlockTranscript(id) {
    if (!state.unlockedTranscripts.includes(id)) {
      state.unlockedTranscripts = [...state.unlockedTranscripts, id];
      state.xp += 15;
      saveState();
      showToast('+15 XP — Transcript Unlocked!');
      renderApp();
    }
  },
  setActiveGrammar(id) {
    state.activeGrammarId = id;
    saveState();
    renderApp();
  },
  setVocabFilter(f) {
    state.vocabFilter = f;
    saveState();
  },
  toggleBookmarkVocab(id) {
    if (state.bookmarkedVocab.includes(id)) {
      state.bookmarkedVocab = state.bookmarkedVocab.filter(v => v !== id);
    } else {
      state.bookmarkedVocab = [...state.bookmarkedVocab, id];
    }
    saveState();
  },
  setSpeakingFilter(cat, taskId) {
    state.speakingCategory = cat;
    state.activeSpeakingId = taskId;
    saveState();
  },
  setFlashcardStatus(id, status) {
    state.flashcardStatus[id] = status;
    if (status === 'mastered') state.xp += 5;
    saveState();
  },
  setFlashcardDeck(deck) {
    state.flashcardDeck = deck;
    saveState();
  },
  setActiveExtra(id) {
    state.activeExtraId = id;
    saveState();
    renderApp();
  },
  recordExamResult(result) {
    state.examHistory = [...state.examHistory, result];
    if (result.passed) state.xp += 100;
    saveState();
  },
  addXp(pts) {
    if (pts > 0) {
      state.xp += pts;
      saveState();
    }
  },
  openQuickDictionary(initialQuery = '') {
    quickDictQuery = initialQuery;
    renderQuickDictModal();
  },
  toast: showToast,
};

function applyDocumentPrefs() {
  const isRtl = state.lang === 'ku' || state.lang === 'ar';
  document.documentElement.lang = state.lang;
  document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
  document.body.dataset.theme = state.theme;
  document.body.dataset.font = state.fontSize;
}

const NAV_GROUPS = [
  {
    labelKey: 'navCore',
    items: [
      { id: 'dashboard', key: 'navDashboard', icon: 'home' },
      { id: 'reading', key: 'navReading', icon: 'book', badge: 'READ' },
      { id: 'coursebook', key: 'navCoursebook', icon: 'book', badge: '23' },
      { id: 'smartboard', key: 'navSmartboard', icon: 'video', badge: 'HD' },
    ],
  },
  {
    labelKey: 'navSkills',
    items: [
      { id: 'audio', key: 'navAudio', icon: 'headphones', badge: '23' },
      { id: 'grammar', key: 'navGrammar', icon: 'grammar', badge: '7' },
      { id: 'vocabulary', key: 'navVocab', icon: 'vocab', badge: '147' },
      { id: 'speaking', key: 'navSpeaking', icon: 'mic', badge: 'REC' },
    ],
  },
  {
    labelKey: 'navExam',
    items: [
      { id: 'flashcards', key: 'navFlashcards', icon: 'cards' },
      { id: 'extra', key: 'navExtra', icon: 'dumbbell' },
      { id: 'assessments', key: 'navAssessments', icon: 'award', badge: 'A/B/C' },
    ],
  },
];

function renderWelcomeScreen(appEl) {
  const lang = state.lang;
  let errorMsg = '';

  function drawWelcome() {
    appEl.innerHTML = `
      <div class="uk-ribbon"></div>
      <div class="welcome-screen">
        <div class="welcome-lang-bar">
          <div class="lang-switcher" role="group" aria-label="Language Switcher" style="background:rgba(255,255,255,0.14);border-color:rgba(255,255,255,0.25);">
            <button class="lang-btn ${lang === 'en' ? 'active' : ''}" style="${lang !== 'en' ? 'color:#fff;' : ''}" data-w-lang="en">EN</button>
            <button class="lang-btn ${lang === 'ku' ? 'active' : ''}" style="${lang !== 'ku' ? 'color:#fff;' : ''}" data-w-lang="ku">کوردی</button>
            <button class="lang-btn ${lang === 'ar' ? 'active' : ''}" style="${lang !== 'ar' ? 'color:#fff;' : ''}" data-w-lang="ar">عربي</button>
          </div>
        </div>

        <div class="welcome-card">
          <div class="welcome-logo-wrap">
            <div class="welcome-logo-badge">${renderRelaLogo(104)}</div>
            <h1 class="welcome-app-name">RELA</h1>
            <div class="welcome-word">Welcome</div>
            <p style="margin:2px 0 0;font-size:0.82rem;color:var(--text-muted);">${t('appTagline', lang)}</p>
          </div>

          <form class="welcome-form" id="welcomeLoginForm" autocomplete="off">
            <div class="welcome-field">
              <label for="welcomeUserName">User Name</label>
              <input
                id="welcomeUserName"
                type="text"
                value="${state.studentName || ''}"
                placeholder="${lang === 'ku' ? 'ناوەکەت بنووسە...' : lang === 'ar' ? 'أدخل اسم المستخدم...' : 'Enter your User Name...'}"
                required
              />
            </div>

            <div class="welcome-field">
              <label for="welcomeActivationCode">Activation Code</label>
              <input
                id="welcomeActivationCode"
                type="password"
                inputmode="numeric"
                value="${state.activationCode || ''}"
                placeholder="${lang === 'ku' ? 'کۆدی چالاککردن (تاقیکردنەوە: 1234)' : lang === 'ar' ? 'رمز التفعيل (التجريبي: 1234)' : 'Enter Activation Code (Test: 1234)'}"
                required
              />
            </div>

            ${errorMsg ? `<div class="welcome-error">${errorMsg}</div>` : ''}

            <button type="submit" class="btn btn-crimson btn-lg" style="width:100%;margin-top:4px;">
              ${icon('arrowRight', 18)}
              ${lang === 'ku' ? 'چوونەژوورەوە' : lang === 'ar' ? 'تسجيل الدخول' : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    `;

    appEl.querySelectorAll('[data-w-lang]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.lang = btn.dataset.wLang;
        saveState();
        applyDocumentPrefs();
        renderWelcomeScreen(appEl);
      });
    });

    appEl.querySelector('#welcomeLoginForm').addEventListener('submit', e => {
      e.preventDefault();
      const userName = (appEl.querySelector('#welcomeUserName').value || '').trim();
      const code = (appEl.querySelector('#welcomeActivationCode').value || '').trim();

      if (!userName) {
        errorMsg = lang === 'ku' ? 'تکایە ناوی بەکارهێنەر (User Name) بنووسە.' : lang === 'ar' ? 'يرجى إدخال اسم المستخدم.' : 'Please enter your User Name.';
        drawWelcome();
        return;
      }
      if (!VALID_ACTIVATION_CODES.includes(code)) {
        errorMsg = lang === 'ku' ? 'کۆدی چالاککردن هەڵەیە! بۆ قۆناغی تاقیکردنەوە ژمارە 1234 بەکاربهێنە.' : lang === 'ar' ? 'رمز التفعيل غير صحيح! استخدم 1234 لمرحلة التجربة.' : 'Invalid Activation Code! Use 1234 during the testing phase.';
        drawWelcome();
        return;
      }

      state.studentName = userName;
      state.activationCode = code;
      state.authenticated = true;
      state.route = 'dashboard';
      saveState();
      renderApp();
      ambientMusic.playPageChime('dashboard');
    });
  }

  drawWelcome();
}

function renderApp() {
  applyDocumentPrefs();
  const lang = state.lang;
  const appEl = document.getElementById('app');

  if (!state.authenticated) {
    renderWelcomeScreen(appEl);
    return;
  }

  const progressPct = Math.round((state.completedLessons.length / LESSONS.length) * 100);

  const activeNavMeta = NAV_GROUPS.flatMap(g => g.items).find(i => i.id === state.route) || NAV_GROUPS[0].items[0];

  appEl.innerHTML = `
    <div class="uk-ribbon"></div>
    <div class="sidebar-overlay ${sidebarOpen ? 'open' : ''}" id="sidebarOverlay"></div>
    <div class="app-shell">
      <aside class="sidebar ${sidebarOpen ? 'open' : ''}">
        <div class="sidebar-brand">
          ${renderRelaLogo(46)}
          <div class="sidebar-brand-text">
            <h1>RELA</h1>
            <p>${lang === 'ku' ? 'زانکۆی سەلاحەدین - قۆناغی یەکەم' : lang === 'ar' ? 'جامعة صلاح الدين - المرحلة ١' : 'Salahaddin University • Year 1'}</p>
          </div>
        </div>

        <nav class="sidebar-nav">
          ${NAV_GROUPS.map(group => `
            <div class="nav-section-label">${t(group.labelKey, lang)}</div>
            ${group.items.map(item => `
              <button class="nav-item ${state.route === item.id ? 'active' : ''}" data-nav="${item.id}">
                ${icon(item.icon, 18)}
                <span>${t(item.key, lang)}</span>
                ${item.badge ? `<span class="nav-badge">${item.badge}</span>` : ''}
              </button>
            `).join('')}
          `).join('')}
        </nav>

        <div class="sidebar-footer">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span>${t('overallProgress', lang)}</span>
            <strong>${progressPct}%</strong>
          </div>
          <div class="sidebar-progress-bar">
            <div class="sidebar-progress-fill" style="width:${progressPct}%;"></div>
          </div>
          <button class="btn btn-sm" id="logoutBtn" style="width:100%;margin-top:10px;background:rgba(255,255,255,0.12);color:#fff;font-size:0.78rem;">
            ${lang === 'ku' ? 'چوونەدەرەوە' : lang === 'ar' ? 'تسجيل الخروج' : 'Sign Out'} (${state.studentName || 'Student'})
          </button>
        </div>
      </aside>

      <div class="main-area">
        <header class="topbar">
          <div class="topbar-left">
            <button class="mobile-menu-btn" id="mobileMenuBtn" aria-label="Menu">${icon('menu', 20)}</button>
            <div class="topbar-title-group">
              <h2>${t(activeNavMeta.key, lang)}</h2>
              <span>${t('appTagline', lang)}</span>
            </div>
          </div>

          <div class="topbar-actions">
            <div class="lang-switcher" role="group" aria-label="Language Switcher">
              <button class="lang-btn ${lang === 'en' ? 'active' : ''}" data-set-lang="en">EN</button>
              <button class="lang-btn ${lang === 'ku' ? 'active' : ''}" data-set-lang="ku">کوردی</button>
              <button class="lang-btn ${lang === 'ar' ? 'active' : ''}" data-set-lang="ar">عربي</button>
            </div>
            <button class="icon-btn" id="ambientMusicBtn" title="${state.ambientMusicEnabled !== false ? t('ambientMusicOn', lang) : t('ambientMusicOff', lang)}" style="font-size:1rem;${state.ambientMusicEnabled !== false ? 'border-color:var(--duo-green);color:var(--duo-green-dark);background:var(--duo-green-soft);' : 'opacity:0.55;'}">🎵</button>
            <button class="icon-btn" id="quickDictBtn" title="${t('quickDictionary', lang)}">${icon('search', 18)}</button>
            <button class="icon-btn" id="fontSizeBtn" title="Font Size" style="font-weight:800;font-size:0.86rem;">Aa</button>
            <button class="icon-btn" id="themeToggleBtn" title="Toggle Dark/Light Mode">${state.theme === 'dark' ? icon('sun', 18) : icon('moon', 18)}</button>
          </div>
        </header>

        <main class="page-content" id="pageContent"></main>
      </div>
    </div>
  `;

  // Inject Smart iOS Safari ("Add to Home Screen") / Android Install & APK Banner when running in browser
  const pageRoot = appEl.querySelector('#pageContent');
  if (!isStandaloneMode() && !installBannerDismissed) {
    const ios = isIOSDevice();
    const apkUrl = 'https://github.com/abubakrmahmood1980-lgtm/rela-verba/releases/latest/download/RELA-Android.apk';
    const banner = document.createElement('div');
    banner.className = 'install-banner';
    banner.innerHTML = `
      <div style="display:flex;align-items:center;gap:12px;flex:1;min-width:220px;">
        <img src="./icons/icon-192.png" alt="RELA" style="width:42px;height:42px;border-radius:10px;border:1.5px solid #fff;" />
        <div>
          <strong style="display:block;font-size:0.94rem;">
            ${ios
              ? (lang === 'ku' ? 'دابەزاندنی RELA بۆ ئایفۆن و ئایپاد (iOS)' : lang === 'ar' ? 'ثبّت RELA على آيفون وآيباد (iOS)' : 'Install RELA on iPhone & iPad (iOS)')
              : (lang === 'ku' ? 'ئەپڵیکەیشنی مۆبایل بۆ ئەندرۆید و ئایفۆن (ئۆفلاین)' : lang === 'ar' ? 'تطبيق الهاتف لأندرويد وآيفون (أوفلاين)' : 'Install RELA Mobile App (Android & iOS)')}
          </strong>
          <span style="font-size:0.8rem;opacity:0.9;">
            ${ios
              ? (lang === 'ku' ? 'لە خوارەوەی سەفاری کلیک لە Share (⎋) بکە ← پاشان Add to Home Screen (➕) هەڵبژێرە.' : lang === 'ar' ? 'في متصفح سفاري اضغط على زر المشاركة (⎋) ثم اختر «إضافة إلى الشاشة الرئيسية» (➕).' : 'In Safari, tap Share (⎋) below → then choose “Add to Home Screen” (➕) for full offline app mode!')
              : (lang === 'ku' ? 'بۆ ئایفۆن لە Safari → Add to Home Screen | بۆ ئەندرۆید دەتوانیت ڕاستەوخۆ APK دابەزێنیت یان Install بکەیت.' : lang === 'ar' ? 'لآيفون: افتح في Safari ثم Add to Home Screen | لأندرويد: حمّل ملف APK أو اضغط تثبيت.' : 'iPhone: Safari → Add to Home Screen • Android: Install PWA or download the native APK!')}
          </span>
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
        ${deferredInstallPrompt ? `<button class="btn btn-sm btn-crimson" id="pwaInstallBtn">${icon('download', 14)} ${lang === 'ku' ? 'دابەزاندن (Install)' : lang === 'ar' ? 'تثبيت التطبيق' : 'Install App'}</button>` : ''}
        ${!ios ? `<a class="btn btn-sm" style="background:rgba(255,255,255,0.18);color:#fff;border:1px solid rgba(255,255,255,0.35);" href="${apkUrl}" target="_blank" rel="noopener">${icon('download', 14)} Android APK</a>` : ''}
        <button class="icon-btn" style="background:rgba(255,255,255,0.14);border-color:rgba(255,255,255,0.25);color:#fff;width:32px;height:32px;" id="dismissInstallBanner" title="Close">${icon('x', 15)}</button>
      </div>
    `;
    pageRoot.before(banner);
    const pwaBtn = banner.querySelector('#pwaInstallBtn');
    if (pwaBtn) {
      pwaBtn.addEventListener('click', async () => {
        if (!deferredInstallPrompt) return;
        deferredInstallPrompt.prompt();
        await deferredInstallPrompt.userChoice;
        deferredInstallPrompt = null;
        renderApp();
      });
    }
    banner.querySelector('#dismissInstallBanner').addEventListener('click', () => {
      installBannerDismissed = true;
      banner.remove();
    });
  }

  // Bind shell events
  appEl.querySelectorAll('[data-nav]').forEach(btn => {
    btn.addEventListener('click', () => actions.navigate(btn.dataset.nav));
  });
  appEl.querySelectorAll('[data-set-lang]').forEach(btn => {
    btn.addEventListener('click', () => actions.setLang(btn.dataset.setLang));
  });
  appEl.querySelector('#themeToggleBtn').addEventListener('click', () => actions.toggleTheme());
  appEl.querySelector('#logoutBtn').addEventListener('click', () => {
    barzanSpeech.stop();
    state.authenticated = false;
    saveState();
    renderApp();
  });
  appEl.querySelector('#ambientMusicBtn').addEventListener('click', () => actions.toggleAmbientMusic());
  appEl.querySelector('#fontSizeBtn').addEventListener('click', () => actions.cycleFontSize());
  appEl.querySelector('#quickDictBtn').addEventListener('click', () => actions.openQuickDictionary(''));

  appEl.querySelector('#mobileMenuBtn').addEventListener('click', () => {
    sidebarOpen = !sidebarOpen;
    renderApp();
  });
  appEl.querySelector('#sidebarOverlay').addEventListener('click', () => {
    sidebarOpen = false;
    renderApp();
  });

  // Sync ambient music preference
  ambientMusic.setEnabled(state.ambientMusicEnabled !== false);

  // Render active page
  switch (state.route) {
    case 'dashboard': renderDashboard(pageRoot, state, actions); break;
    case 'reading': renderReadingHub(pageRoot, state, actions); break;
    case 'coursebook': renderCoursebook(pageRoot, state, actions); break;
    case 'smartboard': renderSmartboardStudio(pageRoot, state, actions); break;
    case 'audio': renderAudioLab(pageRoot, state, actions); break;
    case 'grammar': renderGrammarHub(pageRoot, state, actions); break;
    case 'vocabulary': renderVocabularyHub(pageRoot, state, actions); break;
    case 'speaking': renderSpeakingStudio(pageRoot, state, actions); break;
    case 'flashcards': renderFlashcards(pageRoot, state, actions); break;
    case 'extra': renderExtraPractice(pageRoot, state, actions); break;
    case 'assessments': renderAssessmentCenter(pageRoot, state, actions); break;
    default: renderDashboard(pageRoot, state, actions);
  }
}

function renderQuickDictModal() {
  document.querySelectorAll('#quickDictModal').forEach(el => el.remove());
  if (quickDictQuery === null) return;

  const lang = state.lang;
  const modal = document.createElement('div');
  modal.id = 'quickDictModal';
  modal.className = 'modal-backdrop';
  modal.innerHTML = `
    <div class="modal-card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <h3 style="margin:0;font-size:1.1rem;font-weight:800;">${icon('search', 18)} ${t('quickDictionary', lang)}</h3>
        <button class="icon-btn" id="closeQuickDictBtn">${icon('x', 18)}</button>
      </div>
      <input id="quickDictInput" class="exercise-input" style="width:100%;margin-bottom:14px;" value="${quickDictQuery}" placeholder="${t('searchWords', lang)}" autofocus />
      <div id="quickDictResults" style="display:flex;flex-direction:column;gap:10px;"></div>
    </div>
  `;
  document.body.appendChild(modal);

  function updateResults(q) {
    const clean = (q || '').trim().toLowerCase();
    const list = clean
      ? VOCABULARY.filter(v => v.word.toLowerCase().includes(clean) || v.ku.toLowerCase().includes(clean) || v.ar.toLowerCase().includes(clean) || v.en.toLowerCase().includes(clean)).slice(0, 12)
      : VOCABULARY.slice(0, 8);
    const box = modal.querySelector('#quickDictResults');
    if (!list.length) {
      box.innerHTML = `<div style="text-align:center;color:var(--text-muted);padding:18px;">No matching words in Theme 1.</div>`;
      return;
    }
    box.innerHTML = list.map(v => `
      <div class="exercise-card" style="margin-bottom:0;display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
        <div>
          <strong class="ltr-text" style="color:var(--uk-navy);font-size:1.02rem;">${v.word}</strong>
          <span style="font-size:0.78rem;color:var(--text-muted);">(${v.pos}) ${v.ipa}</span>
          <div style="font-size:0.84rem;margin:4px 0;">${v.en}</div>
          <div class="rtl-text" style="font-size:0.86rem;color:var(--uk-red);font-weight:700;">کوردی: ${v.ku}</div>
          <div class="rtl-text" style="font-size:0.84rem;color:var(--text-secondary);">العربية: ${v.ar}</div>
        </div>
        <button class="icon-btn" data-qd-speak="${v.word}">${icon('volume', 16)}</button>
      </div>
    `).join('');
    box.querySelectorAll('[data-qd-speak]').forEach(btn => {
      btn.addEventListener('click', () => barzanSpeech.speakWord(btn.dataset.qdSpeak));
    });
  }

  modal.querySelector('#quickDictInput').addEventListener('input', e => updateResults(e.target.value));
  modal.querySelector('#closeQuickDictBtn').addEventListener('click', () => { quickDictQuery = null; modal.remove(); });
  modal.addEventListener('click', e => { if (e.target === modal) { quickDictQuery = null; modal.remove(); } });

  updateResults(quickDictQuery);
}

// Boot the App
renderApp();
