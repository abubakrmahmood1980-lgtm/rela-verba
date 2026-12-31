// RELA — Exact Textbook Mirror (Theme 1: Education, Pages 4–39)

import { icon } from './logo.js';
import { t, pick } from '../i18n.js';
import { LESSONS } from '../data/lessons.js';
import { AUDIO_TRACKS } from '../data/audioTracks.js';
import { VOCABULARY } from '../data/vocabulary.js';
import { SMARTBOARD_LESSONS } from '../data/smartboard.js';
import { mountSmartboardPlayer } from './smartboardPlayer.js';
import { barzanSpeech } from '../speech.js';

function highlightGlossaryWords(text) {
  const keywords = ['schedule', 'deadlines', 'sensibly', 'extracurricular', 'respect', 'permission', 'efficiently', 'opinion', 'plagiarism', 'domain', 'search engine', 'accurate', 'source', 'librarian', 'manage', 'remind', 'relax', 'participation', 'tutorials'];
  let html = text;
  keywords.forEach(kw => {
    const regex = new RegExp(`\\b(${kw})\\b`, 'gi');
    html = html.replace(regex, `<span class="vocab-clickable" data-lookup="$1" title="Click for pronunciation & 3-lang meaning">$1</span>`);
  });
  return html;
}

export function renderCoursebook(root, state, actions) {
  const lang = state.lang;
  const currentCode = state.activeLessonCode || 'Intro';
  const lessonIndex = Math.max(0, LESSONS.findIndex(l => l.code === currentCode));
  const lesson = LESSONS[lessonIndex];
  const isCompleted = state.completedLessons.includes(lesson.code);
  const lessonVocab = VOCABULARY.filter(v => v.lesson === lesson.vocabLesson).slice(0, 14);
  const linkedAudio = AUDIO_TRACKS.filter(a => lesson.audioIds.includes(a.id));

  root.innerHTML = `
    <div style="display:grid;grid-template-columns:280px minmax(0,1fr);gap:20px;align-items:start;" class="coursebook-grid">
      <!-- Exact Textbook Sequence Navigation -->
      <aside class="card" style="padding:14px;max-height:80vh;overflow-y:auto;">
        <div style="font-size:0.82rem;font-weight:800;color:var(--uk-navy);margin-bottom:10px;display:flex;align-items:center;justify-content:space-between;">
          <span>${icon('book', 15)} Theme 1: Education</span>
          <span class="pill pill-red">pp. 4–39</span>
        </div>
        <div style="display:flex;flex-direction:column;gap:5px;">
          ${LESSONS.map(l => {
            const done = state.completedLessons.includes(l.code);
            return `
              <button class="choice-btn ${l.code === lesson.code ? 'selected' : ''}" data-lesson-code="${l.code}" style="padding:8px 10px;font-size:0.8rem;justify-content:space-between;">
                <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                  <strong style="color:var(--uk-red);">${l.code}</strong> · ${pick(l.title, lang).replace(l.code + ' ', '')}
                </span>
                <span style="flex-shrink:0;font-size:0.72rem;color:${done ? 'var(--success)' : 'var(--text-muted)'};">${done ? '✓' : 'p.' + l.page.split('–')[0]}</span>
              </button>
            `;
          }).join('')}
        </div>
      </aside>

      <!-- Main Lesson Canvas -->
      <div style="display:flex;flex-direction:column;gap:20px;">
        <!-- Lesson Header -->
        <div class="card" style="border-top:5px solid var(--uk-navy);">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px;">
            <div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
                <span class="pill pill-navy">${lesson.section}</span>
                <span class="pill pill-red">Page ${lesson.page}</span>
                ${isCompleted ? `<span class="pill pill-green">${icon('check', 13)} ${t('completed', lang)}</span>` : ''}
              </div>
              <h2 style="margin:0;font-size:1.38rem;font-weight:800;">${pick(lesson.title, lang)}</h2>
              <p style="margin:4px 0 0;color:var(--text-secondary);font-size:0.92rem;">${pick(lesson.subtitle, lang)}</p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button class="btn btn-sm btn-outline" id="readLessonExplanationBtn">${icon('volume', 15)} Barzan Read</button>
              <button class="btn btn-sm ${isCompleted ? 'btn-success' : 'btn-primary'}" id="toggleCompleteBtn">
                ${icon('check', 15)} ${isCompleted ? t('completed', lang) : t('markComplete', lang)}
              </button>
            </div>
          </div>

          <!-- Comprehensive Step-by-Step Trilingual Explanation -->
          <div style="margin-top:16px;padding:15px 18px;background:var(--bg);border-radius:14px;border-inline-start:4px solid var(--uk-red);">
            <strong style="display:block;font-size:0.84rem;color:var(--uk-red);margin-bottom:6px;">
              ${lang === 'ku' ? 'ڕوونکردنەوەی هەنگاو‌بەهەنگاو و شیکاری وانەکە:' : lang === 'ar' ? 'الشرح الشامل خطوة بخطوة:' : 'Comprehensive Step-by-Step Lesson Guide:'}
            </strong>
            <p style="margin:0;font-size:0.93rem;line-height:1.75;">${pick(lesson.explanation, lang)}</p>
          </div>

          <!-- Official Teacher's Book Learning Objectives & Study Tip -->
          ${lesson.objectives ? `
            <div style="margin-top:12px;padding:14px 16px;background:var(--info-soft);border-radius:12px;border-inline-start:4px solid var(--uk-navy);">
              <strong style="display:block;font-size:0.84rem;color:var(--uk-navy);margin-bottom:6px;">
                🎯 ${lang === 'ku' ? 'ئامانجە فەرمییەکانی وانەکە (کتێبی مامۆستا):' : lang === 'ar' ? 'الأهداف التعليمية الرسمية (كتاب المدرس):' : 'Official Learning Objectives (Salahaddin University Teacher’s Book):'}
              </strong>
              <ul style="margin:0;padding-inline-start:20px;font-size:0.88rem;line-height:1.65;">
                ${pick(lesson.objectives, lang).map(obj => `<li>${obj}</li>`).join('')}
              </ul>
            </div>
          ` : ''}

          ${lesson.teacherTip ? `
            <div style="margin-top:10px;padding:13px 16px;background:var(--uk-gold-soft);border-radius:12px;border-inline-start:4px solid var(--uk-gold);font-size:0.87rem;line-height:1.65;">
              🎓 <strong>${lang === 'ku' ? 'ئامۆژگاری کتێبی مامۆستا:' : lang === 'ar' ? 'ملاحظة كتاب المدرس:' : 'Teacher’s Book Pro Tip:'}</strong> ${pick(lesson.teacherTip, lang)}
            </div>
          ` : ''}
        </div>

        <!-- Official Teacher's Book Reference Table (Irregular Verbs / Good vs Bad Teachers / Internet Safety / Pablo 16 / 5-Club Model Notes) -->
        ${lesson.referenceTable ? `
          <div class="card">
            <h3 style="margin:0 0 12px;font-size:1.03rem;font-weight:800;color:var(--uk-navy);">
              📋 ${pick(lesson.referenceTable.title, lang)}
            </h3>
            <div style="overflow-x:auto;">
              <table class="grammar-table ltr-text">
                <thead>
                  <tr>${lesson.referenceTable.headers.map(h => `<th>${h}</th>`).join('')}</tr>
                </thead>
                <tbody>
                  ${lesson.referenceTable.rows.map(row => `<tr>${row.map((cell, ci) => `<td>${ci === 0 ? `<strong>${cell}</strong>` : cell}</td>`).join('')}</tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>
        ` : ''}

        <!-- Embedded Motion-Graphics Smartboard Video Explanation -->
        <div id="lessonSmartboardContainer"></div>

        <!-- Book Map Table (Intro only) -->
        ${lesson.bookMap ? `
          <div class="card">
            <h3 style="margin:0 0 12px;font-size:1.05rem;font-weight:800;">Theme 1 Book Map (Pages 4–5)</h3>
            <div style="overflow-x:auto;">
              <table class="grammar-table ltr-text">
                <thead><tr><th>Skill</th><th>Topic</th><th>Core Skills</th><th>Grammar</th><th>Extra / Phonology</th></tr></thead>
                <tbody>
                  ${lesson.bookMap.map(r => `<tr><td><strong>${r.skill}</strong></td><td>${r.topic}</td><td>${r.skills}</td><td>${r.grammar}</td><td>${r.extra}</td></tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>
        ` : ''}

        <!-- Authentic Coursebook Photos -->
        ${lesson.photos && lesson.photos.length ? `
          <div class="card">
            <h3 style="margin:0 0 12px;font-size:1rem;font-weight:800;">
              ${lang === 'ku' ? 'وێنە ڕەسەنەکانی ناو کتێبەکە' : lang === 'ar' ? 'صور الكتاب المنهجي' : 'Textbook Illustrations & Visuals'}
            </h3>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:12px;">
              ${lesson.photos.map(src => {
                const label = src.split('/').pop().replace('.jpg', '').replace(/_/g, ' ');
                return `
                  <div style="text-align:center;">
                    <img class="book-photo" style="height:145px;" src="${src}" alt="${label}" loading="lazy" />
                    <div style="font-size:0.78rem;color:var(--text-muted);margin-top:4px;text-transform:capitalize;">${label}</div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        ` : ''}

        <!-- Interactive Greenhill Campus Map (Lesson 1.2) -->
        ${lesson.campusMap ? `
          <div class="card">
            <h3 style="margin:0 0 8px;font-size:1.05rem;font-weight:800;">
              ${lang === 'ku' ? 'نەخشەی کارلێکەری کەمپی زانکۆی گرینهیڵ (لاپەڕە ١٣) — کلیک لەسەر هەر باڵەخانەیەک بکە!' : lang === 'ar' ? 'خريطة الحرم الجامعي التفاعلية (صفحة 13) — انقر على أي مبنى!' : 'Interactive Greenhill University Campus Map (Page 13) — Click any building!'}
            </h3>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;margin-top:12px;">
              ${[
                { name: 'Library', info: 'Near the main entrance. Borrow books and do quiet secondary research.' },
                { name: 'Resource Centre', info: 'Next to the Library. Managed by Ben Hill — computers & Internet research.' },
                { name: 'Admin Block', info: 'Opposite the Library. Go here to pay course fees (Bursar Mrs Pearce).' },
                { name: 'Welfare Office', info: 'Behind the Admin Block. Go here if you have personal or academic problems.' },
                { name: 'Medical Centre', info: 'Behind the Admin Block. Visit doctors/nurses when you feel ill.' },
                { name: 'JCR & SCR', info: 'Next to Admin Block. Junior & Senior Common Rooms for staff/lecturers.' },
                { name: 'Halls A, B, C', info: 'North of campus. Halls of residence (student accommodation, Mr Bill Heel).' },
                { name: 'Students’ Union (SU)', info: 'Special hub for students: food court, clubs, laundrette, crèche!' },
                { name: 'ISS (Intl. Student Support)', info: 'Head: Tim Mills. Visa problems, cultural orientation & extra English help!' },
              ].map((b, idx) => `
                <button class="choice-btn" data-campus-info="${idx}" style="flex-direction:column;align-items:flex-start;gap:4px;">
                  <strong style="color:var(--uk-navy);">${b.name}</strong>
                  <span style="font-size:0.76rem;color:var(--text-muted);">${lang === 'ku' ? 'کلیک بکە بۆ گوێگرتن' : lang === 'ar' ? 'انقر للاستماع' : 'Tap to inspect & hear'}</span>
                </button>
              `).join('')}
            </div>
            <div id="campusInfoBanner" style="margin-top:12px;padding:12px 15px;border-radius:11px;background:var(--info-soft);font-size:0.9rem;display:none;"></div>
          </div>
        ` : ''}

        <!-- Linked Authentic Audio Tracks -->
        ${linkedAudio.length ? `
          <div class="card">
            <h3 style="margin:0 0 12px;font-size:1.02rem;font-weight:800;">
              ${icon('headphones', 17)} ${lang === 'ku' ? 'فایلە دەنگییەکانی ئەم وانەیە' : lang === 'ar' ? 'التسجيلات الصوتية لهذا الدرس' : 'Official Lesson Audio Tracks'}
            </h3>
            <div style="display:flex;flex-direction:column;gap:12px;">
              ${linkedAudio.map(tr => `
                <div class="exercise-card" style="margin-bottom:0;">
                  <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
                    <strong>${pick(tr.title, lang)}</strong>
                    <button class="btn btn-sm btn-outline" data-open-audiolab="${tr.id}">${icon('unlock', 13)} Open in Audio Lab</button>
                  </div>
                  ${tr.file
                    ? `<audio controls src="${tr.file}" style="width:100%;"></audio>`
                    : `<button class="btn btn-sm btn-crimson" data-speak-text="${tr.transcript.join(' ').replace(/"/g, '&quot;')}">${icon('volume', 14)} ${lang === 'ku' ? 'لێدان بە دەنگی بارزان (تۆماری کتێبی مامۆستا)' : lang === 'ar' ? 'تشغيل بصوت بارزان (تسجيل كتاب المدرس)' : 'Play Barzan Official Recording'}</button>`
                  }
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <!-- Everyday English 6 Dialogues -->
        ${lesson.dialogues ? `
          <div class="card">
            <h3 style="margin:0 0 12px;font-size:1.05rem;font-weight:800;">6 Everyday English Conversations (Tap to Hear!)</h3>
            <div class="grid-2">
              ${lesson.dialogues.map(d => `
                <div class="exercise-card ltr-text" style="margin-bottom:0;">
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                    <span class="pill pill-navy">Dialogue ${d.n}</span>
                    <button class="btn btn-sm btn-crimson" data-speak-text="${d.lines.join(' ').replace(/"/g, '&quot;')}">${icon('volume', 14)} Listen</button>
                  </div>
                  ${d.lines.map(line => `<div style="font-size:0.88rem;margin-bottom:4px;">${line}</div>`).join('')}
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <!-- Minimal Pairs Audio Drill (Lesson 1.8) -->
        ${lesson.minimalPairs ? `
          <div class="card">
            <h3 style="margin:0 0 10px;font-size:1.02rem;font-weight:800;">Interactive /ɪ/ vs /iː/ Minimal Pairs (Tap any word to hear!)</h3>
            <div class="grid-2 ltr-text">
              ${lesson.minimalPairs.map(([a, b]) => `
                <div style="display:flex;gap:8px;align-items:center;padding:8px 12px;background:var(--bg);border-radius:10px;">
                  <button class="btn btn-sm btn-outline" style="flex:1;" data-speak-text="${a}">${icon('volume', 13)} ${a} (/ɪ/)</button>
                  <span style="color:var(--text-muted);font-weight:800;">vs</span>
                  <button class="btn btn-sm btn-primary" style="flex:1;" data-speak-text="${b}">${icon('volume', 13)} ${b} (/iː/)</button>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <!-- Full Reading Passages with Instant Clickable Trilingual Glossary -->
        ${lesson.readingPassage ? `
          <div class="card" style="border-inline-start:5px solid var(--info);">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
              <div class="ltr-text">
                <span class="pill pill-navy">Full Textbook Article • Click Dotted Words for 3-Lang Meaning</span>
                <h3 style="margin:8px 0 4px;font-size:1.35rem;font-weight:800;color:var(--uk-navy);">${lesson.readingPassage.heading}</h3>
                <p style="margin:0;font-weight:700;color:var(--text-secondary);">${lesson.readingPassage.subheading}</p>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button class="btn btn-sm btn-primary" id="readArticleBtn">${icon('volume', 14)} ${lang === 'ku' ? 'خوێندنەوە (دەنگی بارزان)' : lang === 'ar' ? 'قراءة بصوت بارزان' : 'Barzan Read Article'}</button>
                <button class="btn btn-sm btn-outline" id="practiceReadingStudioBtn">${icon('mic', 14)} ${lang === 'ku' ? 'ڕاهێنانی خوێندنەوە (بژاردەی فێربوون)' : lang === 'ar' ? 'تدرّب على القراءة بصوتك' : 'Practice Reading Aloud'}</button>
              </div>
            </div>
            <div class="ltr-text" style="display:flex;flex-direction:column;gap:14px;">
              ${lesson.readingPassage.sections.map(sec => `
                <div style="padding:14px 16px;background:var(--bg);border-radius:12px;">
                  <strong style="display:block;color:var(--duo-teal);margin-bottom:6px;">${sec.num}. ${sec.title}</strong>
                  <p style="margin:0;line-height:1.85;font-size:1.04rem;">${highlightGlossaryWords(sec.body)}</p>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <!-- Club Posters (Portfolio) -->
        ${lesson.clubPosters ? `
          <div class="grid-3">
            ${lesson.clubPosters.map(club => `
              <div class="card" style="padding:16px;">
                <img class="book-photo" style="height:150px;margin-bottom:10px;" src="${club.img}" alt="${club.name}" loading="lazy" />
                <h4 style="margin:0 0 6px;color:var(--uk-navy);font-size:1.08rem;">${club.name}</h4>
                <div class="ltr-text" style="font-size:0.84rem;color:var(--text-secondary);display:flex;flex-direction:column;gap:4px;">
                  <div><strong>When:</strong> ${club.when}</div>
                  <div><strong>Where:</strong> ${club.where}</div>
                  <div><strong>Who:</strong> ${club.who}</div>
                  <p style="margin:6px 0 0;">${club.details}</p>
                </div>
              </div>
            `).join('')}
          </div>
        ` : ''}

        <!-- Interactive TOWER of Writing Personal Statement Builder (Lesson 1.20) -->
        ${lesson.towerBuilder ? `
          <div class="card" style="border:2px solid var(--uk-navy);">
            <h3 style="margin:0 0 8px;font-size:1.12rem;font-weight:800;">
              ${icon('sparkles', 18)} Interactive TOWER of Writing — Personal Statement Studio
            </h3>
            <p style="margin:0 0 14px;color:var(--text-secondary);font-size:0.88rem;">
              ${lang === 'ku' ? 'وتاری کەسی خۆت بنووسە و پشکنینی ڕێنووس، کاتەکان و پەرەگرافەکانی بکە (Think → Organize → Write → Edit → Rewrite)!' : lang === 'ar' ? 'اكتب بيانك الشخصي هنا وتلقَّ فحصاً فورياً للأزمنة والفقرات وفق TOWER!' : 'Compose your Personal Statement below and get instant S/G/P & tense structure feedback!'}
            </p>
            <textarea id="towerDraftArea" class="text-area ltr-text" rows="7" style="width:100%;" placeholder="My name is ... and I am 18 years old. I live in Erbil. At the moment, I am studying at Salahaddin University. I attended ... secondary school. I enjoy learning ... and I hope to become ... because ..."></textarea>
            <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px;">
              <button class="btn btn-primary btn-sm" id="checkTowerBtn">${icon('check', 15)} Edit & Check (S / G / P)</button>
              <button class="btn btn-outline btn-sm" id="readTowerBtn">${icon('volume', 15)} Hear My Statement</button>
              <button class="btn btn-ghost btn-sm" id="downloadTowerBtn">${icon('download', 15)} Export .txt</button>
            </div>
            <div id="towerFeedbackBox" style="margin-top:12px;"></div>
          </div>
        ` : ''}

        <!-- Interactive Textbook Exercises -->
        ${lesson.exercises.map((ex, exIdx) => renderExerciseHtml(ex, exIdx, lang)).join('')}

        <!-- Lesson Mini Trilingual Glossary -->
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
            <h3 style="margin:0;font-size:1rem;font-weight:800;">
              ${icon('vocab', 17)} ${lang === 'ku' ? 'فەرهەنگی کورتکراوی سێ‌زمانەی ئەم وانەیە' : lang === 'ar' ? 'القاموس الثلاثي المختصر لهذا الدرس' : 'Lesson Mini Trilingual Glossary (Tap to Hear)'}
            </h3>
            <button class="btn btn-sm btn-ghost" id="seeAllVocabBtn">${t('navVocab', lang)} →</button>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px;">
            ${lessonVocab.map(v => `
              <div style="padding:10px 12px;border-radius:11px;background:var(--bg);border:1px solid var(--border);display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
                <div>
                  <strong class="ltr-text" style="color:var(--uk-navy);">${v.word}</strong> <span style="font-size:0.74rem;color:var(--text-muted);">(${v.pos})</span>
                  <div class="rtl-text" style="font-size:0.82rem;color:var(--uk-red);font-weight:700;">${v.ku}</div>
                  <div class="rtl-text" style="font-size:0.78rem;color:var(--text-secondary);">${v.ar}</div>
                </div>
                <button class="icon-btn" style="width:32px;height:32px;flex-shrink:0;" data-speak-text="${v.word}" title="Pronounce">${icon('volume', 14)}</button>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Prev / Next Lesson Footer -->
        <div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;">
          <button class="btn btn-outline" id="prevLessonBtn" ${lessonIndex === 0 ? 'disabled' : ''}>${icon('arrowLeft', 16)} ${lessonIndex > 0 ? LESSONS[lessonIndex - 1].code : ''}</button>
          <button class="btn btn-primary" id="nextLessonBtn" ${lessonIndex === LESSONS.length - 1 ? 'disabled' : ''}>${lessonIndex < LESSONS.length - 1 ? LESSONS[lessonIndex + 1].code : ''} ${icon('arrowRight', 16)}</button>
        </div>
      </div>
    </div>
  `;

  if (window.innerWidth < 860) {
    const g = root.querySelector('.coursebook-grid');
    if (g) g.style.gridTemplateColumns = '1fr';
  }

  // Mount lesson Smartboard
  const sbContainer = root.querySelector('#lessonSmartboardContainer');
  const sbData = SMARTBOARD_LESSONS[lesson.smartboardId];
  if (sbContainer && sbData) {
    mountSmartboardPlayer(sbContainer, sbData, {
      lang,
      subtitleMode: state.subtitleMode || 'ku',
      onSubtitleChange: m => actions.setSubtitleMode(m),
    });
  }

  // Navigation bindings
  root.querySelectorAll('[data-lesson-code]').forEach(btn => {
    btn.addEventListener('click', () => {
      barzanSpeech.stop();
      actions.openLesson(btn.dataset.lessonCode);
    });
  });

  root.querySelector('#prevLessonBtn').addEventListener('click', () => {
    if (lessonIndex > 0) actions.openLesson(LESSONS[lessonIndex - 1].code);
  });
  root.querySelector('#nextLessonBtn').addEventListener('click', () => {
    if (lessonIndex < LESSONS.length - 1) actions.openLesson(LESSONS[lessonIndex + 1].code);
  });

  root.querySelector('#toggleCompleteBtn').addEventListener('click', () => actions.toggleLessonComplete(lesson.code));
  root.querySelector('#readLessonExplanationBtn').addEventListener('click', () => barzanSpeech.speak(lesson.explanation.en));
  root.querySelector('#seeAllVocabBtn').addEventListener('click', () => actions.navigate('vocabulary'));

  root.querySelectorAll('[data-open-audiolab]').forEach(btn => {
    btn.addEventListener('click', () => {
      actions.setActiveAudio(btn.dataset.openAudiolab);
      actions.navigate('audio');
    });
  });

  root.querySelectorAll('[data-speak-text]').forEach(btn => {
    btn.addEventListener('click', () => barzanSpeech.speak(btn.dataset.speakText));
  });

  root.querySelectorAll('[data-lookup]').forEach(el => {
    el.addEventListener('click', () => actions.openQuickDictionary(el.dataset.lookup));
  });

  // Campus Map click handler
  const campusData = [
    'Library: Near the main entrance. Borrow academic books and do quiet secondary research.',
    'Resource Centre: Next to the Library, managed by Ben Hill. Use computers for Internet research.',
    'Administration Block: Opposite the Library. Go here to pay university fees (Mrs Pearce, Bursar).',
    'Welfare Office: Behind the Admin Block. Visit if you have personal, housing, or study problems.',
    'Medical Centre: Behind the Admin Block. See a doctor or nurse whenever you feel ill.',
    'JCR & SCR: Junior Common Room and Senior Common Room for staff and lecturers.',
    'Halls of Residence (A, B, C): North of campus. Student accommodation managed by Mr Bill Heel.',
    'Students’ Union (SU): Special hub for students with food court, clubs, laundrette, and crèche.',
    'ISS (International Student Support): Managed by Mr Tim Mills. Helps international students with visa issues and extra English support.',
  ];
  root.querySelectorAll('[data-campus-info]').forEach(btn => {
    btn.addEventListener('click', () => {
      const text = campusData[parseInt(btn.dataset.campusInfo, 10)];
      const banner = root.querySelector('#campusInfoBanner');
      banner.style.display = 'block';
      banner.innerHTML = `<strong>${text}</strong>`;
      barzanSpeech.speak(text);
    });
  });

  // Read Article button & Practice Reading Studio button
  const readArtBtn = root.querySelector('#readArticleBtn');
  if (readArtBtn && lesson.readingPassage) {
    readArtBtn.addEventListener('click', () => {
      const full = lesson.readingPassage.heading + '. ' + lesson.readingPassage.sections.map(s => s.title + ' ' + s.body).join(' ');
      barzanSpeech.speak(full);
    });
  }
  const pracReadBtn = root.querySelector('#practiceReadingStudioBtn');
  if (pracReadBtn && lesson.readingPassage) {
    pracReadBtn.addEventListener('click', () => {
      actions.setActiveReading(lesson.code);
      actions.navigate('reading');
    });
  }

  // TOWER Builder handlers
  const checkTowerBtn = root.querySelector('#checkTowerBtn');
  if (checkTowerBtn) {
    checkTowerBtn.addEventListener('click', () => {
      const text = (root.querySelector('#towerDraftArea').value || '').trim();
      const words = text.split(/\s+/).filter(Boolean);
      const checks = [
        { ok: words.length >= 40, label: `Word count: ${words.length} (target: 40+ words)` },
        { ok: /my name|i am|i live/i.test(text), label: 'Present Simple for personal details (P1)' },
        { ok: /attended|studied|went|started|obtained/i.test(text), label: 'Past Simple for previous schooling (P3/P5)' },
        { ok: /am studying|am working|am taking/i.test(text), label: 'Present Continuous for current studies (P4/P7)' },
        { ok: /(enjoy|like|love)\s+[a-z]+ing/i.test(text) || /(want|hope)\s+to\s+/i.test(text), label: 'Correct verb pattern (enjoy + V-ing / hope to + V)' },
        { ok: !/i am like|hope becoming|want doing|enjoy to /i.test(text), label: 'No common verb-pattern errors (G)' },
      ];
      const passed = checks.filter(c => c.ok).length;
      root.querySelector('#towerFeedbackBox').innerHTML = `
        <div class="exercise-card" style="margin-bottom:0;border-color:${passed >= 5 ? 'var(--success)' : 'var(--warning)'};">
          <strong>TOWER Edit Score: ${passed} / ${checks.length}</strong>
          <ul style="margin:8px 0 0;padding-inline-start:20px;font-size:0.86rem;">
            ${checks.map(c => `<li style="color:${c.ok ? 'var(--success)' : 'var(--danger)'};">${c.ok ? '✓' : '✗'} ${c.label}</li>`).join('')}
          </ul>
        </div>
      `;
    });
    root.querySelector('#readTowerBtn').addEventListener('click', () => {
      const text = root.querySelector('#towerDraftArea').value.trim();
      if (text) barzanSpeech.speak(text);
    });
    root.querySelector('#downloadTowerBtn').addEventListener('click', () => {
      const text = root.querySelector('#towerDraftArea').value.trim() || 'My Personal Statement';
      const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'Personal_Statement_RELA.txt';
      a.click();
    });
  }

  // Bind interactive exercises
  bindExerciseEvents(root, lesson.exercises, lang, actions);
}

function renderExerciseHtml(ex, exIdx, lang) {
  if (ex.type === 'mcq') {
    return `
      <div class="card" data-ex-block="${exIdx}">
        <h3 style="margin:0 0 14px;font-size:1.02rem;font-weight:800;">${pick(ex.title, lang)}</h3>
        ${ex.items.map((item, qIdx) => `
          <div class="exercise-card">
            <div class="ltr-text" style="font-weight:700;margin-bottom:10px;">${item.q}</div>
            <div style="display:flex;flex-direction:column;gap:7px;">
              ${item.options.map((opt, oIdx) => `
                <button class="choice-btn ltr-text" data-mcq="${exIdx}-${qIdx}" data-opt="${oIdx}">${opt}</button>
              `).join('')}
            </div>
          </div>
        `).join('')}
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          <button class="btn btn-primary btn-sm" data-check-mcq="${exIdx}">${icon('check', 15)} ${t('checkAnswers', lang)}</button>
          <span data-ex-result="${exIdx}" style="font-weight:700;font-size:0.9rem;"></span>
        </div>
      </div>
    `;
  }

  if (ex.type === 'cloze') {
    return `
      <div class="card" data-ex-block="${exIdx}">
        <h3 style="margin:0 0 10px;font-size:1.02rem;font-weight:800;">${pick(ex.title, lang)}</h3>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px;">
          <span style="font-size:0.8rem;font-weight:700;color:var(--text-muted);">Word Bank:</span>
          ${ex.wordBank.map(w => `<span class="pill pill-navy ltr-text">${w}</span>`).join('')}
        </div>
        <div class="ltr-text" style="display:flex;flex-direction:column;gap:10px;margin-bottom:14px;">
          ${ex.items.map((item, qIdx) => `
            <div style="padding:10px 12px;background:var(--bg);border-radius:10px;line-height:2;">
              ${item.before}
              <input type="text" class="exercise-input" style="width:155px;padding:4px 10px;margin:0 4px;" data-cloze="${exIdx}-${qIdx}" placeholder="..." />
              ${item.after}
              <span data-cloze-hint="${exIdx}-${qIdx}" style="font-size:0.8rem;font-weight:700;margin-left:6px;"></span>
            </div>
          `).join('')}
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <button class="btn btn-primary btn-sm" data-check-cloze="${exIdx}">${icon('check', 15)} ${t('checkAnswers', lang)}</button>
          <button class="btn btn-ghost btn-sm" data-fill-cloze="${exIdx}">${t('showAnswers', lang)}</button>
          <span data-ex-result="${exIdx}" style="font-weight:700;font-size:0.9rem;"></span>
        </div>
      </div>
    `;
  }

  if (ex.type === 'match') {
    const shuffledRights = [...ex.pairs.map(p => p.right)].sort();
    return `
      <div class="card" data-ex-block="${exIdx}">
        <h3 style="margin:0 0 12px;font-size:1.02rem;font-weight:800;">${pick(ex.title, lang)}</h3>
        <div class="ltr-text" style="display:flex;flex-direction:column;gap:10px;margin-bottom:14px;">
          ${ex.pairs.map((p, qIdx) => `
            <div style="display:grid;grid-template-columns:1fr 1.3fr;gap:10px;align-items:center;padding:10px 12px;background:var(--bg);border-radius:10px;">
              <strong>${p.left}</strong>
              <select class="select-input" data-match="${exIdx}-${qIdx}">
                <option value="">-- Choose match --</option>
                ${shuffledRights.map(r => `<option value="${r.replace(/"/g, '&quot;')}">${r}</option>`).join('')}
              </select>
            </div>
          `).join('')}
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <button class="btn btn-primary btn-sm" data-check-match="${exIdx}">${icon('check', 15)} ${t('checkAnswers', lang)}</button>
          <button class="btn btn-ghost btn-sm" data-fill-match="${exIdx}">${t('showAnswers', lang)}</button>
          <span data-ex-result="${exIdx}" style="font-weight:700;font-size:0.9rem;"></span>
        </div>
      </div>
    `;
  }
  return '';
}

function bindExerciseEvents(root, exercises, lang, actions) {
  const mcqSelections = {};

  root.querySelectorAll('[data-mcq]').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.mcq;
      mcqSelections[key] = parseInt(btn.dataset.opt, 10);
      root.querySelectorAll(`[data-mcq="${key}"]`).forEach(b => b.classList.remove('selected', 'correct', 'wrong'));
      btn.classList.add('selected');
    });
  });

  root.querySelectorAll('[data-check-mcq]').forEach(btn => {
    btn.addEventListener('click', () => {
      const exIdx = parseInt(btn.dataset.checkMcq, 10);
      const ex = exercises[exIdx];
      let score = 0;
      ex.items.forEach((item, qIdx) => {
        const key = `${exIdx}-${qIdx}`;
        const chosen = mcqSelections[key];
        root.querySelectorAll(`[data-mcq="${key}"]`).forEach((b, i) => {
          b.classList.remove('correct', 'wrong');
          if (i === item.answer) b.classList.add('correct');
          else if (i === chosen) b.classList.add('wrong');
        });
        if (chosen === item.answer) score++;
      });
      const res = root.querySelector(`[data-ex-result="${exIdx}"]`);
      res.style.color = score === ex.items.length ? 'var(--success)' : 'var(--uk-navy)';
      res.textContent = `Score: ${score} / ${ex.items.length}`;
      actions.addXp(score * 5);
    });
  });

  root.querySelectorAll('[data-check-cloze]').forEach(btn => {
    btn.addEventListener('click', () => {
      const exIdx = parseInt(btn.dataset.checkCloze, 10);
      const ex = exercises[exIdx];
      let score = 0;
      ex.items.forEach((item, qIdx) => {
        const inp = root.querySelector(`[data-cloze="${exIdx}-${qIdx}"]`);
        const hint = root.querySelector(`[data-cloze-hint="${exIdx}-${qIdx}"]`);
        const val = (inp.value || '').trim().toLowerCase();
        const ok = val === item.answer.toLowerCase();
        inp.style.borderColor = ok ? 'var(--success)' : 'var(--danger)';
        hint.style.color = ok ? 'var(--success)' : 'var(--danger)';
        hint.textContent = ok ? '✓' : `→ ${item.answer}`;
        if (ok) score++;
      });
      const res = root.querySelector(`[data-ex-result="${exIdx}"]`);
      res.textContent = `Score: ${score} / ${ex.items.length}`;
      actions.addXp(score * 5);
    });
  });

  root.querySelectorAll('[data-fill-cloze]').forEach(btn => {
    btn.addEventListener('click', () => {
      const exIdx = parseInt(btn.dataset.fillCloze, 10);
      exercises[exIdx].items.forEach((item, qIdx) => {
        const inp = root.querySelector(`[data-cloze="${exIdx}-${qIdx}"]`);
        inp.value = item.answer;
        inp.style.borderColor = 'var(--success)';
      });
    });
  });

  root.querySelectorAll('[data-check-match]').forEach(btn => {
    btn.addEventListener('click', () => {
      const exIdx = parseInt(btn.dataset.checkMatch, 10);
      const ex = exercises[exIdx];
      let score = 0;
      ex.pairs.forEach((p, qIdx) => {
        const sel = root.querySelector(`[data-match="${exIdx}-${qIdx}"]`);
        const ok = sel.value === p.right;
        sel.style.borderColor = ok ? 'var(--success)' : 'var(--danger)';
        if (ok) score++;
      });
      const res = root.querySelector(`[data-ex-result="${exIdx}"]`);
      res.textContent = `Matched: ${score} / ${ex.pairs.length}`;
      actions.addXp(score * 5);
    });
  });

  root.querySelectorAll('[data-fill-match]').forEach(btn => {
    btn.addEventListener('click', () => {
      const exIdx = parseInt(btn.dataset.fillMatch, 10);
      exercises[exIdx].pairs.forEach((p, qIdx) => {
        const sel = root.querySelector(`[data-match="${exIdx}-${qIdx}"]`);
        sel.value = p.right;
        sel.style.borderColor = 'var(--success)';
      });
    });
  });
}
