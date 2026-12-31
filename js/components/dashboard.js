// RELA — Duolingo × Linguaskill Student Dashboard (Salahaddin University-Erbil)
// Direct one-click link to every topic's dedicated page + distinct vivid color per topic + clicked highlight!

import { icon, renderRelaLogo } from './logo.js';
import { t, UI_STRINGS } from '../i18n.js';
import { LESSONS } from '../data/lessons.js';
import { VOCABULARY } from '../data/vocabulary.js';
import { AUDIO_TRACKS } from '../data/audioTracks.js';
import { GRAMMAR_MODULES } from '../data/grammar.js';

export function renderDashboard(root, state, actions) {
  const lang = state.lang;
  const completedCount = state.completedLessons.length;
  const totalLessons = LESSONS.length;
  const progressPct = Math.round((completedCount / totalLessons) * 100);
  const masteredCards = Object.values(state.flashcardStatus || {}).filter(v => v === 'mastered').length;
  const bestExam = state.examHistory.length ? Math.max(...state.examHistory.map(e => e.total)) : null;
  const colleges = UI_STRINGS.colleges[lang] || UI_STRINGS.colleges.en;
  const lastClicked = state.lastClickedTile || '';

  // Every topic directly links to its own dedicated page with its own signature Duolingo/Linguaskill color!
  const topicTiles = [
    {
      id: 'reading',
      route: 'reading',
      iconName: 'book',
      color: '#58CC02',
      dark: '#46A302',
      bg: 'rgba(88, 204, 2, 0.11)',
      badge: 'READ',
      stat: '3',
      title: { en: 'Reading & Read-Aloud', ku: 'خوێندنەوە و ڕاهێنانی خوێندنەوە', ar: 'القراءة والتدرب عليها' },
      desc: { en: 'Learn to read with Barzan voice + Read Aloud', ku: 'فێربوونی خوێندنەوە + ڕستە بە ڕستە + تۆماری خوێندنەوە', ar: 'تعلّم القراءة بصوت بارزان + التدرب جملة بجملة' },
    },
    {
      id: 'coursebook',
      route: 'coursebook',
      iconName: 'book',
      color: '#00A896',
      dark: '#00796B',
      bg: 'rgba(0, 168, 150, 0.11)',
      badge: 'BOOK',
      stat: `${completedCount}/${totalLessons}`,
      title: { en: 'Theme 1 Coursebook', ku: 'کتێبی یەکەی ١ (هاوتای کتێب)', ar: 'الكتاب المنهجي - الوحدة ١' },
      desc: { en: 'All 23 lessons + Teacher’s Book notes', ku: 'هەموو ٢٣ وانە + ڕێنمایی کتێبی مامۆستا', ar: 'جميع الدروس الـ ٢٣ + كتاب المدرس' },
    },
    {
      id: 'smartboard',
      route: 'smartboard',
      iconName: 'video',
      color: '#1CB0F6',
      dark: '#118AB2',
      bg: 'rgba(28, 176, 246, 0.11)',
      badge: 'MOTION',
      stat: '5+2',
      title: { en: 'Smartboard & Videos', ku: 'سمارت بۆرد و ڤیدیۆکانی کتێب', ar: 'السبورة الذكية وفيديوهات الكتاب' },
      desc: { en: 'Motion subtitles side-by-side + Video Quizzes', ku: 'شەرحی جوڵاوی ڕستە بە ڕستە + تاقیکردنەوەی ڤیدیۆ', ar: 'شرح متحرك جملة بجملة + اختبارات الفيديو' },
    },
    {
      id: 'audio',
      route: 'audio',
      iconName: 'headphones',
      color: '#A560E8',
      dark: '#7C3AED',
      bg: 'rgba(165, 96, 232, 0.11)',
      badge: 'AUDIO',
      stat: `${AUDIO_TRACKS.length}`,
      title: { en: 'Audio & Listening Lab', ku: 'بەشی دەنگ و گوێگرتن', ar: 'مختبر الصوتيات والاستماع' },
      desc: { en: 'One-click dedicated page for each track', ku: 'کلیک بکە بۆ پەڕەی تایبەتی هەر تۆمارێک', ar: 'صفحة مخصصة بنقرة واحدة لكل مسار صوتي' },
    },
    {
      id: 'grammar',
      route: 'grammar',
      iconName: 'grammar',
      color: '#FF9600',
      dark: '#D97706',
      bg: 'rgba(255, 150, 0, 0.11)',
      badge: 'RULES',
      stat: `${GRAMMAR_MODULES.length}`,
      title: { en: 'Simple Grammar Hub', ku: 'ڕێزمان بە شێوەیەکی سادە', ar: 'القواعد بأسلوب مبسط' },
      desc: { en: 'Syntactic roles + 6 pillars + 3-tier drills', ku: 'بنەمای ڕستەسازی + ٦ یاسای سەرەکی + ڕاهێنان', ar: 'بنية الجملة + ٦ ركائز + تدريبات متدرجة' },
    },
    {
      id: 'vocabulary',
      route: 'vocabulary',
      iconName: 'vocab',
      color: '#FF4B4B',
      dark: '#DC2626',
      bg: 'rgba(255, 75, 75, 0.11)',
      badge: '147',
      stat: `${VOCABULARY.length}`,
      title: { en: 'Vocabulary & Sound', ku: 'فەرهەنگ و خوێندنەوەی وشەکان', ar: 'المفردات والنطق الصوتي' },
      desc: { en: 'All 147 words in Barzan’s voice + 3 langs', ku: '١٤٧ وشە بە دەنگی بارزان + کوردی/عەرەبی', ar: '١٤٧ كلمة بصوت بارزان مع الأمثلة' },
    },
    {
      id: 'speaking',
      route: 'speaking',
      iconName: 'mic',
      color: '#EC4899',
      dark: '#BE185D',
      bg: 'rgba(236, 72, 153, 0.11)',
      badge: 'REC',
      stat: '8',
      title: { en: 'Speaking & Recorder', ku: 'قسەکردن و تۆماری دەنگ', ar: 'المحادثة وتسجيل الصوت' },
      desc: { en: 'Record voice + compare + Presentation Rubric', ku: 'تۆماری دەنگی خۆت + بەراورد + پێوەری وتار', ar: 'سجّل صوتك وقارنه + معيار التقييم' },
    },
    {
      id: 'flashcards',
      route: 'flashcards',
      iconName: 'cards',
      color: '#F59E0B',
      dark: '#B45309',
      bg: 'rgba(245, 158, 11, 0.11)',
      badge: 'CARDS',
      stat: `${masteredCards}/${VOCABULARY.length}`,
      title: { en: '3D Flashcards', ku: 'کارتی فێربوون (Flashcards)', ar: 'بطاقات التعلم التفاعلية' },
      desc: { en: 'Spaced repetition with Barzan voice examples', ku: 'پێداچوونەوەی خێرا بە دەنگ و ڕستەی نموونە', ar: 'مراجعة ذكية بالصوت والأمثلة' },
    },
    {
      id: 'extra',
      route: 'extra',
      iconName: 'dumbbell',
      color: '#6366F1',
      dark: '#4338CA',
      bg: 'rgba(99, 102, 241, 0.11)',
      badge: 'DRILL',
      stat: '4',
      title: { en: 'Extra Practice', ku: 'ڕاهێنانی زیادە (Extra Practice)', ar: 'تمارين إضافية للمراجعة' },
      desc: { en: 'Extra unit drills before your exams', ku: 'کۆمەڵە ڕاهێنانی زیادە پێش تاقیکردنەوە', ar: 'تدريبات إضافية لترسيخ المعلومات' },
    },
    {
      id: 'assessments',
      route: 'assessments',
      iconName: 'award',
      color: '#10B981',
      dark: '#047857',
      bg: 'rgba(16, 185, 129, 0.11)',
      badge: '60%+',
      stat: bestExam !== null ? bestExam + '%' : 'A/B/C',
      title: { en: 'Assessments (100%)', ku: 'تاقیکردنەوە گشتگیرەکان (١٠٠٪)', ar: 'الاختبارات الشاملة (100%)' },
      desc: { en: '3 Versions • 4 Skills • Pass mark 60%', ku: '٣ ڤێرژن • ٤ کارامەیی • دەرچوون ٦٠٪', ar: '٣ نماذج • ٤ مهارات • النجاح 60%' },
    },
  ];

  // Put Reading right at the front alongside Listening, Speaking, Writing
  const sections = [
    { name: 'Reading', route: 'reading', label: { en: 'Reading: Living & Working at University', ku: 'خوێندنەوە: ژیان و کار لە زانکۆ', ar: 'القراءة: العيش والعمل في الجامعة' }, codes: ['1.11', '1.12', '1.13', '1.14', '1.15', 'KQ'], color: '#58CC02' },
    { name: 'Listening', route: 'audio', label: { en: "Listening: Freshers' Week", ku: 'گوێگرتن: هەفتەی قۆناغی یەکەم', ar: 'الاستماع: أسبوع المستجدين' }, codes: ['1.1', '1.2', '1.3', '1.4', '1.5'], color: '#1CB0F6' },
    { name: 'Speaking', route: 'speaking', label: { en: 'Speaking: Systems of Education', ku: 'قسەکردن: سیستەمەکانی خوێندن', ar: 'المحادثة: أنظمة التعليم' }, codes: ['1.6', '1.7', 'EE', '1.8', '1.9', '1.10'], color: '#A560E8' },
    { name: 'Writing', route: 'coursebook', label: { en: 'Writing: A Personal Statement', ku: 'نووسین: وتاری کەسی (Personal Statement)', ar: 'الكتابة: البيان الشخصي' }, codes: ['1.16', '1.17', '1.18', '1.19', '1.20', 'PF'], color: '#FF9600' },
  ];

  root.innerHTML = `
    <div class="hero-banner">
      <div class="hero-content">
        <div style="max-width:660px;">
          <div class="hero-badge">
            ${icon('award', 15)} ${t('appTagline', lang)}
          </div>
          <h1>
            ${lang === 'ku' ? 'بەخێربێیت بۆ RELA' : lang === 'ar' ? 'مرحباً بك في RELA' : 'Welcome to RELA'}
          </h1>
          <p>
            ${lang === 'ku'
              ? 'پلاتفۆرمی زیرەکی فێربوونی ئینگلیزی گشتی (یەکەی ١: پەروەردە) بۆ قوتابیانی قۆناغی یەکەمی زانکۆی سەلاحەدین — خوێندنەوە، سمارت بۆردی جوڵاو، دەنگی ڕاستەقینەی بارزان، ڤیدیۆ، تۆماری دەنگ و تاقیکردنەوە.'
              : lang === 'ar'
              ? 'المنصة التفاعلية الذكية للغة الإنجليزية العامة (الوحدة ١: التعليم) لطلبة جامعة صلاح الدين — القراءة، السبورة الذكية المتحركة، صوت بارزان الأصلي، الفيديو والاختبارات.'
              : 'Your modern Duolingo × Linguaskill companion for General English (Theme 1: Education) at Salahaddin University-Erbil — with Guided Reading, Motion-Subtitle Smartboards, Barzan OmniVoice & Full Assessments.'}
          </p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px;">
            <button class="btn btn-primary btn-lg" id="dashStartReading">${icon('book', 18)} ${t('navReading', lang)}</button>
            <button class="btn btn-lg" style="background:rgba(255,255,255,0.18);color:#fff;border:2px solid rgba(255,255,255,0.38);" id="dashSmartboard">${icon('video', 18)} ${t('navSmartboard', lang)}</button>
            <button class="btn btn-lg" style="background:rgba(255,255,255,0.18);color:#fff;border:2px solid rgba(255,255,255,0.38);" id="dashStartCourse">${icon('sparkles', 18)} ${t('navCoursebook', lang)}</button>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;align-items:center;gap:10px;background:rgba(255,255,255,0.14);border:2px solid rgba(255,255,255,0.28);padding:18px 24px;border-radius:22px;backdrop-filter:blur(8px);">
          ${renderRelaLogo(84)}
          <div style="text-align:center;">
            <div style="font-size:1.5rem;font-weight:800;">${progressPct}%</div>
            <div style="font-size:0.82rem;color:rgba(255,255,255,0.9);">${t('overallProgress', lang)}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Student Profile Card -->
    <div class="card" style="margin-bottom:22px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:14px;">
      <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
        <span class="pill pill-green">${icon('star', 14)} ${lang === 'ku' ? 'پڕۆفایلی قوتابی' : lang === 'ar' ? 'ملف الطالب' : 'Student Profile'}</span>
        <input id="studentNameInput" class="exercise-input" style="min-width:190px;" value="${state.studentName || ''}" placeholder="${lang === 'ku' ? 'ناوی سیانیت بنووسە...' : lang === 'ar' ? 'اكتب اسمك الكامل...' : 'Enter your full name...'}" />
        <select id="collegeSelect" class="select-input" style="min-width:230px;">
          ${colleges.map((c, idx) => `<option value="${idx}" ${state.collegeIdx === idx ? 'selected' : ''}>${c}</option>`).join('')}
        </select>
      </div>
      <div style="display:flex;align-items:center;gap:10px;">
        <span class="pill pill-gold">⚡ XP: ${state.xp || 0}</span>
        <span class="pill pill-green">✓ ${completedCount}/${totalLessons} ${lang === 'ku' ? 'وانە' : lang === 'ar' ? 'دروس' : 'Lessons'}</span>
      </div>
    </div>

    <!-- All Topics Grid: Every Card Directly Links to Its Dedicated Page + Vivid Distinct Click Color -->
    <h3 style="margin:0 0 14px;font-size:1.22rem;font-weight:800;">
      ${lang === 'ku' ? 'هەموو بەشەکانی پرۆگرام — کلیک لەسەر هەر بابەتێک بکە بۆ کردنەوەی پەڕەی تایبەتی خۆی' : lang === 'ar' ? 'جميع أقسام التطبيق — انقر على أي قسم لفتح صفحته المخصصة' : 'All Learning Topics — Tap Any Card to Open Its Dedicated Page'}
    </h3>
    <div class="dash-tiles-grid" style="margin-bottom:26px;">
      ${topicTiles.map(tile => {
        const isLast = lastClicked === tile.id;
        return `
          <button
            class="dash-tile ${isLast ? 'clicked-tile' : ''}"
            data-tile-id="${tile.id}"
            data-go="${tile.route}"
            style="--tile-color:${tile.color};--tile-dark:${tile.dark};--tile-bg:${tile.bg};"
          >
            <div style="display:flex;justify-content:space-between;align-items:center;width:100%;margin-bottom:10px;">
              <span class="dash-tile-badge">${icon(tile.iconName, 16)} ${tile.badge}</span>
              <strong class="dash-tile-stat">${tile.stat}</strong>
            </div>
            <div class="dash-tile-title">${tile.title[lang] || tile.title.en}</div>
            <div class="dash-tile-desc">${tile.desc[lang] || tile.desc.en}</div>
          </button>
        `;
      }).join('')}
    </div>

    <!-- 4-Skill Textbook Roadmap (Reading First!) -->
    <h3 style="margin:0 0 14px;font-size:1.22rem;font-weight:800;">
      ${lang === 'ku' ? 'دابەشکاری چوار کارامەییەکەی یەکەی ١ (Education)' : lang === 'ar' ? 'خريطة المهارات الأربع في الوحدة ١ (التعليم)' : 'Theme 1: Four-Skill Direct Roadmap (Education)'}
    </h3>
    <div class="grid-2" style="margin-bottom:24px;">
      ${sections.map(sec => {
        const done = sec.codes.filter(c => state.completedLessons.includes(c)).length;
        const pct = Math.round((done / sec.codes.length) * 100);
        return `
          <div class="card card-hover" style="border-inline-start:6px solid ${sec.color};">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
              <strong style="font-size:1.08rem;cursor:pointer;color:var(--text);" data-go="${sec.route}">${sec.label[lang] || sec.label.en}</strong>
              <span class="pill" style="background:${sec.color}22;color:${sec.color};font-weight:800;">${done}/${sec.codes.length}</span>
            </div>
            <div style="height:9px;background:var(--bg-subtle);border-radius:999px;overflow:hidden;margin-bottom:12px;">
              <div style="width:${pct}%;height:100%;background:${sec.color};border-radius:999px;transition:width 0.4s;"></div>
            </div>
            <div style="display:flex;gap:7px;flex-wrap:wrap;">
              ${sec.codes.map(code => {
                const isDone = state.completedLessons.includes(code);
                return `<button class="btn btn-sm ${isDone ? 'btn-success' : 'btn-ghost'}" data-open-lesson="${code}">${code}${isDone ? ' ✓' : ''}</button>`;
              }).join('')}
            </div>
          </div>
        `;
      }).join('')}
    </div>

    <!-- Visual Campus Showcase -->
    <div class="card">
      <h3 style="margin:0 0 12px;font-size:1.12rem;font-weight:800;">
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

  root.querySelector('#dashStartReading').addEventListener('click', () => {
    actions.setLastClickedTile('reading');
    actions.navigate('reading');
  });
  root.querySelector('#dashStartCourse').addEventListener('click', () => {
    actions.setLastClickedTile('coursebook');
    actions.navigate('coursebook');
  });
  root.querySelector('#dashSmartboard').addEventListener('click', () => {
    actions.setLastClickedTile('smartboard');
    actions.navigate('smartboard');
  });

  root.querySelectorAll('.dash-tile').forEach(btn => {
    btn.addEventListener('click', () => {
      // Visually flash distinct vivid topic color immediately before opening its dedicated page!
      root.querySelectorAll('.dash-tile').forEach(b => b.classList.remove('clicked-tile'));
      btn.classList.add('clicked-tile');
      actions.setLastClickedTile(btn.dataset.tileId);
      const dest = btn.dataset.go;
      setTimeout(() => actions.navigate(dest), 160);
    });
  });

  root.querySelectorAll('[data-go]:not(.dash-tile)').forEach(el => {
    el.addEventListener('click', () => actions.navigate(el.dataset.go));
  });
  root.querySelectorAll('[data-open-lesson]').forEach(btn => {
    btn.addEventListener('click', () => actions.openLesson(btn.dataset.openLesson));
  });

  root.querySelector('#studentNameInput').addEventListener('input', e => actions.setStudentProfile({ studentName: e.target.value }));
  root.querySelector('#collegeSelect').addEventListener('change', e => actions.setStudentProfile({ collegeIdx: parseInt(e.target.value, 10) }));
}
