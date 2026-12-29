// RELA / Verba — Multi-Version Assessment Center (Versions A, B, C)
// STRICT DESIGN:
// - 4 Skills ONLY: Listening (25) + Speaking (25) + Reading (25) + Writing (25) = 100%
// - NO Pronunciation section!
// - Passing Score = 60% (>= 60% PASS + Certificate; < 60% Review Weak Sections & Retake)

import { icon, renderRelaLogo } from './logo.js';
import { t, pick, UI_STRINGS } from '../i18n.js';
import { ASSESSMENTS } from '../data/assessments.js';
import { StudentVoiceRecorder, evaluateSpeakingAttempt } from '../speech.js';

const examRecorder = new StudentVoiceRecorder();

export function renderAssessmentCenter(root, state, actions) {
  const lang = state.lang;
  let activeExamId = state.activeExamId || null;
  let examResult = null;
  let isRecording = false;
  let speakingRec = null;

  // Exam form state
  const listeningAns = {};
  const readingAns = {};
  const writingMcqAns = {};
  const speakingRubricChecked = {};
  let speakingTextFallback = '';
  let writingParagraph = '';

  function renderSelector() {
    root.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:22px;">
        <div class="hero-banner" style="margin-bottom:0;">
          <div class="hero-content">
            <div>
              <div class="hero-badge">${icon('award', 15)} Multi-Version Assessments • 100 Points • Pass: 60%</div>
              <h1>${lang === 'ku' ? 'سیستەمی تاقیکردنەوە و دەرچوون' : lang === 'ar' ? 'نظام الاختبارات والنجاح متعدد النماذج' : 'Multi-Version Assessment System'}</h1>
              <p>
                ${lang === 'ku'
                  ? 'چەندین ڤێرژنی جیاوازی تاقیکردنەوە (A, B, C) لە ناوەڕۆکی کتێبەکە. هەر تاقیکردنەوەیەک هەر چوار کارامەییەکە (گوێگرتن ٢٥ + قسەکردن ٢٥ + خوێندنەوە ٢٥ + نووسین ٢٥ = ١٠٠٪) لەخۆدەگرێت، بەبێ بەشی دەربڕین (Pronunciation). نمرەی دەرچوون ٦٠٪ە.'
                  : lang === 'ar'
                  ? 'ثلاثة نماذج مختلفة (A, B, C) من محتوى الكتاب. يغطي كل اختبار المهارات الأربع (الاستماع ٢٥ + المحادثة ٢٥ + القراءة ٢٥ + الكتابة ٢٥ = 100%) بدون قسم مستقل للنطق. درجة النجاح 60%.'
                  : 'Three distinct exam versions (A, B, C) built from Theme 1. Each exam tests all 4 core skills (Listening 25 + Speaking 25 + Reading 25 + Writing 25 = 100%), with NO separate Pronunciation section. Passing mark: 60%.'}
              </p>
            </div>
          </div>
        </div>

        <div class="grid-3">
          ${ASSESSMENTS.map(ex => {
            const past = state.examHistory.filter(h => h.examId === ex.id);
            const best = past.length ? Math.max(...past.map(p => p.total)) : null;
            return `
              <div class="card card-hover" style="display:flex;flex-direction:column;justify-content:space-between;gap:14px;border-top:5px solid var(--uk-navy);">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
                    <span class="pill pill-red">${ex.code}</span>
                    ${best !== null ? `<span class="pill ${best >= 60 ? 'pill-green' : 'pill-gold'}">Best: ${best}%</span>` : '<span class="pill pill-navy">100 pts</span>'}
                  </div>
                  <h3 style="margin:0 0 8px;font-size:1.1rem;font-weight:800;">${pick(ex.title, lang)}</h3>
                  <p style="margin:0;font-size:0.86rem;color:var(--text-secondary);">${pick(ex.description, lang)}</p>
                  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px;">
                    <span class="pill pill-navy">Listening 25</span>
                    <span class="pill pill-navy">Speaking 25</span>
                    <span class="pill pill-navy">Reading 25</span>
                    <span class="pill pill-navy">Writing 25</span>
                  </div>
                </div>
                <button class="btn btn-primary" data-start-exam="${ex.id}">${icon('play', 16)} ${lang === 'ku' ? 'دەستپێکردنی' : lang === 'ar' ? 'ابدأ' : 'Start'} ${ex.code}</button>
              </div>
            `;
          }).join('')}
        </div>

        ${state.examHistory.length ? `
          <div class="card">
            <h3 style="margin:0 0 12px;font-size:1.05rem;font-weight:800;">
              ${lang === 'ku' ? 'تۆماری ئەنجامە پێشووەکانت' : lang === 'ar' ? 'سجل نتائجك السابقة' : 'Your Previous Assessment History'}
            </h3>
            <div style="overflow-x:auto;">
              <table class="grammar-table">
                <thead><tr><th>Version</th><th>Listening</th><th>Speaking</th><th>Reading</th><th>Writing</th><th>Total (%)</th><th>Status</th></tr></thead>
                <tbody>
                  ${state.examHistory.slice().reverse().map(h => `
                    <tr>
                      <td><strong>${h.code}</strong></td>
                      <td>${h.listening}/25</td>
                      <td>${h.speaking}/25</td>
                      <td>${h.reading}/25</td>
                      <td>${h.writing}/25</td>
                      <td><strong>${h.total}%</strong></td>
                      <td><span class="pill ${h.passed ? 'pill-green' : 'pill-red'}">${h.passed ? 'PASS' : 'REVIEW'}</span></td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        ` : ''}
      </div>
    `;

    root.querySelectorAll('[data-start-exam]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeExamId = btn.dataset.startExam;
        examResult = null;
        speakingRec = null;
        Object.keys(listeningAns).forEach(k => delete listeningAns[k]);
        Object.keys(readingAns).forEach(k => delete readingAns[k]);
        Object.keys(writingMcqAns).forEach(k => delete writingMcqAns[k]);
        Object.keys(speakingRubricChecked).forEach(k => delete speakingRubricChecked[k]);
        speakingTextFallback = '';
        writingParagraph = '';
        renderExamPaper();
      });
    });
  }

  function renderExamPaper() {
    const exam = ASSESSMENTS.find(e => e.id === activeExamId);
    if (!exam) return renderSelector();

    root.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:20px;">
        <div class="card" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;border-top:5px solid var(--uk-red);">
          <div>
            <span class="pill pill-red">${exam.code} • 100 Points • Pass: 60%</span>
            <h2 style="margin:6px 0 0;font-size:1.3rem;font-weight:800;">${pick(exam.title, lang)}</h2>
          </div>
          <button class="btn btn-outline btn-sm" id="exitExamBtn">${icon('arrowLeft', 15)} Back to Versions</button>
        </div>

        <!-- SKILL 1: LISTENING (25 pts) -->
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <h3 style="margin:0;color:var(--uk-navy);font-weight:800;">1. Listening Comprehension (25 pts)</h3>
            <span class="pill pill-navy">5 × 5 pts</span>
          </div>
          <div class="audio-player-card" style="margin-bottom:16px;padding:15px;">
            <strong style="display:block;margin-bottom:8px;">${exam.listening.audioTitle}</strong>
            <audio controls src="${exam.listening.audioFile}" style="width:100%;"></audio>
          </div>
          <div style="display:flex;flex-direction:column;gap:12px;">
            ${exam.listening.questions.map((item, idx) => `
              <div class="exercise-card" style="margin-bottom:0;">
                <strong class="ltr-text" style="display:block;margin-bottom:8px;">${item.q}</strong>
                <div class="grid-2 ltr-text" style="gap:8px;">
                  ${item.options.map((opt, oIdx) => `
                    <button class="choice-btn ${listeningAns[idx] === oIdx ? 'selected' : ''}" data-elq="${idx}" data-elo="${oIdx}">${opt}</button>
                  `).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- SKILL 2: SPEAKING (25 pts — NO separate Pronunciation section!) -->
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <h3 style="margin:0;color:var(--uk-red);font-weight:800;">2. Speaking Task (25 pts)</h3>
            <span class="pill pill-red">Voice + Content Check</span>
          </div>
          <p style="margin:0 0 14px;font-weight:600;">${pick(exam.speaking.prompt, lang)}</p>

          <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:12px;">
            <button class="btn ${isRecording ? 'btn-crimson rec-btn-active' : 'btn-crimson'}" id="examRecBtn">
              ${isRecording ? icon('stop', 16) + ' ' + t('stopRecording', lang) : icon('mic', 16) + ' ' + t('recordVoice', lang)}
            </button>
            ${speakingRec ? `<span class="pill pill-green">✓ Recorded (${speakingRec.durationSec}s)</span>` : ''}
          </div>
          ${speakingRec ? `<audio controls src="${speakingRec.audioUrl}" style="width:100%;margin-bottom:12px;"></audio>` : ''}

          <label style="display:block;font-size:0.84rem;font-weight:700;margin-bottom:6px;color:var(--text-secondary);">
            ${lang === 'ku' ? 'دەتوانیت دەقی وەڵامە قسەکراوەکەت لێرە بنووسیتەوە یان پشکنینی بۆ بکەیت (بۆ هەڵسەنگاندنی تەواوی وەڵام):' : lang === 'ar' ? 'اكتب نص إجابتك الشفهية هنا (أو استخدم التسجيل أعلاه) لتقييم اكتمال الإجابة:' : 'Spoken Response Notes / Transcript (auto-filled if speech recognition is active, or type what you spoke):'}
          </label>
          <textarea id="examSpeakingText" class="text-area ltr-text" rows="3" style="width:100%;margin-bottom:12px;" placeholder="Type or record your spoken response in English...">${speakingTextFallback}</textarea>

          <div style="display:flex;flex-direction:column;gap:6px;">
            <strong style="font-size:0.84rem;">Self-Verification Checklist:</strong>
            ${exam.speaking.selfCheckRubric.map((r, rIdx) => `
              <label style="display:flex;align-items:center;gap:8px;font-size:0.86rem;cursor:pointer;">
                <input type="checkbox" data-rubric="${rIdx}" ${speakingRubricChecked[rIdx] ? 'checked' : ''} />
                <span>${pick(r, lang)}</span>
              </label>
            `).join('')}
          </div>
        </div>

        <!-- SKILL 3: READING (25 pts) -->
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <h3 style="margin:0;color:var(--info);font-weight:800;">3. Reading Comprehension (25 pts)</h3>
            <span class="pill pill-navy">5 × 5 pts</span>
          </div>
          <div class="ltr-text" style="padding:16px 18px;border-radius:14px;background:var(--bg);border-inline-start:4px solid var(--info);margin-bottom:16px;">
            <strong style="display:block;font-size:1.05rem;margin-bottom:6px;color:var(--uk-navy);">${exam.reading.passageTitle}</strong>
            <p style="margin:0;line-height:1.8;">${exam.reading.passage}</p>
          </div>
          <div style="display:flex;flex-direction:column;gap:12px;">
            ${exam.reading.questions.map((item, idx) => `
              <div class="exercise-card" style="margin-bottom:0;">
                <strong class="ltr-text" style="display:block;margin-bottom:8px;">${item.q}</strong>
                <div class="grid-2 ltr-text" style="gap:8px;">
                  ${item.options.map((opt, oIdx) => `
                    <button class="choice-btn ${readingAns[idx] === oIdx ? 'selected' : ''}" data-erq="${idx}" data-ero="${oIdx}">${opt}</button>
                  `).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- SKILL 4: WRITING (25 pts) -->
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <h3 style="margin:0;color:var(--success);font-weight:800;">4. Writing Task (25 pts)</h3>
            <span class="pill pill-green">10 + 15 pts</span>
          </div>
          <strong style="display:block;margin-bottom:10px;">${pick(exam.writing.part1Title, lang)}</strong>
          <div style="display:flex;flex-direction:column;gap:12px;margin-bottom:18px;">
            ${exam.writing.mcqs.map((item, idx) => `
              <div class="exercise-card" style="margin-bottom:0;">
                <strong class="ltr-text" style="display:block;margin-bottom:8px;">${item.q}</strong>
                <div style="display:flex;flex-direction:column;gap:7px;" class="ltr-text">
                  ${item.options.map((opt, oIdx) => `
                    <button class="choice-btn ${writingMcqAns[idx] === oIdx ? 'selected' : ''}" data-ewq="${idx}" data-ewo="${oIdx}">${opt}</button>
                  `).join('')}
                </div>
              </div>
            `).join('')}
          </div>

          <strong style="display:block;margin-bottom:8px;">${pick(exam.writing.part2Prompt, lang)}</strong>
          <textarea id="examWritingArea" class="text-area ltr-text" rows="6" style="width:100%;" placeholder="Write your response clearly in English (45+ words)...">${writingParagraph}</textarea>
        </div>

        <!-- Submit Exam Button -->
        <div style="display:flex;justify-content:center;">
          <button class="btn btn-crimson btn-lg" id="submitExamBtn" style="min-width:280px;">
            ${icon('award', 20)} ${lang === 'ku' ? 'تەواوکردنی تاقیکردنەوە و بینینی نمرە (لەسەر ١٠٠٪)' : lang === 'ar' ? 'إنهاء الاختبار وحساب النتيجة (من 100%)' : 'Submit Assessment & Calculate Score (100%)'}
          </button>
        </div>
      </div>
    `;

    // Bindings
    root.querySelector('#exitExamBtn').addEventListener('click', () => {
      activeExamId = null;
      renderSelector();
    });

    root.querySelectorAll('[data-elq]').forEach(b => b.addEventListener('click', () => {
      const q = parseInt(b.dataset.elq, 10);
      listeningAns[q] = parseInt(b.dataset.elo, 10);
      root.querySelectorAll(`[data-elq="${q}"]`).forEach(x => x.classList.remove('selected'));
      b.classList.add('selected');
    }));

    root.querySelectorAll('[data-erq]').forEach(b => b.addEventListener('click', () => {
      const q = parseInt(b.dataset.erq, 10);
      readingAns[q] = parseInt(b.dataset.ero, 10);
      root.querySelectorAll(`[data-erq="${q}"]`).forEach(x => x.classList.remove('selected'));
      b.classList.add('selected');
    }));

    root.querySelectorAll('[data-ewq]').forEach(b => b.addEventListener('click', () => {
      const q = parseInt(b.dataset.ewq, 10);
      writingMcqAns[q] = parseInt(b.dataset.ewo, 10);
      root.querySelectorAll(`[data-ewq="${q}"]`).forEach(x => x.classList.remove('selected'));
      b.classList.add('selected');
    }));

    root.querySelectorAll('[data-rubric]').forEach(chk => chk.addEventListener('change', () => {
      speakingRubricChecked[parseInt(chk.dataset.rubric, 10)] = chk.checked;
    }));

    root.querySelector('#examSpeakingText').addEventListener('input', e => {
      speakingTextFallback = e.target.value;
    });
    root.querySelector('#examWritingArea').addEventListener('input', e => {
      writingParagraph = e.target.value;
    });

    root.querySelector('#examRecBtn').addEventListener('click', async () => {
      if (!isRecording) {
        const ok = await examRecorder.start({
          onTranscript: txt => {
            speakingTextFallback = txt;
            const area = root.querySelector('#examSpeakingText');
            if (area) area.value = txt;
          },
          onError: () => actions.toast('Please allow microphone access or type your spoken answer below.'),
        });
        if (ok) {
          isRecording = true;
          renderExamPaper();
        }
      } else {
        speakingRec = await examRecorder.stop();
        if (speakingRec.transcript) speakingTextFallback = speakingRec.transcript;
        isRecording = false;
        renderExamPaper();
      }
    });

    root.querySelector('#submitExamBtn').addEventListener('click', () => {
      // Grade Listening (25)
      let lScore = 0;
      exam.listening.questions.forEach((item, idx) => { if (listeningAns[idx] === item.answer) lScore += 5; });

      // Grade Speaking (25)
      let sScore = 0;
      const evalSp = evaluateSpeakingAttempt({
        transcript: speakingTextFallback,
        durationSec: speakingRec ? speakingRec.durationSec : (speakingTextFallback.split(/\s+/).filter(Boolean).length >= 10 ? 15 : 0),
        expectedKeywords: exam.speaking.expectedKeywords,
        modelText: exam.speaking.modelAnswer,
        lang,
      });
      const checkedRubrics = Object.values(speakingRubricChecked).filter(Boolean).length;
      if (speakingRec || speakingTextFallback.trim().length >= 15) {
        sScore = Math.min(25, Math.round((evalSp.overall / 100) * 19) + checkedRubrics * 2);
      } else {
        sScore = checkedRubrics * 2;
      }

      // Grade Reading (25)
      let rScore = 0;
      exam.reading.questions.forEach((item, idx) => { if (readingAns[idx] === item.answer) rScore += 5; });

      // Grade Writing (25)
      let wScore = 0;
      exam.writing.mcqs.forEach((item, idx) => { if (writingMcqAns[idx] === item.answer) wScore += 5; });
      const wText = (writingParagraph || '').trim();
      const wWords = wText.split(/\s+/).filter(Boolean);
      if (wWords.length >= 45) wScore += 9;
      else if (wWords.length >= 25) wScore += 6;
      else if (wWords.length >= 10) wScore += 3;
      const lowerW = wText.toLowerCase();
      let sigHits = 0;
      exam.writing.requiredSignals.forEach(sig => { if (lowerW.includes(sig)) sigHits++; });
      wScore += Math.min(6, sigHits * 2);
      wScore = Math.min(25, wScore);

      const total = lScore + sScore + rScore + wScore;
      const passed = total >= 60;

      examResult = {
        examId: exam.id,
        code: exam.code,
        listening: lScore,
        speaking: sScore,
        reading: rScore,
        writing: wScore,
        total,
        passed,
        date: new Date().toLocaleDateString(),
      };
      actions.recordExamResult(examResult);
      renderResultScreen(exam, examResult);
    });
  }

  function renderResultScreen(exam, res) {
    const colleges = UI_STRINGS.colleges[lang] || UI_STRINGS.colleges.en;
    const studentName = state.studentName || 'Salahaddin University Student';
    const collegeName = colleges[state.collegeIdx || 0] || colleges[0];

    const weakAreas = [];
    if (res.listening < 15) weakAreas.push({ label: 'Listening', nav: 'audio', score: res.listening });
    if (res.speaking < 15) weakAreas.push({ label: 'Speaking', nav: 'speaking', score: res.speaking });
    if (res.reading < 15) weakAreas.push({ label: 'Reading', nav: 'coursebook', score: res.reading });
    if (res.writing < 15) weakAreas.push({ label: 'Writing', nav: 'grammar', score: res.writing });

    root.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:20px;max-width:880px;margin:0 auto;">
        <div class="card" style="text-align:center;border-top:6px solid ${res.passed ? 'var(--success)' : 'var(--danger)'};">
          <span class="pill ${res.passed ? 'pill-green' : 'pill-red'}" style="font-size:0.9rem;padding:6px 16px;">
            ${res.passed ? t('passLabel', lang) : t('failLabel', lang)}
          </span>
          <div style="font-size:3.6rem;font-weight:800;margin:10px 0 4px;color:${res.passed ? 'var(--success)' : 'var(--danger)'};">${res.total}%</div>
          <p style="margin:0 0 18px;color:var(--text-secondary);">
            ${res.passed
              ? (lang === 'ku' ? 'پیرۆزە! تۆ سەرکەوتووانە لەم تاقیکردنەوەیە دەرچوویت (نمرەی دەرچوون ٦٠٪ یان زیاتر).' : lang === 'ar' ? 'مبارك! لقد اجتزت هذا الاختبار بنجاح (درجة النجاح 60% فأكثر).' : 'Congratulations! You passed Theme 1 Assessment (60%+ threshold achieved).')
              : (lang === 'ku' ? 'نمرەکەت کەمترە لە ٦٠٪ — پێویستە پێداچوونەوە بە بەشە لاوازەکاندا بکەیت و دووبارە تاقیکردنەوە بکەیتەوە.' : lang === 'ar' ? 'درجتك أقل من 60% — يرجى مراجعة المهارات الضعيفة أدناه وإعادة الاختبار بنموذج آخر.' : 'Score is below the 60% passing mark. Review the weak skills highlighted below and retake!')}
          </p>

          <div class="grid-4" style="margin-bottom:18px;">
            ${[
              { name: 'Listening', val: res.listening },
              { name: 'Speaking', val: res.speaking },
              { name: 'Reading', val: res.reading },
              { name: 'Writing', val: res.writing },
            ].map(sk => `
              <div style="padding:14px;border-radius:14px;background:var(--bg);border:1.5px solid ${sk.val >= 15 ? 'var(--success)' : 'var(--danger)'};">
                <div style="font-size:0.82rem;color:var(--text-muted);font-weight:700;">${sk.name}</div>
                <div style="font-size:1.5rem;font-weight:800;color:${sk.val >= 15 ? 'var(--success)' : 'var(--danger)'};">${sk.val} / 25</div>
              </div>
            `).join('')}
          </div>

          ${weakAreas.length ? `
            <div style="padding:16px;border-radius:14px;background:var(--danger-soft);text-align:start;margin-bottom:16px;">
              <strong style="color:var(--danger);display:block;margin-bottom:8px;">
                ${lang === 'ku' ? 'بەشە لاوازەکان بۆ پێداچوونەوە:' : lang === 'ar' ? 'الأقسام التي تحتاج مراجعة:' : 'Weak Sections Recommended for Review:'}
              </strong>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                ${weakAreas.map(w => `
                  <button class="btn btn-sm btn-crimson" data-review-nav="${w.nav}">Review ${w.label} (${w.score}/25) →</button>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
            <button class="btn btn-primary" id="backToVersionsBtn">${icon('repeat', 16)} Choose Another Exam Version</button>
            ${res.passed ? `<button class="btn btn-outline" id="printCertBtn">${icon('download', 16)} Print Certificate</button>` : ''}
          </div>
        </div>

        ${res.passed ? `
          <div class="certificate-box">
            <div style="display:flex;justify-content:center;margin-bottom:10px;">${renderRelaLogo(66)}</div>
            <div style="font-size:0.82rem;letter-spacing:0.14em;text-transform:uppercase;color:#012169;font-weight:800;">Salahaddin University-Erbil • RELA / Verba</div>
            <h2 style="font-family:var(--font-display);font-size:1.8rem;margin:8px 0;color:#C8102E;">Certificate of Achievement</h2>
            <p style="margin:6px 0;color:#334155;">This certifies that</p>
            <div style="font-size:1.55rem;font-weight:800;color:#012169;margin:6px 0;">${studentName}</div>
            <div style="font-size:0.92rem;color:#475569;margin-bottom:12px;">${collegeName} — First-Year General English</div>
            <p style="margin:0;font-size:0.95rem;">successfully passed <strong>Theme 1: Education (${res.code})</strong> with an overall score of <strong>${res.total}%</strong> across Listening, Speaking, Reading, and Writing.</p>
            <div style="margin-top:16px;font-size:0.8rem;color:#64748b;">Issued on ${res.date} • Passing Mark: 60%</div>
          </div>
        ` : ''}
      </div>
    `;

    root.querySelector('#backToVersionsBtn').addEventListener('click', () => {
      activeExamId = null;
      renderSelector();
    });
    const printBtn = root.querySelector('#printCertBtn');
    if (printBtn) printBtn.addEventListener('click', () => window.print());
    root.querySelectorAll('[data-review-nav]').forEach(btn => {
      btn.addEventListener('click', () => actions.navigate(btn.dataset.reviewNav));
    });
  }

  if (activeExamId && examResult) {
    renderResultScreen(ASSESSMENTS.find(e => e.id === activeExamId), examResult);
  } else if (activeExamId) {
    renderExamPaper();
  } else {
    renderSelector();
  }
}
