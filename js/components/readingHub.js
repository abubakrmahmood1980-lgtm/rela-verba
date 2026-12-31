// RELA — Dedicated Reading & Guided Read-Aloud Hub (Theme 1: Education)
// Helps students learn to READ English fluently with:
// 1) Barzan Listen & Follow Mode (with speed control + live section highlight)
// 2) Sentence-by-Sentence Reading Trainer (tap words for 3-lang dictionary!)
// 3) Student Read-Aloud Voice Recorder + Fluency & Word-Accuracy Feedback!

import { icon } from './logo.js';
import { t, pick } from '../i18n.js';
import { LESSONS } from '../data/lessons.js';
import { barzanSpeech, StudentVoiceRecorder, evaluateSpeakingAttempt } from '../speech.js';

const readingRecorder = new StudentVoiceRecorder();

function highlightReadingWords(text) {
  const keywords = [
    'schedule', 'deadlines', 'sensibly', 'extracurricular', 'respect', 'permission',
    'efficiently', 'opinion', 'plagiarism', 'domain', 'search engine', 'accurate',
    'source', 'librarian', 'manage', 'remind', 'relax', 'participation', 'tutorials',
    'qualifications', 'primary', 'secondary', 'college', 'degree', 'research', 'assignments',
  ];
  let html = text;
  keywords.forEach(kw => {
    const regex = new RegExp(`\\b(${kw})\\b`, 'gi');
    html = html.replace(regex, `<span class="vocab-clickable" data-lookup="$1" title="Click for 3-lang meaning & Barzan voice">$1</span>`);
  });
  return html;
}

