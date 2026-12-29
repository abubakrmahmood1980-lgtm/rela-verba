// RELA — Enhanced Speaking Practice & Live Student Voice Recorder + Model Comparison + Initial Feedback

import { icon } from './logo.js';
import { t, pick } from '../i18n.js';
import { SPEAKING_PRACTICE } from '../data/speaking.js';
import { barzanSpeech, StudentVoiceRecorder, evaluateSpeakingAttempt } from '../speech.js';

const recorder = new StudentVoiceRecorder();

export function renderSpeakingStudio(root, state, actions) {
  const lang = state.lang;
  let activeCat = state.speakingCategory || 'all';
  let activeTaskId = state.activeSpeakingId || SPEAKING_PRACTICE[0].id;
  const activeTask = SPEAKING_PRACTICE.find(sp => sp.id === activeTaskId) || SPEAKING_PRACTICE[0];

  let lastRecording = null; // { audioUrl, transcript, durationSec, evalResult }
  let isRecording = false;
  let liveTranscript = '';

  const categories = [
    { id: 'all', label: { en: 'All Practice', ku: 'هەموو ڕاهێنانەکان', ar: 'جميع التدريبات' } },
    { id: 'daily', label: { en: 'Daily Campus Scenarios', ku: 'سیناریۆی ڕۆژانە', ar: 'سيناريوهات يومية' } },
    { id: 'quick', label: { en: 'Quick Response', ku: 'وەڵامدانەوەی خێرا', ar: 'استجابة سريعة' } },
    { id: 'roleplay', label: { en: 'Roleplay', ku: 'ڕۆڵگێڕان', ar: 'تمثيل أدوار' } },
    { id: 'conversation', label: { en: 'Short Conversations', ku: 'گفتوگۆی کورت', ar: 'محادثات قصيرة' } },
  ];

  function draw() {
    const list = activeCat === 'all' ? SPEAKING_PRACTICE : SPEAKING_PRACTICE.filter(s => s.category === activeCat);
    const task = SPEAKING_PRACTICE.find(s => s.id === activeTaskId) || list[0];

    root.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:20px;">
        <div class="tab-bar">
          ${categories.map(c => `
            <button class="tab-btn ${activeCat === c.id ? 'active' : ''}" data-sp-cat="${c.id}">
              ${icon('mic', 15)} ${pick(c.label, lang)}
            </button>
          `).join('')}
        </div>

        <div style="display:grid;grid-template-columns:300px minmax(0,1fr);gap:20px;align-items:start;" class="speaking-grid">
          <!-- Task Selector -->
          <div class="card" style="padding:14px;">
            <strong style="display:block;margin-bottom:10px;font-size:0.92rem;">
              ${lang === 'ku' ? 'ڕاهێنانێکی قسەکردن هەڵبژێرە:' : lang === 'ar' ? 'اختر تمرين محادثة:' : 'Choose a Speaking Task:'}
            </strong>
            <div style="display:flex;flex-direction:column;gap:7px;">
              ${list.map(sp => `
                <button class="choice-btn ${sp.id === task.id ? 'selected' : ''}" data-sp-task="${sp.id}" style="font-size:0.84rem;padding:10px 12px;">
                  ${pick(sp.title, lang)}
                </button>
              `).join('')}
            </div>
          </div>

          <!-- Active Speaking Lab -->
          <div style="display:flex;flex-direction:column;gap:18px;">
            <div class="card" style="border-top:5px solid var(--uk-red);">
              <span class="pill pill-red">${task.category.toUpperCase()}</span>
              <h2 style="margin:8px 0 8px;font-size:1.3rem;font-weight:800;">${pick(task.title, lang)}</h2>
              <p style="margin:0 0 14px;font-size:0.95rem;line-height:1.75;">${pick(task.prompt, lang)}</p>

              <div style="padding:12px 15px;border-radius:12px;background:var(--uk-gold-soft);font-size:0.86rem;margin-bottom:16px;">
                💡 <strong>Tip:</strong> ${pick(task.tips, lang)}
              </div>

              <!-- Model Answer Box -->
              <div class="exercise-card" style="margin-bottom:18px;">
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
                  <strong style="color:var(--uk-navy);">${lang === 'ku' ? 'نموونەی ڕەسەن (دەنگی بارزان):' : lang === 'ar' ? 'النموذج الأصلي (بصوت بارزان):' : 'Native / Barzan Model Answer:'}</strong>
                  <button class="btn btn-sm btn-primary" id="playModelBtn">${icon('volume', 15)} ${t('playModelVoice', lang)}</button>
                </div>
                <p class="ltr-text" style="margin:0 0 10px;font-size:0.94rem;">“${task.modelAnswer}”</p>
                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                  <span style="font-size:0.75rem;color:var(--text-muted);font-weight:700;">Key words to include:</span>
                  ${task.keywords.map(k => `<span class="pill pill-navy ltr-text">${k}</span>`).join('')}
                </div>
              </div>

              <!-- Student Voice Recorder Panel -->
              <div style="padding:20px;border-radius:16px;background:linear-gradient(135deg,var(--uk-navy-dark),var(--uk-navy));color:#fff;">
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:14px;">
                  <div>
                    <strong style="font-size:1.02rem;display:block;">
                      ${icon('mic', 17)} ${lang === 'ku' ? 'تۆمارکردنی دەنگی قوتابی و بەراوردکردن' : lang === 'ar' ? 'تسجيل صوت الطالب والمقارنة' : 'Student Voice Recorder & Instant Feedback'}
                    </strong>
                    <span style="font-size:0.8rem;opacity:0.82;">
                      ${isRecording
                        ? (lang === 'ku' ? 'تۆمارکردن چالاکە... بە ڕوونی بە ئینگلیزی قسە بکە!' : lang === 'ar' ? 'التسجيل جارٍ... تحدث بوضوح بالإنجليزية!' : 'Recording LIVE... Speak clearly in English now!')
                        : (lang === 'ku' ? 'کلیک بکە بۆ تۆمارکردنی وەڵامەکەت و بەراوردکردنی لەگەڵ نموونەی ڕەسەن.' : lang === 'ar' ? 'انقر لتسجيل إجابتك ومقارنتها مع النموذج الأصلي.' : 'Record your answer, compare playback side-by-side with the model, and receive clarity feedback.')}
                    </span>
                  </div>
                  <button class="btn ${isRecording ? 'btn-crimson rec-btn-active' : 'btn-crimson'}" id="recordToggleBtn">
                    ${isRecording ? icon('stop', 16) + ' ' + t('stopRecording', lang) : icon('mic', 16) + ' ' + t('recordVoice', lang)}
                  </button>
                </div>

                ${liveTranscript ? `
                  <div class="ltr-text" style="padding:10px 13px;border-radius:10px;background:rgba(255,255,255,0.12);font-size:0.88rem;margin-bottom:12px;">
                    <strong>Live Speech Capture:</strong> ${liveTranscript}
                  </div>
                ` : ''}

                ${lastRecording ? `
                  <div style="background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.22);border-radius:14px;padding:15px;margin-top:10px;">
                    <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:10px;">
                      <strong>${lang === 'ku' ? 'تۆماری دەنگی خۆت' : lang === 'ar' ? 'تسجيلك الصوتي' : 'Your Recorded Response'} (${lastRecording.durationSec}s)</strong>
                      <button class="btn btn-sm" style="background:rgba(255,255,255,0.18);color:#fff;" id="compareModelBtn">${icon('volume', 14)} Compare with Model</button>
                    </div>
                    <audio controls src="${lastRecording.audioUrl}" style="width:100%;margin-bottom:12px;"></audio>
                    ${lastRecording.transcript ? `<div class="ltr-text" style="font-size:0.84rem;opacity:0.9;margin-bottom:10px;"><strong>Heard:</strong> “${lastRecording.transcript}”</div>` : ''}
                    <div class="grid-3" style="gap:10px;margin-bottom:10px;">
                      <div style="background:rgba(0,0,0,0.28);padding:10px;border-radius:10px;text-align:center;">
                        <div style="font-size:1.3rem;font-weight:800;color:#fde047;">${lastRecording.evalResult.overall}%</div>
                        <div style="font-size:0.74rem;opacity:0.8;">Overall</div>
                      </div>
                      <div style="background:rgba(0,0,0,0.28);padding:10px;border-radius:10px;text-align:center;">
                        <div style="font-size:1.3rem;font-weight:800;color:#86efac;">${lastRecording.evalResult.clarityScore}%</div>
                        <div style="font-size:0.74rem;opacity:0.8;">${lang === 'ku' ? 'ڕوونی (Clarity)' : lang === 'ar' ? 'الوضوح' : 'Clarity'}</div>
                      </div>
                      <div style="background:rgba(0,0,0,0.28);padding:10px;border-radius:10px;text-align:center;">
                        <div style="font-size:1.3rem;font-weight:800;color:#93c5fd;">${lastRecording.evalResult.completenessScore}%</div>
                        <div style="font-size:0.74rem;opacity:0.8;">${lang === 'ku' ? 'تەواوی وەڵام' : lang === 'ar' ? 'اكتمال الإجابة' : 'Completeness'}</div>
                      </div>
                    </div>
                    <div style="font-size:0.88rem;line-height:1.6;color:#fef9c3;">${lastRecording.evalResult.feedback}</div>
                  </div>
                ` : ''}
              </div>
            </div>

            <!-- Official Teacher's Book Table 4: Oral Presentation Self / Peer Evaluation Checklist (p. 17) -->
            <div class="card">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
                <h3 style="margin:0;font-size:1.02rem;font-weight:800;color:var(--uk-navy);">
                  📋 ${lang === 'ku' ? 'پێوەری فەرمی هەڵسەنگاندنی وتاری زارەکی (کتێبی مامۆستا — خشتەی ٤)' : lang === 'ar' ? 'معيار تقييم العرض الشفوي الرسمي (كتاب المدرس — جدول ٤)' : 'Official Oral Presentation Evaluation Rubric (Teacher’s Book Table 4, p. 17)'}
                </h3>
                <span class="pill pill-navy" id="rubricScorePill">Self-Check</span>
              </div>
              <div style="display:flex;flex-direction:column;gap:7px;">
                ${[
                  { en: '1. Looked up from notes instead of reading every word', ku: '١. سەیری سەرەوە دەکات و تەنها لە کاغەز ناخوێنێتەوە', ar: '١. رفع النظر عن الورقة بدلاً من القراءة الحرفية' },
                  { en: '2. Made natural eye contact with listeners', ku: '٢. پەیوەندی چاوی سروشتی لەگەڵ گوێگران هەیە', ar: '٢. التواصل البصري الطبيعي مع المستمعين' },
                  { en: '3. Spoke loudly and clearly enough to be heard', ku: '٣. بە دەنگی بەرز و ڕوون قسەی کرد', ar: '٣. التحدث بصوت واضح ومسموع' },
                  { en: '4. Spoke at a steady, comfortable speed (not too fast/slow)', ku: '٤. بە خێراییەکی گونجاو قسەی کرد (نە زۆر خێرا نە زۆر هێواش)', ar: '٤. سرعة تحدث متوازنة ومناسبة' },
                  { en: '5. Used natural intonation & stressed important nouns/adjectives', ku: '٥. ئاوازی سروشتی و جەختی لەسەر وشە گرنگەکان بەکارهێنا', ar: '٥. استخدام تنغيم طبيعي وتشديد الكلمات المفتاحية' },
                  { en: '6. Used visual aids or clear examples effectively', ku: '٦. نموونەی ڕوون یان وێنەی یارمەتیدەری بەکارهێنا', ar: '٦. استخدام أمثلة واضحة أو وسائل بصرية' },
                  { en: '7. Highlighted the most important points clearly', ku: '٧. خاڵە هەرە گرنگەکانی بە ڕوونی دیاری کرد', ar: '٧. إبراز النقاط الأكثر أهمية بوضوح' },
                  { en: '8. Introduced the talk clearly (General Facts first)', ku: '٨. پێشەکی ڕوونی هەبوو (سەرەتا ڕاستییە گشتییەکان)', ar: '٨. تقديم مقدمة واضحة (الحقائق العامة أولاً)' },
                  { en: '9. Concluded the talk politely and clearly', ku: '٩. کۆتاییەکی ڕێکوپێک و ڕوونی بۆ وتارەکە هێنا', ar: '٩. ختام واضح ومهذب للحديث' },
                ].map((c, idx) => `
                  <label style="display:flex;align-items:center;gap:10px;padding:8px 11px;border-radius:10px;background:var(--bg);font-size:0.86rem;cursor:pointer;">
                    <input type="checkbox" class="rubric-check" data-rubric="${idx}" style="width:18px;height:18px;accent-color:var(--uk-navy);" />
                    <span>${pick(c, lang)}</span>
                  </label>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    if (window.innerWidth < 860) {
      const g = root.querySelector('.speaking-grid');
      if (g) g.style.gridTemplateColumns = '1fr';
    }

    root.querySelectorAll('[data-sp-cat]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeCat = btn.dataset.spCat;
        actions.setSpeakingFilter(activeCat, activeTaskId);
        draw();
      });
    });

    root.querySelectorAll('[data-sp-task]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeTaskId = btn.dataset.spTask;
        lastRecording = null;
        liveTranscript = '';
        actions.setSpeakingFilter(activeCat, activeTaskId);
        draw();
      });
    });

    root.querySelector('#playModelBtn').addEventListener('click', () => barzanSpeech.speak(task.modelAnswer));
    const cmpBtn = root.querySelector('#compareModelBtn');
    if (cmpBtn) cmpBtn.addEventListener('click', () => barzanSpeech.speak(task.modelAnswer));

    const rubricChecks = root.querySelectorAll('.rubric-check');
    const rubricPill = root.querySelector('#rubricScorePill');
    rubricChecks.forEach(cb => {
      cb.addEventListener('change', () => {
        const count = Array.from(rubricChecks).filter(x => x.checked).length;
        if (rubricPill) rubricPill.textContent = `${count} / 9 ✓`;
      });
    });

    root.querySelector('#recordToggleBtn').addEventListener('click', async () => {
      if (!isRecording) {
        barzanSpeech.stop();
        liveTranscript = '';
        const ok = await recorder.start({
          onTranscript: txt => {
            liveTranscript = txt;
            const box = root.querySelector('.live-cap');
            if (box) box.textContent = txt;
          },
          onError: () => {
            actions.toast(lang === 'ku' ? 'تکایە مۆڵەتی مایکرۆفۆن بدە لە براوزەرەکەتدا!' : lang === 'ar' ? 'يرجى السماح بالوصول إلى الميكروفون!' : 'Please allow microphone access in your browser to record!');
          },
        });
        if (ok) {
          isRecording = true;
          draw();
        }
      } else {
        const res = await recorder.stop();
        isRecording = false;
        const evalResult = evaluateSpeakingAttempt({
          transcript: res.transcript || liveTranscript,
          durationSec: res.durationSec,
          expectedKeywords: task.keywords,
          modelText: task.modelAnswer,
          lang,
        });
        lastRecording = { ...res, evalResult };
        actions.addXp(15);
        draw();
      }
    });
  }

  draw();
}
