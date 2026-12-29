// RELA / Verba — Salahaddin University Student Dashboard

import { icon, renderRelaLogo } from './logo.js';
import { t, UI_STRINGS } from '../i18n.js';
import { LESSONS } from '../data/lessons.js';
import { VOCABULARY } from '../data/vocabulary.js';
import { AUDIO_TRACKS } from '../data/audioTracks.js';

export function renderDashboard(root, state, actions) {
  const lang = state.lang;
  const completedCount = state.completedLessons.length;
  const totalLessons = LESSONS.length;
  const progressPct = Math.round((completedCount / totalLessons) * 100);
  const masteredCards = Object.values(state.flashcardStatus || {}).filter(v => v === 'mastered').length;
  const bestExam = state.examHistory.length ? Math.max(...state.examHistory.map(e => e.total)) : null;
  const colleges = UI_STRINGS.colleges[lang] || UI_STRINGS.colleges.en;

  const sections = [
    { name: 'Listening', label: { en: "Listening: Freshers' Week", ku: 'گوێگرتن: هەفتەی قۆناغی یەکەم', ar: 'الاستماع: أسبوع المستجدين' }, codes: ['1.1', '1.2', '1.3', '1.4', '1.5'], color: '#012169' },
    { name: 'Speaking', label: { en: 'Speaking: Systems of Education', ku: 'قسەکردن: سیستەمەکانی خوێندن', ar: 'المحادثة: أنظمة التعليم' }, codes: ['1.6', '1.7', 'EE', '1.8', '1.9', '1.10'], color: '#C8102E' },
    { name: 'Reading', label: { en: 'Reading: Living & Working at University', ku: 'خوێندنەوە: ژیان و کار لە زانکۆ', ar: 'القراءة: العيش والعمل في الجامعة' }, codes: ['1.11', '1.12', '1.13', '1.14', '1.15', 'KQ'], color: '#1d4ed8' },
    { name: 'Writing', label: { en: 'Writing: A Personal Statement', ku: 'نووسین: وتاری کەسی (Personal Statement)', ar: 'الكتابة: البيان الشخصي' }, codes: ['1.16', '1.17', '1.18', '1.19', '1.20', 'PF'], color: '#0f9d58' },
  ];

  root.innerHTML = `
    <div class="hero-banner">
      <div class="hero-content">
        <div style="max-width:650px;">
          <div class="hero-badge">
            ${icon('award', 15)} ${t('appTagline', lang)}
          </div>
          <h1>
            ${lang === 'ku' ? 'بەخێربێیت بۆ RELA / Verba' : lang === 'ar' ? 'مرحباً بك في RELA / Verba' : 'Welcome to RELA / Verba'}
          </h1>
          <p>
            ${lang === 'ku'
              ? 'پلاتفۆرمی زیرەکی فێربوونی ئینگلیزی گشتی (یەکەی ١: پەروەردە) تایبەت بە قوتابیانی قۆناغی یەکەمی سەرجەم کۆلێژ و بەشەکانی زانکۆی سەلاحەدین — بە سێ زمان، سمارت بۆرد، دەنگی بارزان، تۆماری دەنگ، و تاقیکردنەوەی گشتگیر.'
              : lang === 'ar'
              ? 'المنصة التفاعلية الذكية للغة الإنجليزية العامة (الوحدة ١: التعليم) لطلبة المرحلة الأولى في جميع كليات جامعة صلاح الدين — بثلاث لغات، سبورة ذكية، صوت بارزان، تسجيل صوتي، واختبارات متعددة.'
              : 'Your complete interactive trilingual companion for General English (Theme 1: Education) at Salahaddin University-Erbil — with Motion-Graphics Smartboards, Barzan Voice Narration, Official Audio/DVD, Voice Recorder & Multi-Version Assessments.'}
          </p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px;">
            <button class="btn btn-crimson btn-lg" id="dashStartCourse">${icon('book', 18)} ${lang === 'ku' ? 'دەستپێکردنی وانەکان' : lang === 'ar' ? 'ابدأ الدروس الآن' : 'Start Theme 1 Coursebook'}</button>
            <button class="btn btn-lg" style="background:rgba(255,255,255,0.16);color:#fff;border:1px solid rgba(255,255,255,0.32);" id="dashSmartboard">${icon('video', 18)} ${t('navSmartboard', lang)}</button>
            <button class="btn btn-lg" style="background:rgba(255,255,255,0.16);color:#fff;border:1px solid rgba(255,255,255,0.32);" id="dashExam">${icon('award', 18)} ${t('navAssessments', lang)}</button>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;align-items:center;gap:10px;background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.22);padding:18px 24px;border-radius:20px;backdrop-filter:blur(8px);">
          ${renderRelaLogo(84)}
          <div style="text-align:center;">
            <div style="font-size:1.4rem;font-weight:800;">${progressPct}%</div>
            <div style="font-size:0.78rem;color:rgba(255,255,255,0.8);">${t('overallProgress', lang)}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Student Profile Card (Salahaddin University College Selector) -->
    <div class="card" style="margin-bottom:22px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:14px;">
      <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
        <span class="pill pill-navy">${icon('star', 14)} ${lang === 'ku' ? 'پڕۆفایلی قوتابی' : lang === 'ar' ? 'ملف الطالب' : 'Student Profile'}</span>
        <input id="studentNameInput" class="exercise-input" style="min-width:190px;" value="${state.studentName || ''}" placeholder="${lang === 'ku' ? 'ناوی سیانیت بنووسە...' : lang === 'ar' ? 'اكتب اسمك الكامل...' : 'Enter your full name...'}" />
        <select id="collegeSelect" class="select-input" style="min-width:230px;">
          ${colleges.map((c, idx) => `<option value="${idx}" ${state.collegeIdx === idx ? 'selected' : ''}>${c}</option>`).join('')}
        </select>
      </div>
      <div style="display:flex;align-items:center;gap:12px;">
        <span class="pill pill-gold">XP: ${state.xp || 0}</span>
        <span class="pill pill-green">${completedCount}/${totalLessons} ${lang === 'ku' ? 'وانە' : lang === 'ar' ? 'دروس' : 'Lessons'}</span>
      </div>
    </div>

    <!-- Key Metric Cards -->
    <div class="grid-4" style="margin-bottom:24px;">
      <div class="card card-hover" style="cursor:pointer;" data-go="coursebook">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <span class="pill pill-navy">${icon('book', 14)} Theme 1</span>
          <strong style="font-size:1.35rem;color:var(--uk-navy);">${completedCount}/${totalLessons}</strong>
        </div>
        <div style="font-weight:700;font-size:0.95rem;">${t('navCoursebook', lang)}</div>
        <div style="font-size:0.8rem;color:var(--text-muted);margin-top:4px;">${lang === 'ku' ? 'هاوتای تەواوی کتێبەکە (١.١ تا پۆرتفۆلیۆ)' : lang === 'ar' ? 'مطابق تماماً للكتاب (1.1 حتى ملف الإنجاز)' : '100% aligned with pages 4–39'}</div>
      </div>

      <div class="card card-hover" style="cursor:pointer;" data-go="audio">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <span class="pill pill-red">${icon('headphones', 14)} Audio</span>
          <strong style="font-size:1.35rem;color:var(--uk-red);">${AUDIO_TRACKS.length}</strong>
        </div>
        <div style="font-weight:700;font-size:0.95rem;">${t('navAudio', lang)}</div>
        <div style="font-size:0.8rem;color:var(--text-muted);margin-top:4px;">${lang === 'ku' ? 'تراکی ڕەسەن + کۆنترۆڵی خێرایی + Transcript' : lang === 'ar' ? 'مسارات أصلية + سرعة + نص مساعد' : 'Real MP3s + Speed + Smart Transcript'}</div>
      </div>

      <div class="card card-hover" style="cursor:pointer;" data-go="flashcards">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <span class="pill pill-gold">${icon('cards', 14)} Vocab</span>
          <strong style="font-size:1.35rem;color:var(--warning);">${masteredCards}/${VOCABULARY.length}</strong>
        </div>
        <div style="font-weight:700;font-size:0.95rem;">${t('navFlashcards', lang)}</div>
        <div style="font-size:0.8rem;color:var(--text-muted);margin-top:4px;">${lang === 'ku' ? '١٤٧ وشەی یەکەی ١ بە دەنگ و ٣ زمان' : lang === 'ar' ? '١٤٧ كلمة بالصوت و٣ لغات' : '147 words with audio & 3-lang cards'}</div>
      </div>

      <div class="card card-hover" style="cursor:pointer;" data-go="assessments">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <span class="pill pill-green">${icon('award', 14)} Exams</span>
          <strong style="font-size:1.35rem;color:var(--success);">${bestExam !== null ? bestExam + '%' : '—'}</strong>
        </div>
        <div style="font-weight:700;font-size:0.95rem;">${t('navAssessments', lang)}</div>
        <div style="font-size:0.8rem;color:var(--text-muted);margin-top:4px;">${lang === 'ku' ? '٣ ڤێرژنی جیاواز • ٤ کارامەیی • دەرچوون ٦٠٪' : lang === 'ar' ? '٣ نماذج مختلفة • ٤ مهارات • النجاح 60%' : 'Versions A, B, C • 4 Skills • Pass 60%'}</div>
      </div>
    </div>

    <!-- 4-Skill Textbook Roadmap -->
    <h3 style="margin:0 0 14px;font-size:1.15rem;font-weight:800;">
      ${lang === 'ku' ? 'دابەشکاری چوار کارامەییەکەی یەکەی ١ (Education)' : lang === 'ar' ? 'خريطة المهارات الأربع في الوحدة ١ (التعليم)' : 'Theme 1: Four-Skill Roadmap (Education)'}
    </h3>
    <div class="grid-2" style="margin-bottom:24px;">
      ${sections.map(sec => {
        const done = sec.codes.filter(c => state.completedLessons.includes(c)).length;
        const pct = Math.round((done / sec.codes.length) * 100);
        return `
          <div class="card card-hover" style="border-inline-start:5px solid ${sec.color};">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <strong style="font-size:1.02rem;">${sec.label[lang] || sec.label.en}</strong>
              <span class="pill pill-navy">${done}/${sec.codes.length}</span>
            </div>
            <div style="height:8px;background:var(--bg-subtle);border-radius:999px;overflow:hidden;margin-bottom:12px;">
              <div style="width:${pct}%;height:100%;background:${sec.color};border-radius:999px;"></div>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              ${sec.codes.map(code => {
                const isDone = state.completedLessons.includes(code);
                return `<button class="btn btn-sm ${isDone ? 'btn-success' : 'btn-ghost'}" data-open-lesson="${code}">${code}${isDone ? ' ✓' : ''}</button>`;
              }).join('')}
            </div>
          </div>
        `;
      }).join('')}
    </div>

    <!-- Visual Campus Showcase from Real Book Images -->
    <div class="card">
      <h3 style="margin:0 0 12px;font-size:1.08rem;font-weight:800;">
        ${lang === 'ku' ? 'دیمەنەکانی کتێبی یەکەی ١ (زانکۆی سەلاحەدین & گرینهیڵ)' : lang === 'ar' ? 'صور المنهج من الوحدة الأولى' : 'Theme 1 Visual Gallery (From Coursebook)'}
      </h3>
      <div class="grid-4">
        <img class="book-photo" src="./media/images/intro_graduates.jpg" alt="Graduates" loading="lazy" />
        <img class="book-photo" src="./media/images/university_building.jpg" alt="University Campus" loading="lazy" />
        <img class="book-photo" src="./media/images/library_students.jpg" alt="Library Research" loading="lazy" />
        <img class="book-photo" src="./media/images/drama_play.jpg" alt="Drama Club" loading="lazy" />
      </div>
    </div>
  `;

  root.querySelector('#dashStartCourse').addEventListener('click', () => actions.navigate('coursebook'));
  root.querySelector('#dashSmartboard').addEventListener('click', () => actions.navigate('smartboard'));
  root.querySelector('#dashExam').addEventListener('click', () => actions.navigate('assessments'));

  root.querySelectorAll('[data-go]').forEach(el => {
    el.addEventListener('click', () => actions.navigate(el.dataset.go));
  });
  root.querySelectorAll('[data-open-lesson]').forEach(btn => {
    btn.addEventListener('click', () => actions.openLesson(btn.dataset.openLesson));
  });

  root.querySelector('#studentNameInput').addEventListener('input', e => actions.setStudentProfile({ studentName: e.target.value }));
  root.querySelector('#collegeSelect').addEventListener('change', e => actions.setStudentProfile({ collegeIdx: parseInt(e.target.value, 10) }));
}