export function renderReadingHub(root, state, actions) {
  const lang = state.lang;
  const readingLessons = LESSONS.filter(l => l.readingPassage);
  let activeCode = state.activeReadingCode || (readingLessons[0] && readingLessons[0].code) || '1.12';
  let readSpeed = 0.95;
  let guidedMode = 'read'; // 'read' | 'sentence' | 'readAloud'
  let isRecording = false;
  let liveTranscript = '';
  let lastEval = null;
  let activeSectionIdx = 0;

  function draw() {
    const lesson = readingLessons.find(l => l.code === activeCode) || readingLessons[0];
    const passage = lesson.readingPassage;
    const activeSec = passage.sections[activeSectionIdx] || passage.sections[0];
    const fullArticleText = passage.heading + '. ' + passage.sections.map(s => s.title + ' ' + s.body).join(' ');

    root.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:20px;">
        <!-- Header Banner -->
        <div class="card" style="border-top:5px solid var(--duo-green);background:linear-gradient(135deg, var(--surface) 0%, var(--duo-green-soft) 100%);">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px;">
            <div>
              <span class="pill pill-green">${icon('book', 14)} ${lang === 'ku' ? 'بەشی تایبەتی خوێندنەوە (Reading Studio)' : lang === 'ar' ? 'قسم القراءة والتدرب على القراءة' : 'Dedicated Reading & Fluency Studio'}</span>
              <h2 style="margin:8px 0 4px;font-size:1.4rem;font-weight:800;">
                ${lang === 'ku' ? 'فێربوونی خوێندنەوەی دەقەکانی کتێبی یەکەی ١' : lang === 'ar' ? 'تعلّم قراءة نصوص الوحدة الأولى بطلاقة' : 'Master Theme 1 Academic Reading & Read-Aloud Fluency'}
              </h2>
              <p style="margin:0;font-size:0.95rem;color:var(--text-secondary);">
                ${lang === 'ku' ? 'گوێ لە خوێندنەوەی مامۆستا بارزان بگرە، ڕستە بە ڕستە بڕۆ پێشەوە، کلیک لەسەر وشە گرنگەکان بکە، یان بە دەنگی خۆت بیخوێنەرەوە و هەڵسەنگاندن وەربگرە!' : lang === 'ar' ? 'استمع لقراءة الأستاذ بارزان، تدرب جملة بجملة، انقر على الكلمات لمعانيها الثلاثية، أو اقرأ بصوتك العالي لتحصل على تقييم فوري!' : 'Listen & follow with Barzan’s voice, practice sentence-by-sentence, tap highlighted words for instant 3-language definitions, or record yourself reading aloud!'}
              </p>
            </div>
            <button class="btn btn-outline btn-sm" id="openFullLessonBtn">${icon('arrowRight', 15)} ${lang === 'ku' ? `بڕۆ وانەی ${lesson.code}` : lang === 'ar' ? `افتح الدرس ${lesson.code}` : `Open Lesson ${lesson.code}`}</button>
          </div>
        </div>

        <!-- Reading Article Selector Cards -->
        <div class="grid-3">
          ${readingLessons.map((rl, idx) => {
            const colors = ['#58CC02', '#00A896', '#1CB0F6'];
            const c = colors[idx % colors.length];
            const isActive = rl.code === lesson.code;
            return `
              <button class="card card-hover" data-read-code="${rl.code}" style="text-align:start;cursor:pointer;border:2.5px solid ${isActive ? c : 'var(--border)'};background:${isActive ? 'var(--surface-elevated)' : 'var(--surface)'};box-shadow:${isActive ? `0 8px 22px ${c}33` : 'var(--shadow-sm)'};">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                  <span class="pill" style="background:${c}22;color:${c};font-weight:800;">Lesson ${rl.code} • p.${rl.page}</span>
                  ${isActive ? `<span style="color:${c};font-weight:800;">●</span>` : ''}
                </div>
                <strong style="display:block;font-size:1.04rem;color:var(--text);margin-bottom:4px;">${rl.readingPassage.heading}</strong>
                <span style="font-size:0.85rem;color:var(--text-muted);">${rl.readingPassage.sections.length} ${lang === 'ku' ? 'بەش' : lang === 'ar' ? 'أقسام' : 'Sections'}</span>
              </button>
            `;
          }).join('')}
        </div>

        <!-- Interactive Reading Practice Mode Selector -->
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:16px;">
            <div class="tab-bar" style="margin-bottom:0;border-bottom:none;padding-bottom:0;">
              <button class="tab-btn ${guidedMode === 'read' ? 'active' : ''}" data-rmode="read">${icon('volume', 16)} ${t('readingModeListen', lang)}</button>
              <button class="tab-btn ${guidedMode === 'sentence' ? 'active' : ''}" data-rmode="sentence">${icon('book', 16)} ${lang === 'ku' ? 'ڕستە بە ڕستە بخوێنەرەوە' : lang === 'ar' ? 'تدريب جملة بجملة' : 'Sentence-by-Sentence Trainer'}</button>
              <button class="tab-btn ${guidedMode === 'readAloud' ? 'active' : ''}" data-rmode="readAloud">${icon('mic', 16)} ${t('readingModePractice', lang)}</button>
            </div>
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <span style="font-size:0.82rem;color:var(--text-muted);font-weight:700;">${lang === 'ku' ? 'خێرایی:' : lang === 'ar' ? 'السرعة:' : 'Speed:'}</span>
              ${[0.75, 0.95, 1.15].map(sp => `
                <button class="btn btn-sm ${Math.abs(readSpeed - sp) < 0.02 ? 'btn-primary' : 'btn-ghost'}" data-rspeed="${sp}">${sp === 0.95 ? '1x' : sp + 'x'}</button>
              `).join('')}
            </div>
          </div>

          ${guidedMode === 'read' ? `
            <!-- MODE 1: Full Passage + Barzan Read-Aloud & Clickable 3-Lang Glossary -->
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:16px;padding:14px 16px;background:var(--bg);border-radius:14px;">
              <div class="ltr-text">
                <h3 style="margin:0 0 4px;font-size:1.32rem;font-weight:800;color:var(--uk-navy);">${passage.heading}</h3>
                <p style="margin:0;color:var(--text-secondary);font-size:0.95rem;">${passage.subheading}</p>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button class="btn btn-primary" id="playFullPassageBtn">${icon('play', 16)} ${lang === 'ku' ? 'خوێندنەوەی تەواو (دەنگی بارزان)' : lang === 'ar' ? 'قراءة النص كاملاً (صوت بارزان)' : 'Barzan Read Full Article'}</button>
                <button class="btn btn-outline btn-sm" id="stopReadingBtn">${icon('stop', 15)} ${lang === 'ku' ? 'وەستاندن' : lang === 'ar' ? 'إيقاف' : 'Stop'}</button>
              </div>
            </div>

            <div class="ltr-text" style="display:flex;flex-direction:column;gap:14px;">
              ${passage.sections.map((sec, idx) => `
                <div class="reading-sec-card" data-rsec="${idx}">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px;">
                    <strong style="color:var(--duo-teal);font-size:1.06rem;">${sec.num}. ${sec.title}</strong>
                    <button class="btn btn-sm btn-ghost" data-practice-sec="${idx}">${icon('mic', 14)} ${lang === 'ku' ? 'ئەم بەشە بخوێنەرەوە' : lang === 'ar' ? 'تدرّب على قراءة هذا القسم' : 'Practice Reading This'}</button>
                  </div>
                  <p style="margin:0;font-size:1.06rem;line-height:1.9;">${highlightReadingWords(sec.body)}</p>
                </div>
              `).join('')}
            </div>
          ` : guidedMode === 'sentence' ? `
            <!-- MODE 2: Sentence-by-Sentence Guided Reading Trainer -->
            <div style="margin-bottom:14px;display:flex;gap:8px;flex-wrap:wrap;">
              ${passage.sections.map((sec, idx) => `
                <button class="btn btn-sm ${idx === activeSectionIdx ? 'btn-primary' : 'btn-outline'}" data-pick-sec="${idx}">
                  ${lang === 'ku' ? 'بەشی' : lang === 'ar' ? 'القسم' : 'Section'} ${sec.num}
                </button>
              `).join('')}
            </div>
            <div class="ltr-text" style="padding:16px;background:var(--bg);border-radius:16px;">
              <strong style="display:block;color:var(--duo-teal);font-size:1.1rem;margin-bottom:12px;">${activeSec.num}. ${activeSec.title}</strong>
              <div style="display:flex;flex-direction:column;gap:10px;">
                ${(() => {
                  const sents = activeSec.body.split(/(?<=[.!?])\s+/).filter(Boolean);
                  const secStart = fullArticleText.indexOf(activeSec.body);
                  const totalLen = Math.max(1, fullArticleText.length);
                  let cursor = Math.max(0, secStart);
                  return sents.map((sent, sIdx) => {
                    const pos = fullArticleText.indexOf(sent, cursor);
                    const sPos = pos >= 0 ? pos : cursor;
                    cursor = sPos + sent.length;
                    const sr = (sPos / totalLen).toFixed(4);
                    const er = (Math.min(totalLen, sPos + sent.length) / totalLen).toFixed(4);
                    return `
                      <div class="reading-sent-row">
                        <span class="pill pill-navy" style="flex-shrink:0;">${sIdx + 1}</span>
                        <div style="flex:1;font-size:1.05rem;line-height:1.8;">${highlightReadingWords(sent)}</div>
                        <button class="btn btn-sm btn-primary" data-read-sr="${sr}" data-read-er="${er}">${icon('volume', 14)} ${t('listenWord', lang)}</button>
                      </div>
                    `;
                  }).join('');
                })()}
              </div>
            </div>
          ` : `
            <!-- MODE 3: Student Read-Aloud Fluency Recorder -->
            <div style="margin-bottom:14px;display:flex;gap:8px;flex-wrap:wrap;">
              ${passage.sections.map((sec, idx) => `
                <button class="btn btn-sm ${idx === activeSectionIdx ? 'btn-primary' : 'btn-outline'}" data-pick-sec="${idx}">
                  ${lang === 'ku' ? 'بەشی' : lang === 'ar' ? 'القسم' : 'Section'} ${sec.num}: ${sec.title.slice(0, 26)}...
                </button>
              `).join('')}
            </div>

            <div class="ltr-text" style="padding:18px;border-radius:16px;background:var(--bg);border:2px solid var(--duo-sky);margin-bottom:16px;">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
                <strong style="color:var(--uk-navy);font-size:1.08rem;">📖 ${activeSec.title}</strong>
                <button class="btn btn-sm btn-outline" id="hearModelSecBtn">${icon('volume', 14)} ${lang === 'ku' ? 'سەرەتا گوێ لە بارزان بگرە' : lang === 'ar' ? 'استمع لبارزان أولاً' : 'Hear Barzan First'}</button>
              </div>
              <p style="margin:0;font-size:1.12rem;line-height:1.95;">${highlightReadingWords(activeSec.body)}</p>
            </div>

            <div style="padding:20px;border-radius:18px;background:linear-gradient(135deg,#0f3d56,#00897b);color:#fff;">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
                <div>
                  <strong style="font-size:1.08rem;display:block;">
                    ${icon('mic', 18)} ${lang === 'ku' ? 'دەقی سەرەوە بە دەنگی بەرز بخوێنەرەوە و تۆماری بکە' : lang === 'ar' ? 'اقرأ النص أعلاه بصوت واضح وسجّل قراءتك' : 'Read the Passage Above Aloud & Check Your Accuracy'}
                  </strong>
                  <span style="font-size:0.88rem;opacity:0.88;">
                    ${isRecording
                      ? (lang === 'ku' ? 'تۆمارکردن چالاکە... لەسەرخۆ و بە ڕوونی بیخوێنەرەوە!' : lang === 'ar' ? 'التسجيل جارٍ... اقرأ بهدوء ووضوح!' : 'Recording LIVE... Read the English paragraph clearly!')
                      : (lang === 'ku' ? 'دوگمەکە دابگرە و پەرەگرافەکە بخوێنەرەوە تا ڕێژەی ڕاستی خوێندنەوەکەت بپێورێت.' : lang === 'ar' ? 'اضغط للبدء واقرأ الفقرة للحصول على تقييم فوري لدقة القراءة.' : 'Tap Start Reading Aloud to practice pronunciation, pace, and reading fluency!')}
                  </span>
                </div>
                <button class="btn ${isRecording ? 'btn-crimson rec-btn-active' : 'btn-primary'}" id="toggleReadRecBtn">
                  ${isRecording ? icon('stop', 16) + ' ' + t('stopRecording', lang) : icon('mic', 16) + ' ' + (lang === 'ku' ? 'دەستپێکردنی خوێندنەوە' : lang === 'ar' ? 'ابدأ القراءة' : 'Start Reading Aloud')}
                </button>
              </div>

              ${liveTranscript ? `<div class="ltr-text" style="margin-top:12px;padding:10px 14px;border-radius:10px;background:rgba(255,255,255,0.14);font-size:0.92rem;"><strong>Heard:</strong> ${liveTranscript}</div>` : ''}

              ${lastEval ? `
                <div style="margin-top:14px;padding:15px;border-radius:14px;background:rgba(0,0,0,0.22);border:1px solid rgba(255,255,255,0.22);">
                  <audio controls src="${lastEval.audioUrl}" style="width:100%;margin-bottom:12px;"></audio>
                  <div class="grid-3" style="gap:10px;margin-bottom:10px;">
                    <div style="background:rgba(0,0,0,0.25);padding:10px;border-radius:10px;text-align:center;">
                      <div style="font-size:1.35rem;font-weight:800;color:#fde047;">${lastEval.evalResult.overall}%</div>
                      <div style="font-size:0.78rem;opacity:0.85;">${lang === 'ku' ? 'کۆی نمرەی خوێندنەوە' : lang === 'ar' ? 'التقييم العام' : 'Reading Score'}</div>
                    </div>
                    <div style="background:rgba(0,0,0,0.25);padding:10px;border-radius:10px;text-align:center;">
                      <div style="font-size:1.35rem;font-weight:800;color:#86efac;">${lastEval.evalResult.clarityScore}%</div>
                      <div style="font-size:0.78rem;opacity:0.85;">${lang === 'ku' ? 'ڕوونی خوێندنەوە' : lang === 'ar' ? 'الوضوح' : 'Clarity'}</div>
                    </div>
                    <div style="background:rgba(0,0,0,0.25);padding:10px;border-radius:10px;text-align:center;">
                      <div style="font-size:1.35rem;font-weight:800;color:#93c5fd;">${lastEval.evalResult.completenessScore}%</div>
                      <div style="font-size:0.78rem;opacity:0.85;">${lang === 'ku' ? 'تەواوی دەق' : lang === 'ar' ? 'اكتمال القراءة' : 'Coverage'}</div>
                    </div>
                  </div>
                  <div style="font-size:0.92rem;color:#fef9c3;line-height:1.65;">${lastEval.evalResult.feedback}</div>
                </div>
              ` : ''}
            </div>
          `}
        </div>
      </div>
    `;

    // Bind events
    root.querySelector('#openFullLessonBtn').addEventListener('click', () => actions.openLesson(lesson.code));

    root.querySelectorAll('[data-read-code]').forEach(btn => {
      btn.addEventListener('click', () => {
        barzanSpeech.stop();
        activeCode = btn.dataset.readCode;
        activeSectionIdx = 0;
        lastEval = null;
        liveTranscript = '';
        actions.setActiveReading(activeCode);
        draw();
      });
    });

    root.querySelectorAll('[data-rmode]').forEach(btn => {
      btn.addEventListener('click', () => {
        barzanSpeech.stop();
        guidedMode = btn.dataset.rmode;
        draw();
      });
    });

    root.querySelectorAll('[data-rspeed]').forEach(btn => {
      btn.addEventListener('click', () => {
        readSpeed = parseFloat(btn.dataset.rspeed);
        draw();
      });
    });

    root.querySelectorAll('[data-pick-sec]').forEach(btn => {
      btn.addEventListener('click', () => {
        barzanSpeech.stop();
        activeSectionIdx = parseInt(btn.dataset.pickSec, 10);
        lastEval = null;
        liveTranscript = '';
        draw();
      });
    });

    root.querySelectorAll('[data-practice-sec]').forEach(btn => {
      btn.addEventListener('click', () => {
        barzanSpeech.stop();
        activeSectionIdx = parseInt(btn.dataset.practiceSec, 10);
        guidedMode = 'readAloud';
        lastEval = null;
        draw();
      });
    });

    root.querySelectorAll('[data-lookup]').forEach(el => {
      el.addEventListener('click', () => actions.openQuickDictionary(el.dataset.lookup));
    });

    const playFullBtn = root.querySelector('#playFullPassageBtn');
    if (playFullBtn) {
      playFullBtn.addEventListener('click', () => {
        barzanSpeech.speak(fullArticleText, {
          rate: readSpeed,
          onProgress: (cur, dur) => {
            if (!dur) return;
            const ratio = cur / dur;
            const secIdx = Math.min(passage.sections.length - 1, Math.floor(ratio * passage.sections.length));
            root.querySelectorAll('.reading-sec-card').forEach((card, i) => {
              card.classList.toggle('reading-sec-active', i === secIdx);
            });
          },
          onEnd: () => {
            root.querySelectorAll('.reading-sec-card').forEach(c => c.classList.remove('reading-sec-active'));
          },
        });
      });
    }

    const stopBtn = root.querySelector('#stopReadingBtn');
    if (stopBtn) stopBtn.addEventListener('click', () => barzanSpeech.stop());

    root.querySelectorAll('[data-read-sr]').forEach(btn => {
      btn.addEventListener('click', () => {
        barzanSpeech.speak(fullArticleText, {
          rate: readSpeed,
          startRatio: parseFloat(btn.dataset.readSr),
          endRatio: parseFloat(btn.dataset.readEr),
        });
      });
    });

    const hearModelSecBtn = root.querySelector('#hearModelSecBtn');
    if (hearModelSecBtn) {
      hearModelSecBtn.addEventListener('click', () => barzanSpeech.speak(fullArticleText, { rate: readSpeed }));
    }

    const recBtn = root.querySelector('#toggleReadRecBtn');
    if (recBtn) {
      recBtn.addEventListener('click', async () => {
        if (!isRecording) {
          barzanSpeech.stop();
          liveTranscript = '';
          const ok = await readingRecorder.start({
            onTranscript: txt => { liveTranscript = txt; },
            onError: () => actions.toast(lang === 'ku' ? 'تکایە مۆڵەتی مایکرۆفۆن بدە!' : lang === 'ar' ? 'يرجى السماح بالوصول للميكروفون!' : 'Please allow microphone access!'),
          });
          if (ok) {
            isRecording = true;
            draw();
          }
        } else {
          const res = await readingRecorder.stop();
          isRecording = false;
          const kws = activeSec.body.toLowerCase().replace(/[^a-z\s]/g, ' ').split(/\s+/).filter(w => w.length >= 5).slice(0, 10);
          const evalResult = evaluateSpeakingAttempt({
            transcript: res.transcript || liveTranscript,
            durationSec: res.durationSec,
            expectedKeywords: kws,
            modelText: activeSec.body,
            lang,
          });
          lastEval = { ...res, evalResult };
          actions.addXp(20);
          draw();
        }
      });
    }
  }

  draw();
}
