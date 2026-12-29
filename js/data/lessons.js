// RELA — Exact Textbook + Official Salahaddin University Teacher's Book Mirror (Theme 1: Education, pp. 4–39)
// Includes official objectives, methodology tips, missing transcripts, exact answer keys, tables, and interactive exercises

export const LESSONS = [
  // ==================== INTRODUCTION ====================
  {
    code: 'Intro',
    section: 'Overview',
    page: '4–9',
    title: { en: 'Introduction & Book Map', ku: 'پێشەکی و نەخشەی کتێبەکە', ar: 'المقدمة وخريطة الكتاب' },
    subtitle: { en: 'General English for University Students — Salahaddin University-Erbil', ku: 'ئینگلیزی گشتی بۆ قوتابیانی زانکۆی سەلاحەدین - هەولێر', ar: 'اللغة الإنجليزية العامة لطلبة جامعة صلاح الدين - أربيل' },
    photos: ['./media/images/intro_graduates.jpg', './media/images/cover_whiteboard.jpg', './media/images/cover_classroom.jpg'],
    smartboardId: 'listening-intro',
    audioIds: [],
    objectives: {
      en: [
        'Understand the 4-skill, 5-lesson academic cycle of General English for University Students.',
        'Master the Theme 1 Book Map (Listening, Speaking, Reading, Writing + Everyday English, Quiz, Portfolio).',
        'Learn how the Salahaddin University Task Force adapted this course specifically for first-year students in Kurdistan.',
      ],
      ku: [
        'تێگەیشتن لە سیستەمی ٤ کارامەیی و ٥ وانەی کتێبی General English for University Students.',
        'شارەزابوون لە نەخشەی یەکەی یەکەم (گوێگرتن، قسەکردن، خوێندنەوە، نووسین + ئینگلیزی ڕۆژانە، تاقیکردنەوە، پۆرتفۆلیۆ).',
        'ئاشنابوون بە پێکهاتەی کۆرسەکە کە لیژنەی زانکۆی سەلاحەدین تایبەت بۆ قۆناغی یەکەم ئامادەی کردووە.',
      ],
      ar: [
        'فهم دورة الدروس الخمسة للمهارات الأكاديمية الأربع في كتاب General English for University Students.',
        'إتقان خريطة الوحدة الأولى (الاستماع، المحادثة، القراءة، الكتابة + الإنجليزية اليومية، الاختبار، وملف الإنجاز).',
        'التعرف على منهجية فريق جامعة صلاح الدين المصممة خصيصاً لطلبة المرحلة الأولى.',
      ],
    },
    teacherTip: {
      en: 'Official Teacher’s Book Credit & Insight: Adapted by the Salahaddin University-Erbil Task Force (Dr Ibrahim I. Hamaresh, Dr Fatima R. Hassan, Dr Ali M. Jukil, Dr Himdad A. Muhammed; Authors: Terry & Anna Phillips with Nicholas Regan, Garnet Education 2012). Key Secret: 80–90% of academic English is written and spoken in the Present Simple!',
      ku: 'تێبینی فەرمی کتێبی مامۆستا: ئەم پرۆگرامە لەلایەن لیژنەی زانکۆی سەلاحەدین (د. ئیبراهیم ئی. هەمەڕەش، د. فاتیمە ڕ. حەسەن، د. عەلی م. جوکل، د. هیمداد ع. محەمەد) گونجێنراوە. نهێنی گرنگ: ٨٠–٩٠٪ی ئینگلیزی ئەکادیمی لە کاتی ڕانەبردووی سادە (Present Simple) دایە!',
      ar: 'ملاحظة رسمية من كتاب المدرس: أُعدّ المنهج بالتعاون مع فريق جامعة صلاح الدين (د. إبراهيم همرش، د. فاطمة حسن، د. علي جوكل، د. همداد محمد). سرّ مهم: ٨٠–٩٠٪ من الإنجليزية الأكاديمية تستخدم زمن المضارع البسيط!',
    },
    explanation: {
      en: 'General English for University Students is specially designed for first-year students across all colleges at Salahaddin University-Erbil. Theme 1 (Education) develops all four academic skills: Listening to lectures, Speaking in tutorials/seminars, Reading for research, and Writing assignments. Each skill section follows a 5-lesson cycle (Vocabulary → Real-time practice → Learning skills → Grammar → Applying skills), plus Everyday English, Knowledge Quiz, and Portfolio.',
      ku: 'کتێبی General English for University Students بەتایبەتی بۆ قوتابیانی قۆناغی یەکەمی سەرجەم کۆلێژ و بەشەکانی زانکۆی سەلاحەدین دانراوە. یەکەی یەکەم (Education) هەر چوار کارامەییەکە گەشە پێ دەدات: گوێگرتن لە وانە، قسەکردن لە سیمینار، خوێندنەوە بۆ توێژینەوە، و نووسینی ڕاپۆرت. هەر بەشێک ٥ وانەی سەرەکی هەیە لەگەڵ Everyday English و Knowledge Quiz و Portfolio.',
      ar: 'صُمم كتاب General English for University Students خصيصاً لطلبة المرحلة الأولى في جميع كليات وأقسام جامعة صلاح الدين لتطوير المهارات الأربع: الاستماع للمحاضرات، المحادثة في الحلقات النقاشية، القراءة للبحث، والكتابة الأكاديمية. يتألف كل قسم من ٥ دروس متسلسلة إضافةً إلى الإنجليزية اليومية، اختبار المعرفة، وملف الإنجاز.',
    },
    bookMap: [
      { skill: 'Listening', topic: "Freshers' week", skills: 'Waiting for definitions', grammar: 'Defining (an X is a Y / X is -ing)', extra: 'Vowels /ɪ/ vs /iː/, /p/ vs /b/' },
      { skill: 'Speaking', topic: 'Systems of education', skills: 'Organizing a talk; choosing tense', grammar: 'Present simple vs Past simple', extra: 'Everyday English: Asking about words' },
      { skill: 'Reading', topic: 'Living and working at university', skills: 'Preparing to read; advice & instructions', grammar: 'Imperatives; present & past time phrases', extra: 'Knowledge Quiz: Education' },
      { skill: 'Writing', topic: 'A Personal Statement', skills: 'Spelling /iː/; organizing paragraphs; TOWER', grammar: 'Present simple vs Present continuous', extra: 'Portfolio: Activities and clubs' },
    ],
    vocabLesson: '1.1',
    exercises: [
      {
        type: 'mcq',
        title: { en: 'Check Your Understanding of the Book Structure', ku: 'تێگەیشتن لە پێکهاتەی کتێبەکە', ar: 'تحقق من فهمك لهيكل الكتاب' },
        items: [
          { q: 'How many core lessons are in each skill section (Listening, Speaking, Reading, Writing)?', options: ['3 lessons', '5 lessons', '10 lessons'], answer: 1 },
          { q: 'Which lesson in each section teaches key grammar points?', options: ['Lesson 1', 'Lesson 4', 'Lesson 5'], answer: 1 },
          { q: 'What is the main writing task at the end of Theme 1?', options: ['A Lab Report', 'A Personal Statement', 'An Encyclopedia Entry'], answer: 1 },
        ],
      },
    ],
  },

  // ==================== SECTION 1: LISTENING ====================
  {
    code: '1.1',
    section: 'Listening',
    page: '11',
    title: { en: '1.1 Vocabulary for Listening: Academic Life', ku: '١.١ وشەسازی بۆ گوێگرتن: ژیانی ئەکادیمی', ar: '1.1 مفردات الاستماع: الحياة الأكاديمية' },
    subtitle: { en: "Freshers' Week — Core University Vocabulary", ku: 'هەفتەی قۆناغی یەکەم — وشە سەرەکییەکانی زانکۆ', ar: 'أسبوع المستجدين — المفردات الجامعية الأساسية' },
    photos: ['./media/images/cover_whiteboard.jpg'],
    smartboardId: 'listening-intro',
    audioIds: ['1.1', '1.2', '1.3', '1.4'],
    objectives: {
      en: [
        'Recognize and pronounce 41 core university vocabulary items from Theme 1.',
        'Agree and disagree politely with opinions about education.',
        'Build semantic connections between related words (e.g., "in charge of" vs "responsible for").',
      ],
      ku: [
        'ناسینەوە و خوێندنەوەی ٤١ وشەی سەرەکی زانکۆیی لە یەکەی یەکەم.',
        'دەربڕینی هاوڕابوون و ناهاوڕابوون بە شێوەیەکی ئەکادیمی.',
        'دروستکردنی پەیوەندی مانایی نێوان وشەکان (وەک جیاوازی in charge of و responsible for).',
      ],
      ar: [
        'التعرف على ٤١ مفردة جامعية أساسية ونطقها بدقة.',
        'التعبير عن الموافقة والاختلاف حول الآراء التعليمية بأسلوب مهذب.',
        'بناء الروابط الدلالية بين الكلمات المتقاربة مثل in charge of و responsible for.',
      ],
    },
    teacherTip: {
      en: 'Teacher’s Book Note (p. 23): Your brain remembers words faster when you group them by meaning (e.g., subjects, opposites, campus places) rather than memorizing random alphabetical lists!',
      ku: 'تێبینی کتێبی مامۆستا (ل. ٢٣): مێشکت وشەکان خێراتر لەبیر دەمێنێت کاتێک بەپێی پەیوەندی مانا پۆلێنیان دەکەیت (وەک وانەکان، دژواتاکان، شوێنەکان) نەک بە تەنها لەبەرکردنی لیستی ئەلفوبێ!',
      ar: 'ملاحظة كتاب المدرس (ص ٢٣): يتذكر الدماغ المفردات أسرع عند ربطها دلالياً (المواد، الأضداد، الأماكن) بدلاً من الحفظ العشوائي!',
    },
    explanation: {
      en: 'Lesson 1.1 introduces 41 essential university words. Step 1 (Ex A): Listen to opinions about education and notice how students agree ("I think that’s true") or disagree ("Actually, I don’t agree"). Step 2 (Ex B): Practice placing academic words in context (academic year, semester, faculty, lecturer, staff, accommodation, campus, fresher). Step 3 (Ex C): Build semantic connections between pairs of words (opposites, categories, and usage differences like "in charge of" vs "responsible for").',
      ku: 'وانەی ١.١ چل و یەک وشەی سەرەکی زانکۆیی دەناسێنێت. هەنگاوی ١ (ڕاهێنانی A): گوێ لە بۆچوونەکان بگرە و بزانە چۆن هاوڕابوون یان ناهاوڕابوون دەردەبڕن. هەنگاوی ٢ (ڕاهێنانی B): دانانی وشە ئەکادیمییەکان لە ڕستەدا. هەنگاوی ٣ (ڕاهێنانی C): پەیوەندی نێوان جووتە وشەکان (دژواتا، هاوپۆل، و جیاوازی بەکارهێنانی in charge of و responsible for).',
      ar: 'يقدم الدرس ١.١ إحدى وأربعين مفردة جامعية أساسية. الخطوة ١: استمع للآراء وتعلم عبارات الموافقة والاختلاف. الخطوة ٢: أكمل الجمل بالمفردات الأكاديمية الصحيحة. الخطوة ٣: اربط بين أزواج الكلمات وافهم الفرق الدقيق بين in charge of و responsible for.',
    },
    vocabLesson: '1.1',
    exercises: [
      {
        type: 'cloze',
        title: { en: 'Exercise B: Complete each sentence with a word from the 1.1 list (Audio 1.3)', ku: 'ڕاهێنانی B: هەر ڕستەیەک بە وشەیەکی گونجاو پڕ بکەرەوە (ئۆدیۆی ١.٣)', ar: 'التمرين B: أكمل كل جملة بالكلمة المناسبة (صوت 1.3)' },
        wordBank: ['academic', 'semester', 'faculty', 'lecturer', 'staff', 'accommodation', 'campus', 'fresher'],
        items: [
          { before: 'a. The', after: 'year in my country starts in October.', answer: 'academic' },
          { before: 'b. When does the second', after: 'start? Is it in February?', answer: 'semester' },
          { before: 'c. Which', after: 'are you in? Education? Mathematics? Modern Languages?', answer: 'faculty' },
          { before: 'd. Which', after: 'gives the Science in Education lectures?', answer: 'lecturer' },
          { before: 'e. How many', after: 'are in the Faculty of Education? How many people work there?', answer: 'staff' },
          { before: 'f. Where is the student', after: 'at this university? Where do the students live?', answer: 'accommodation' },
          { before: 'g. This is a large', after: '. There are ten faculty buildings and a library.', answer: 'campus' },
          { before: 'h. A university student is called a', after: 'in the first year.', answer: 'fresher' },
        ],
      },
      {
        type: 'mcq',
        title: { en: 'Exercise C: Building Connections Between Words (Audio 1.4)', ku: 'ڕاهێنانی C: پەیوەندی نێوان وشەکان (ئۆدیۆی ١.٤)', ar: 'التمرين C: بناء الروابط بين الكلمات (صوت 1.4)' },
        items: [
          { q: 'What is the connection between "History" and "Mathematics"?', options: ['They are opposites.', 'They are both subjects.', 'They both teach.'], answer: 1 },
          { q: 'What is the connection between "begin" and "end"?', options: ['They are opposites.', 'They are both places.', 'A begin is an end.'], answer: 0 },
          { q: 'How do "in charge of" and "responsible for" differ?', options: ['"In charge of" goes with a place/people; "responsible for" goes with an action/thing.', 'They are complete opposites.', '"Responsible for" is a noun.'], answer: 0 },
        ],
      },
    ],
  },

  {
    code: '1.2',
    section: 'Listening',
    page: '12–13',
    title: { en: '1.2 Real-time Listening: A Speech of Welcome', ku: '١.٢ گوێگرتنی ڕاستەوخۆ: وتاری بەخێرهاتن', ar: '1.2 الاستماع الحي: خطاب ترحيب' },
    subtitle: { en: 'Greenhill University Staff & Campus Map', ku: 'ستافی زانکۆی گرینهیڵ و نەخشەی کەمپ', ar: 'كادر جامعة غرين هيل وخريطة الحرم الجامعي' },
    photos: ['./media/images/lecturer_blackboard.jpg', './media/images/university_building.jpg', './media/images/grad_girls.jpg'],
    smartboardId: 'listening-intro',
    audioIds: ['1.5', '1.6', '1.7'],
    dvdId: 'dvd-1',
    objectives: {
      en: [
        'Predict the content of a university welcome speech from visual clues and titles.',
        'Identify key university staff members (Dean, Bursar, Head of Year 1, Accommodation Manager, ISS).',
        'Locate 9 campus buildings on a map and understand spoken definitions in real time.',
      ],
      ku: [
        'پێشبینیکردنی ناوەڕۆکی وتاری بەخێرهاتنی زانکۆ لە ڕێگەی وێنە و ناونیشانەکانەوە.',
        'ناسینەوەی بەرپرسانی سەرەکی زانکۆ (ڕاگر، بەرپرسی دارایی، سەرۆکی قۆناغی ١، ISS).',
        'دیاریکردنی ٩ باڵەخانەی کەمپ لەسەر نەخشە و تێگەیشتن لە پێناسە وتراوەکان.',
      ],
      ar: [
        'التنبؤ بمحتوى خطاب الترحيب الجامعي من الصور والعناوين.',
        'التعرف على كبار المسؤولين الجامعيين ومهام كل منهم.',
        'تحديد مواقع ٩ مبانٍ في الحرم الجامعي وفهم التعريفات المنطوقة.',
      ],
    },
    teacherTip: {
      en: 'Teacher’s Book Campus Guide (p. 27): Remember ALL 9 campus locations — including ISS (International Student Support) for visa problems & extra English help, JCR/SCR for staff common rooms, and Admin Block for tuition fees!',
      ku: 'ڕێنمایی کتێبی مامۆستا (ل. ٢٧): هەر ٩ شوێنەکەی کەمپت لەبیر بێت — لەوانە ISS بۆ کێشەی ڤیزا و یارمەتی ئینگلیزی، JCR/SCR بۆ ژووری ستاف و مامۆستایان، و Admin Block بۆ کرێی خوێندن!',
      ar: 'دليل كتاب المدرس (ص ٢٧): تذكر جميع المباني التسعة بما فيها مكتب ISS لمشكلات التأشيرة والدعم الإضافي للغة الإنجليزية، وقاعتا JCR/SCR للكادر الأكاديمي.',
    },
    explanation: {
      en: 'In Lesson 1.2, you listen to two authentic university welcome talks: Mr Peter Beech introduces the key staff of the Faculty of Education, and Mrs Pat Pinner tours the campus map while defining essential terms (campus, resources, fees, Welfare Office, JCR, SCR, hall of residence, Students’ Union). Notice how speakers immediately explain difficult words in context!',
      ku: 'لە وانەی ١.٢ گوێ لە دوو وتاری بەخێرهاتنی زانکۆیی دەگریت: بەڕێز پیتەر بیچ ستافی کۆلێژەکە دەناسێنێت و خاتوو پینەر باڵەخانەکانی سەر نەخشەی کەمپ و پێناسە گرنگەکان ڕوون دەکاتەوە.',
      ar: 'في الدرس ١.٢ تستمع إلى خطابي ترحيب جامعيين: السيد بيتر بيتش يعرّف بالكادر الأكاديمي، والسيدة بينر تشرح مباني الحرم الجامعي مع تعريف كل مصطلح في سياقه.',
    },
    vocabLesson: '1.1',
    campusMap: true,
    exercises: [
      {
        type: 'match',
        title: { en: 'Exercise B3: Match Each Greenhill Staff Member to Their Role (Audio 1.5)', ku: 'ڕاهێنانی B3: هەر کارمەندێک ببەستەرەوە بە ئەرکەکەی (ئۆدیۆی ١.٥)', ar: 'التمرين B3: صل كل موظف بمسؤوليته (صوت 1.5)' },
        pairs: [
          { left: 'Peter Beech (Dean of Education)', right: 'Responsible for the Faculty of Education' },
          { left: 'Mrs Pearce (Bursar)', right: 'Deals with all the money and fees' },
          { left: 'Pat Pinner (Head of Year 1)', right: 'Responsible for the Year 1 schedule' },
          { left: 'Bill Heel (Accommodation Manager)', right: 'In charge of the halls of residence' },
          { left: 'Ben Hill (Resource Centre Manager)', right: 'Looks after the Resource Centre & helps find info' },
          { left: 'Tim Mills (Head of ISS)', right: 'Helps international students with problems' },
        ],
      },
      {
        type: 'match',
        title: { en: 'Exercise C: Match Words to Mrs Pinner’s Definitions (Audio 1.6)', ku: 'ڕاهێنانی C: وشەکان ببەستەرەوە بە پێناسەکانی خاتوو پینەر (ئۆدیۆی ١.٦)', ar: 'التمرين C: صل الكلمات بتعريفات السيدة بينر (صوت 1.6)' },
        pairs: [
          { left: '1. campus', right: 'the university buildings' },
          { left: '2. resources', right: 'things to help with studying' },
          { left: '3. fees', right: 'money for a course' },
          { left: '4. Welfare Office', right: 'place to go if you have problems' },
          { left: '5. JCR', right: 'Junior Common Room' },
          { left: '6. SCR', right: 'Senior Common Room' },
          { left: '7. hall of residence', right: 'accommodation for students on campus' },
          { left: '8. Students’ Union (SU)', right: 'special place for students' },
        ],
      },
    ],
  },

  {
    code: '1.3',
    section: 'Listening',
    page: '14',
    title: { en: '1.3 Learning New Listening Skills: Waiting for Spoken Definitions', ku: '١.٣ فێربوونی کارامەیی نوێی گوێگرتن: چاوەڕوانکردنی پێناسە', ar: '1.3 مهارات الاستماع الجديدة: انتظار التعريفات المنطوقة' },
    subtitle: { en: 'Definition Signals + /p/ vs /b/ + /ɪ/ vs /iː/', ku: 'ئاماژەکانی پێناسە + دەنگەکانی /p/ و /b/ + /ɪ/ و /iː/', ar: 'إشارات التعريف + الأصوات /p/ و /b/ + /ɪ/ و /iː/' },
    photos: [],
    smartboardId: 'listening-definitions',
    audioIds: ['1.8', '1.9', '1.10', '1.11', '1.12'],
    dvdId: 'dvd-2',
    objectives: {
      en: [
        'Recognize stressed syllables in 12 key university words.',
        'Wait for and catch spoken definitions after signal phrases (That means, In other words, which is).',
        'Distinguish voiceless /p/ vs voiced /b/ and short /ɪ/ vs long /iː/ in spoken English.',
      ],
      ku: [
        'ناسینەوەی بڕگە جەختلێکراوەکان (stressed syllables) لە ١٢ وشەی زانکۆییدا.',
        'چاوەڕوانکردن و گرتنی پێناسە وتراوەکان دوای دەستەواژەکانی That means و In other words.',
        'جیاکردنەوەی دەنگی /p/ لە /b/ و بزوێنی کورت /ɪ/ لە درێژ /iː/.',
      ],
      ar: [
        'تمييز المقاطع المشددة في ١٢ كلمة جامعية مفتاحية.',
        'التقاط التعريفات المنطوقة بعد إشارات التعريف (That means, In other words, which is).',
        'التمييز السمعي بين /p/ و /b/ وبين الحركة القصيرة /ɪ/ والطويلة /iː/.',
      ],
    },
    teacherTip: {
      en: 'Teacher’s Book Tip (pp. 28–30): Put a piece of paper in front of your mouth — when you say /p/ (pen, pay, campus), the paper moves from a puff of air; when you say /b/ (Ben, bursar, both), it stays still! Also listen to newly restored Track 1.9 (Mrs Pinner) below!',
      ku: 'ئامۆژگاری کتێبی مامۆستا (ل. ٢٨–٣٠): کاغەزێک لەبەردەم دەمت ڕابگرە — لە کاتی وتنی /p/ (pen, pay) هەوایەک دێتە دەرەوە و کاغەزەکە دەجوڵێت، بەڵام لە /b/ (Ben, both) ناجوڵێت! هەروەها گوێ لە تراکی ١.٩ی خاتوو پینەر بگرە کە لە کتێبی مامۆستاوە زیاد کراوە.',
      ar: 'نصيحة كتاب المدرس (ص ٢٨–٣٠): ضع ورقة أمام فمك؛ عند نطق /p/ (pen, pay) تتحرك الورقة بفعل دفقة الهواء، أما مع /b/ (Ben, both) فلا تتحرك! واستمع للمسار 1.9 المُضاف حديثاً من كتاب المدرس.',
    },
    explanation: {
      en: 'Skills Check: In academic English, lecturers often define a new term immediately after saying it. Listen carefully for signal phrases: "That means...", "That is / That’s...", "I mean...", "In other words...", "...which is / are...", or a short pause followed by the definition. Also practice hearing the contrast between soft /p/ (pen) vs voiced /b/ (Ben) and short /ɪ/ (fill) vs long /iː/ (feel).',
      ku: 'پشکنینی کارامەیی: مامۆستایان دوای بەکارهێنانی وشەی نوێ پێناسەی دەکەن بە دەستەواژەکانی That means، I mean، In other words، which is. هەروەها جیاوازی دەنگەکانی /p/ لەگەڵ /b/ و بزوێنی کورت /ɪ/ لەگەڵ درێژ /iː/ ڕاهێنان بکە.',
      ar: 'مهارة الاستماع: يعرّف المحاضرون الكلمات الجديدة مباشرة بعد ذكرها باستخدام عبارات مثل That means و In other words و I mean و which is. كما تتدرب على التمييز السمعي بين /p/ و /b/، وبين /ɪ/ القصيرة و /iː/ الطويلة.',
    },
    vocabLesson: '1.1',
    exercises: [
      {
        type: 'match',
        title: { en: 'Exercise B1: Match Academic Terms to Definitions', ku: 'ڕاهێنانی B1: زاراوە ئەکادیمییەکان بە پێناسەکانیان ببەستەرەوە', ar: 'التمرين B1: صل المصطلحات الأكاديمية بتعريفاتها' },
        pairs: [
          { left: 'a. assignment', right: 'a piece of work to do on your own' },
          { left: 'b. deadline', right: 'the time to give in an assignment' },
          { left: 'c. research', right: 'reading articles' },
          { left: 'd. journals', right: 'academic magazines' },
          { left: 'e. tutorial', right: 'a small discussion' },
        ],
      },
      {
        type: 'mcq',
        title: { en: 'Exercises C, D & E: Definitions & Sound Discrimination (Audio 1.10–1.12)', ku: 'ڕاهێنانەکانی C, D, E: پێناسەکان و جیاکردنەوەی دەنگەکان', ar: 'التمارين C, D, E: التعريفات وتمييز الأصوات' },
        items: [
          { q: 'What is a "vending machine" (Audio 1.10)?', options: ['A place to wash clothes', 'A machine with food and drink', 'A gym for exercise'], answer: 1 },
          { q: 'Choose the correct letters for "___ro___lem" (Audio 1.11):', options: ['b ... p', 'p ... b', 'b ... b'], answer: 1 },
          { q: 'Choose the correct letters for "cam___us" and "___ursar":', options: ['p / b', 'b / p', 'p / p'], answer: 0 },
          { q: 'Which group contains ONLY the long vowel /iː/ (Audio 1.12)?', options: ['in, begin, ill', 'fee, teach, mean, free, meet', 'it, give, fill'], answer: 1 },
        ],
      },
    ],
  },

  {
    code: '1.4',
    section: 'Listening',
    page: '15',
    title: { en: '1.4 Grammar for Listening: Defining', ku: '١.٤ ڕێزمان بۆ گوێگرتن: پێناسەکردن', ar: '1.4 قواعد الاستماع: التعريف' },
    subtitle: { en: 'Subject-Verb-Complement & Subject-Verb-Gerund', ku: 'پێناسەکردنی ناو و پێناسەکردنی کردار بە -ing', ar: 'تعريف الأسماء وتعريف الأفعال بصيغة -ing' },
    photos: [
      './media/images/def_cafeteria.jpg', './media/images/def_lecturehall.jpg', './media/images/def_lab.jpg',
      './media/images/def_degree.jpg', './media/images/def_graduate.jpg', './media/images/def_projector.jpg',
      './media/images/def_theatre.jpg', './media/images/def_sportscentre.jpg', './media/images/def_fieldtrip.jpg',
      './media/images/def_librarian.jpg',
    ],
    smartboardId: 'listening-definitions',
    audioIds: ['1.13', '1.14'],
    objectives: {
      en: [
        'Recognize and construct noun definitions using Subject + is + general word + extra details (SVC).',
        'Recognize and construct action definitions using Subject + means/is + gerund (-ing).',
      ],
      ku: [
        'دروستکردنی پێناسەی ناوەکان بە یاسای: ناو + is + وشەی گشتی + زانیاری زیادە.',
        'دروستکردنی پێناسەی کردارەکان بە یاسای: کردار + means / is + کردار-ing.',
      ],
      ar: [
        'بناء تعريفات الأسماء بنمط: الاسم + is + كلمة عامة + تفاصيل إضافية.',
        'بناء تعريفات الأفعال باستخدام صيغة المصدر (Gerund -ing) بعد means أو is.',
      ],
    },
    teacherTip: {
      en: 'Teacher’s Book Grammar Note (p. 31): Notice the difference between "A dean is a person..." (Noun Complement) and "Revising means going over..." (Gerund -ing). Never drop the article "a/an" before singular general words!',
      ku: 'تێبینی کتێبی مامۆستا (ل. ٣١): هەرگیز ئارتیکڵی a/an لە پێش وشە گشتییە تاکەکان (a person, a place, a machine) لەبیر مەکە، و دوای means هەمیشە کردارەکە بە -ing بنووسە.',
      ar: 'ملاحظة كتاب المدرس (ص ٣١): لا تنسَ أداة التنكير a/an قبل الكلمة العامة المفردة (a person/a place/a machine)، واستخدم دائماً -ing بعد means.',
    },
    explanation: {
      en: 'Two core structures for academic definitions: (1) Defining a NOUN: [Subject] + is + [general word: a place / a person / a machine / a text / a list] + [more information]. Example: "A projector is a machine for showing slides." (2) Defining an ACTION: [Subject] + means / is + [gerund -ing] + [more information]. Example: "Revising is going over something you studied before."',
      ku: 'دوو یاسای سەرەکی پێناسەکردن: (١) بۆ ناو: ناو + is + وشەیەکی گشتی (a place/a person/a machine/a list) + زانیاری زیادە. (٢) بۆ کردار: کردار + means / is + کردارێکی تر بە -ing + زانیاری زیادە.',
      ar: 'قاعدتان للتعريف الأكاديمي: (١) لتعريف اسم: الاسم + is + كلمة عامة (place/person/machine/list) + تفاصيل. (٢) لتعريف فعل: الفعل + means / is + فعل ينتهي بـ ing + تفاصيل.',
    },
    vocabLesson: '1.1',
    exercises: [
      {
        type: 'match',
        title: { en: 'Exercise A2: Match Audio 1.13 Definitions to the 10 Photographs', ku: 'ڕاهێنانی A2: پێناسەکانی ئۆدیۆی ١.١٣ ببەستەرەوە بە وێنەکان', ar: 'التمرين A2: صل تعريفات صوت 1.13 بالصور الجامعية' },
        pairs: [
          { left: 'A place for tennis, squash and football', right: 'a sports centre' },
          { left: 'A person in charge of a library', right: 'a librarian' },
          { left: 'A place for lectures', right: 'a lecture hall' },
          { left: 'A certificate for a university course', right: 'a degree' },
          { left: 'A self-service restaurant for students', right: 'a cafeteria' },
          { left: 'A place for experiments', right: 'a lab' },
          { left: 'A machine for showing PowerPoint slides', right: 'a projector' },
          { left: 'A person with a degree', right: 'a graduate' },
        ],
      },
      {
        type: 'match',
        title: { en: 'Exercise B: Defining Actions with Gerunds (Audio 1.14)', ku: 'ڕاهێنانی B: پێناسەکردنی کردارەکان (ئۆدیۆی ١.١٤)', ar: 'التمرين B: تعريف الأفعال (صوت 1.14)' },
        pairs: [
          { left: '1. revising', right: 'going over something you studied before' },
          { left: '2. contributing', right: 'taking part and giving your ideas' },
          { left: '3. parting', right: 'saying goodbye' },
          { left: '4. graduating', right: 'getting your degree and leaving university' },
          { left: '5. advising', right: 'telling someone what to do' },
          { left: '6. disagreeing', right: 'saying you don’t agree' },
        ],
      },
    ],
  },

  {
    code: '1.5',
    section: 'Listening',
    page: '16',
    title: { en: '1.5 Applying New Listening Skills: Living and Studying in Britain', ku: '١.٥ جێبەجێکردنی کارامەیی گوێگرتن: ژیان و خوێندن لە بەریتانیا', ar: '1.5 تطبيق مهارات الاستماع: العيش والدراسة في بريطانيا' },
    subtitle: { en: 'Six British Customs vs Kurdish Culture', ku: 'شەش دابونەریتی بەریتانی و بەراوردکردنی بە کولتووری کوردی', ar: 'ست عادات بريطانية ومقارنتها بثقافتنا' },
    photos: [
      './media/images/customs_meeting.jpg', './media/images/customs_handshake.jpg',
      './media/images/customs_eyecontact.jpg', './media/images/customs_group.jpg',
      './media/images/customs_conference.jpg',
    ],
    smartboardId: 'listening-definitions',
    audioIds: ['1.15', '1.16'],
    dvdId: 'dvd-2',
    objectives: {
      en: [
        'Apply definition-listening skills to an authentic lecture about 6 British university customs.',
        'Compare British academic customs (titles, eye contact, social distance, participation) with Kurdish culture.',
      ],
      ku: [
        'جێبەجێکردنی کارامەیی گوێگرتن بۆ پێناسەکان لە وتارێکی ڕەسەن لەسەر ٦ دابونەریتی بەریتانی.',
        'بەراوردکردنی دابونەریتی زانکۆیی بەریتانی (نازناو، پەیوەندی چاو، مەودای کۆمەڵایەتی) لەگەڵ کولتووری کوردی.',
      ],
      ar: [
        'تطبيق مهارة التقاط التعريفات على محاضرة حول ٦ عادات جامعية بريطانية.',
        'مقارنة الأعراف الجامعية البريطانية بثقافتنا المحلية.',
      ],
    },
    teacherTip: {
      en: 'Teacher’s Book Cultural Note (p. 33): In the UK, "Professor" is ONLY for the Head of a university department (very senior), whereas "Doctor" is for anyone with a PhD, and "Mr/Mrs/Ms" MUST go with the surname — never say "Mr John"!',
      ku: 'تێبینی کولتووری کتێبی مامۆستا (ل. ٣٣): لە بەریتانیا نازناوی Professor تەنها بۆ پلەیەکی زۆر باڵای سەرۆک بەشە، و هەرگیز نابێت Mr/Mrs/Dr لەگەڵ ناوی یەکەم بەکاربهێنیت — هەمیشە لەگەڵ ناوی خێزانی (وەک Mr Williams)!',
      ar: 'ملاحظة ثقافية من كتاب المدرس (ص ٣٣): في بريطانيا يُستخدم لقب Professor لمنصب أكاديمي رفيع فقط، ولا يُستخدم Mr/Mrs/Dr أبداً مع الاسم الأول بل مع اسم العائلة فقط!',
    },
    explanation: {
      en: 'Mr Tim Mills (Head of ISS) explains six vital British university customs: (1) Greetings & Titles (always Title + Surname, e.g., Mr Williams; Dr only for PhD; Professor for Head of Dept), (2) Handshakes (not daily with classmates), (3) Eye contact (direct eye contact shows respect), (4) Social distance (~60 cm / arm’s length), (5) Gender equality (equal pay and status), and (6) Participation (answering and asking questions in lectures & tutorials). Compare these thoughtfully with Kurdish culture!',
      ku: 'بەڕێز تیم میڵز شەش دابونەریتی زانکۆیی بەریتانی ڕوون دەکاتەوە: سڵاوکردن و بەکارهێنانی نازناو لەگەڵ ناوی خێزانی، تۆقەکردن، پەیوەندی چاو (سەیرکردنی چاو نیشانەی ڕێزە)، مەودای کۆمەڵایەتی ٦٠ سم، یەکسانی ڕەگەزی، و بەشداریکردنی کارا لە وانەکاندا. بەراوردی بکە لەگەڵ کولتووری کوردی!',
      ar: 'يشرح السيد تيم ميلز ست عادات بريطانية: التحية واستخدام الألقاب مع اسم العائلة، المصافحة، التواصل البصري المباشر كدليل احترام، المسافة الاجتماعية ٦٠ سم، المساواة بين الجنسين، والمشاركة الفعالة في المحاضرات.',
    },
    vocabLesson: '1.1',
    exercises: [
      {
        type: 'mcq',
        title: { en: 'Exercise C: British Customs Comprehension Check (Audio 1.16)', ku: 'ڕاهێنانی C: پرسیارەکانی دابونەریتی بەریتانی (ئۆدیۆی ١.١٦)', ar: 'التمرين C: فهم العادات البريطانية (صوت 1.16)' },
        items: [
          { q: 'Which way of addressing a lecturer named John Williams is CORRECT in Britain?', options: ['Mr John', 'Mr Williams', 'Professor John'], answer: 1 },
          { q: 'In Britain, what should you do when speaking to your lecturer or Vice Chancellor?', options: ['Look down at the floor', 'Look them politely in the eye', 'Shake hands every morning'], answer: 1 },
          { q: 'How far apart do British colleagues usually stand?', options: ['10 cm', 'About 60 cm (arm’s length)', '2 metres'], answer: 1 },
          { q: 'What does "participation" mean in Mr Mills’ talk?', options: ['Staying completely silent', 'Taking part by asking and answering questions', 'Leaving early'], answer: 1 },
        ],
      },
    ],
  },

  // ==================== SECTION 2: SPEAKING ====================
  {
    code: '1.6',
    section: 'Speaking',
    page: '17',
    title: { en: '1.6 Vocabulary for Speaking: Education Systems', ku: '١.٦ وشەسازی بۆ قسەکردن: سیستەمەکانی خوێندن', ar: '1.6 مفردات المحادثة: أنظمة التعليم' },
    subtitle: { en: 'Schooling Debate, Dialogues & Phonetic Symbols', ku: 'گفتوگۆی قوتابخانە و هێما فۆنەتیکییەکان', ar: 'مناقشة المدارس والحوارات والرموز الصوتية' },
    photos: [],
    smartboardId: 'speaking-systems',
    audioIds: ['1.17'],
    objectives: {
      en: [
        'Learn 36 speaking vocabulary items to discuss schools, exams, and teaching styles.',
        'Decode IPA phonetic transcriptions (/ɪ/ vs /iː/) between slashes in English dictionaries.',
      ],
      ku: [
        'فێربوونی ٣٦ وشەی قسەکردن بۆ باسکردنی قوتابخانە و تاقیکردنەوە و شێوازی وانەوتنەوە.',
        'خوێندنەوەی هێما فۆنەتیکییەکانی ناو فەرهەنگ لە نێوان دوو هێڵی لاردا (/.../).',
      ],
      ar: [
        'إتقان ٣٦ مفردة لمناقشة المدارس والامتحانات وأساليب التدريس.',
        'قراءة الرموز الصوتية IPA بين الخطين المائلين في القاموس.',
      ],
    },
    teacherTip: {
      en: 'Teacher’s Book Pronunciation Tip (p. 35): The two dots (ː) in /iː/ mean "hold the vowel longer" (seat /siːt/, feel /fiːl/), while /ɪ/ is short and relaxed (sit /sɪt/, fill /fɪl/).',
      ku: 'تێبینی دەربڕینی کتێبی مامۆستا (ل. ٣٥): دوو خاڵەکە (ː) لە /iː/ واتە دەنگەکە درێژ بکەرەوە (feel /fiːl/)، بەڵام /ɪ/ کورت و خێرایە (fill /fɪl/).',
      ar: 'نصيحة النطق من كتاب المدرس (ص ٣٥): النقطتان (ː) في /iː/ تعنيان إطالة الصوت (feel /fiːl/)، بينما /ɪ/ قصيرة وسريعة (fill /fɪl/).',
    },
    explanation: {
      en: 'Lesson 1.6 equips you with 36 speaking words for discussing education systems (compulsory, curriculum, drop a subject, mixed vs single-sex, punishment vs reward, sit/take/set an exam, treat as adults). Also learn to read phonetic transcriptions between slashes (/sɪt/ = sit, /fiː/ = fee).',
      ku: 'وانەی ١.٦ سی و شەش وشەی قسەکردن لەسەر سیستەمی خوێندن فێرت دەکات وەک compulsory، mixed، single-sex، sit/take an exam، treat. هەروەها فێرت دەکات چۆن خوێندنەوەی فۆنەتیکی ناو فەرهەنگ بخوێنیتەوە.',
      ar: 'يزودك الدرس ١.٦ بـ ٣٦ كلمة لمناقشة أنظمة التعليم مثل compulsory و mixed و single-sex و sit/take an exam، كما يعلمك قراءة الرموز الصوتية بين الخطين المائلين في القاموس.',
    },
    vocabLesson: '1.6',
    exercises: [
      {
        type: 'cloze',
        title: { en: 'Exercise B1: Complete the 4 Dialogues (Audio 1.17)', ku: 'ڕاهێنانی B1: چوار گفتوگۆکە تەواو بکە (ئۆدیۆی ١.١٧)', ar: 'التمرين B1: أكمل الحوارات الأربعة (صوت 1.17)' },
        wordBank: ['sit', 'take', 'compulsory', 'nursery', 'treated'],
        items: [
          { before: '1A. When do you', after: 'national examinations?', answer: 'sit' },
          { before: '1B. In Britain, we', after: 'them at 16 and at 18.', answer: 'take' },
          { before: '2A. Is education', after: 'in your country? — Yes, up to the age of 16.', answer: 'compulsory' },
          { before: '3B. When I was three, I went to', after: 'school.', answer: 'nursery' },
          { before: '4B. Mr Jarvis was my best teacher. He', after: 'us as adults.', answer: 'treated' },
        ],
      },
      {
        type: 'mcq',
        title: { en: 'Exercise C: Decode the IPA Phonetic Words', ku: 'ڕاهێنانی C: وشەکان لە هێما فۆنەتیکییەکانەوە بناسەرەوە', ar: 'التمرين C: تعرف على الكلمات من رموزها الصوتية' },
        items: [
          { q: 'Which word is /iːt/ (long vowel) vs /ɪt/ (short vowel)?', options: ['eat / it', 'it / eat', 'ill / eel'], answer: 0 },
          { q: 'Which word matches /fiːl/ and /fɪl/?', options: ['fill / feel', 'feel / fill', 'feet / fit'], answer: 1 },
          { q: 'Which word matches /riːd/ and /miːt/?', options: ['rid / met', 'read / meet', 'red / mat'], answer: 1 },
        ],
      },
    ],
  },

  {
    code: '1.7',
    section: 'Speaking',
    page: '18',
    title: { en: '1.7 Real-time Speaking: Education in the UK', ku: '١.٧ قسەکردنی ڕاستەوخۆ: خوێندن لە بەریتانیا', ar: '1.7 المحادثة الحية: التعليم في المملكة المتحدة' },
    subtitle: { en: 'Syllable Counting, UK School Table & Model Talk', ku: 'ژماردنی بڕگەکان، خشتەی قوتابخانەکانی بەریتانیا و وتاری نموونەیی', ar: 'عدّ المقاطع وجدول المدارس البريطانية والحديث النموذجي' },
    photos: ['./media/images/girl_reading.jpg'],
    smartboardId: 'speaking-systems',
    audioIds: ['1.18', '1.19', '1.20', '1.21'],
    objectives: {
      en: [
        'Count syllables and place word stress accurately in education words.',
        'Deliver a short two-part talk: General UK/Kurdistan education facts (Present Simple) + Personal school history (Past Simple).',
        'Stress important content words (nouns & adjectives) louder and slower than grammar words.',
      ],
      ku: [
        'ژماردنی بڕگەکان و دانانی جەختی دروست لەسەر وشەکانی خوێندن.',
        'پێشکەشکردنی وتارێکی دوو بەشی: ڕاستی گشتی سیستەمی خوێندن + مێژووی قوتابخانەی خۆت.',
        'جەختکردنە سەر وشە گرنگەکان (ناو و ئاوەڵناو) بە دەنگی بەرزتر و هێواشتر.',
      ],
      ar: [
        'عدّ المقاطع الصوتية وتطبيق النبر الصحيح في مفردات التعليم.',
        'تقديم حديث قصير من جزأين: حقائق عامة (مضارع بسيط) وتجربة شخصية (ماضٍ بسيط).',
        'تشديد الكلمات المفتاحية (الأسماء والصفات) بصوت أوضح وأبطأ من حروف الجر.',
      ],
    },
    teacherTip: {
      en: 'Teacher’s Book Speaking Technique (p. 37): English speakers say important content words (nouns, verbs, adjectives) LOUDER, SLOWER, and with HIGHER intonation — while prepositions and articles (at, in, a, the) are quieter and faster! Listen to newly added Track 1.21 (Part 2 Personal School History) below.',
      ku: 'تەکنیکی قسەکردنی کتێبی مامۆستا (ل. ٣٧): ئینگلیزیزمانەکان وشە گرنگەکان (ناو و ئاوەڵناو) بەرزتر و هێواشتر دەڵێن، بەڵام ئامرازەکان (at, in, the) نزمتر و خێراتر! گوێ لە تراکی ١.٢١ی نوێ بگرە لە خوارەوە.',
      ar: 'تقنية التحدث من كتاب المدرس (ص ٣٧): يُنطق المتحدثون الكلمات الأساسية (الأسماء والصفات) بصوت أعلى وأبطأ وبنبرة مرتفعة، بينما تكون حروف الجر وأدوات التعريف أسرع وأهدأ! استمع للمسار 1.21 الجديد أدناه.',
    },
    explanation: {
      en: 'Study how a British student organizes a short seminar talk about education: first general facts about UK schools (Nursery 3–5, Primary 5–11, Secondary 11–16 with GCSEs, Sixth Form 16–18 with A levels) in Present Simple, followed by his personal history in Past Simple. Then prepare your own short talk about Kurdistan’s education system!',
      ku: 'فێربە قوتابییەکی بەریتانی چۆن وتارێک ڕێکدەخات: سەرەتا ڕاستییە گشتییەکان دەربارەی ٤ جۆری قوتابخانەی بەریتانیا بە Present Simple، پاشان ئەزموونی خۆی بە Past Simple. پاشان وتارێک لەسەر سیستەمی خوێندنی کوردستان ئامادە بکە!',
      ar: 'تعلّم كيف ينظم الطالب البريطاني حديثه: أولاً حقائق عامة عن المراحل الأربع في بريطانيا بالمضارع البسيط، ثم تجربته الشخصية بالماضي البسيط، بعدها جهّز حديثك عن التعليم في كوردستان.',
    },
    vocabLesson: '1.6',
    exercises: [
      {
        type: 'mcq',
        title: { en: 'Exercise A & B: Syllables & UK Education Table (Audio 1.18 & 1.20)', ku: 'ڕاهێنانی A و B: بڕگەکان و خشتەی خوێندنی بەریتانیا', ar: 'التمرين A و B: المقاطع وجدول التعليم البريطاني' },
        items: [
          { q: 'How many syllables are in "primary" and "nursery"?', options: ['1 syllable', '2 syllables', '3 syllables'], answer: 2 },
          { q: 'Which exams do British students take at the age of 16?', options: ['A levels', 'GCSEs', '11+ exam'], answer: 1 },
          { q: 'How long does secondary school last in Britain?', options: ['3 years', '5 years', '6 years'], answer: 1 },
          { q: 'Which exams do students take at the end of sixth form (age 18)?', options: ['GCSEs', 'A levels', 'No exams'], answer: 1 },
        ],
      },
    ],
  },

  {
    code: 'EE',
    section: 'Speaking',
    page: '19',
    title: { en: 'Everyday English: Asking About Words and Phrases', ku: 'ئینگلیزی ڕۆژانە: پرسیارکردن دەربارەی وشە و دەستەواژەکان', ar: 'الإنجليزية اليومية: السؤال عن الكلمات والعبارات' },
    subtitle: { en: '6 Survival Conversations for University Tutorials', ku: '٦ گفتوگۆی کرداری بۆ پۆل و گفتوگۆی زانکۆ', ar: '٦ محادثات عملية للحلقات الجامعية' },
    photos: ['./media/images/cover_classroom.jpg'],
    smartboardId: 'speaking-systems',
    audioIds: [],
    objectives: {
      en: [
        'Ask natural clarification questions about unknown words, abbreviations, and verb collocations in class.',
        'Use the exact collocations: TAKE an exam (not make) and DO an assignment.',
      ],
      ku: [
        'پرسیارکردنی سروشتی لە پۆلدا دەربارەی وشەی نوێ و کورتکراوەکان و هاوڕێیەتی کردارەکان.',
        'بەکارهێنانی هاوڕێیەتی دروست: TAKE an exam و DO an assignment.',
      ],
      ar: [
        'طرح أسئلة طبيعية للاستفسار عن الكلمات والاختصارات الجديدة في الصف.',
        'استخدام المتلازمات الصحيحة: TAKE an exam و DO an assignment.',
      ],
    },
    teacherTip: {
      en: 'Teacher’s Book Tip (p. 38): Memorize all 6 question frames ("What’s a...?", "What does ... mean?", "Why is it called...?") — lecturers love students who ask clear questions in English!',
      ku: 'ئامۆژگاری کتێبی مامۆستا (ل. ٣٨): ئەم ٦ قاڵبە پرسیارە لەبەر بکە — مامۆستایانی زانکۆ زۆر ڕێز لەو قوتابیانە دەگرن کە بە ئینگلیزی پرسیاری ڕوون دەکەن!',
      ar: 'نصيحة كتاب المدرس (ص ٣٨): احفظ قوالب الأسئلة الستة هذه؛ فالمحاضرون يقدّرون الطلبة الذين يطرحون أسئلة واضحة باللغة الإنجليزية.',
    },
    explanation: {
      en: 'Never be shy to ask your lecturer or classmates about new English words! Master these 6 natural patterns: "What’s a ...?", "What does GCSE mean?", "Does primary mean first?", "What are A levels?", "Why is it called sixth form?", and "Do you take an exam or make an exam?" (Remember: TAKE exams, DO assignments!).',
      ku: 'هەرگیز شەرم مەکە لە پرسیارکردن دەربارەی وشەی نوێ! ئەم ٦ شێوازە فێربە: What’s a...؟ What does ... mean؟ Does ... mean ...؟ Why is it called ...؟ و لەبیرت بێت: TAKE an exam و DO an assignment!',
      ar: 'لا تخجل من السؤال عن معاني الكلمات الجديدة! أتقن هذه الأنماط الستة وتذكر دائماً: نستخدم TAKE مع الامتحانات و DO مع التكاليف والواجبات!',
    },
    dialogues: [
      { n: 1, lines: ['A: What’s a nursery school?', 'B: It’s a school for young children.', 'A: How old are they?', 'B: They’re between three and five.'] },
      { n: 2, lines: ['A: What does GCSE mean?', 'B: It’s an abbreviation.', 'A: I know. But what does it mean?', 'B: It means General Certificate of Secondary Education.'] },
      { n: 3, lines: ['A: Does primary mean "first"?', 'B: Yes, it does.', 'A: So does secondary mean "second"?', 'B: That’s right.'] },
      { n: 4, lines: ['A: What are A levels?', 'B: They’re exams in Britain.', 'A: When do you take them?', 'B: You take them at 18.'] },
      { n: 5, lines: ['A: Is sixth form for 17- and 18-year-olds?', 'B: Yes, it is.', 'A: Why is it called sixth form?', 'B: Because it starts with the sixth year of secondary school.'] },
      { n: 6, lines: ['A: Do you take an exam or make an exam?', 'B: We use the verb take with exams.', 'A: And what about assignments?', 'B: You do assignments.'] },
    ],
    vocabLesson: '1.6',
    exercises: [
      {
        type: 'mcq',
        title: { en: 'Everyday English Quick Check', ku: 'پشکنینی خێرای ئینگلیزی ڕۆژانە', ar: 'اختبار سريع للإنجليزية اليومية' },
        items: [
          { q: 'Which verb goes correctly with "an exam"?', options: ['make an exam', 'take an exam', 'do an exam'], answer: 1 },
          { q: 'Which verb goes correctly with "assignments"?', options: ['make assignments', 'take assignments', 'do assignments'], answer: 2 },
          { q: 'What does the abbreviation GCSE stand for?', options: ['General Certificate of Secondary Education', 'Great College Study Exam', 'General Course for Student Entry'], answer: 0 },
        ],
      },
    ],
  },

  {
    code: '1.8',
    section: 'Speaking',
    page: '20',
    title: { en: '1.8 Learning New Speaking Skills: Giving General & Personal Information', ku: '١.٨ کارامەیی نوێی قسەکردن: زانیاری گشتی و کەسی', ar: '1.8 مهارات المحادثة الجديدة: المعلومات العامة والشخصية' },
    subtitle: { en: 'Minimal Pairs /ɪ/ vs /iː/, Organizing a Talk & Choosing Tense', ku: 'جیاکردنەوەی /ɪ/ و /iː/، ڕێکخستنی وتار و هەڵبژاردنی کات', ar: 'الأزواج الصوتية وتنظيم الحديث واختيار الزمن' },
    photos: [],
    smartboardId: 'speaking-systems',
    audioIds: [],
    explanation: {
      en: 'Skills Check 1 (Organizing a Talk): Always place GENERAL FACTS first, then PERSONAL EXPERIENCES, arranged chronologically (earliest to latest). Skills Check 2 (Choosing Tense): Use Present Simple for general facts that are true now, and Past Simple for your finished personal events in the past. Also practice minimal pairs: fill/feel, still/steal, will/wheel, list/least, ill/eel, sit/seat, this/these, hill/he’ll, his/he’s, is he/easy.',
      ku: 'پشکنینی کارامەیی ١: وتارەکەت بەم شێوەیە ڕێکبخە: سەرەتا ڕاستییە گشتییەکان (G)، پاشان ئەزموونی کەسی (P)، بە ڕیزبەندی کاتی. پشکنینی کارامەیی ٢: Present Simple بۆ ڕاستی گشتی، Past Simple بۆ ئەزموونی ڕابردوو.',
      ar: 'مهارة ١: نظّم حديثك بذكر الحقائق العامة (G) أولاً ثم التجارب الشخصية (P) بترتيب زمني. مهارة ٢: استخدم المضارع البسيط للحقائق العامة والماضي البسيط للأحداث الماضية.',
    },
    minimalPairs: [
      ['fill', 'feel'], ['still', 'steal'], ['will', 'wheel'], ['list', 'least'], ['ill', 'eel'],
      ['sit', 'seat'], ['this', 'these'], ['hill', "he'll"], ['his', "he's"], ['is he', 'easy'],
    ],
    objectives: {
      en: [
        'Organize a seminar talk cleanly: General Facts FIRST (G1–G4), then Personal Experience (P1–P5) in chronological order.',
        'Choose Present Simple for general facts and Past Simple for personal finished history.',
      ],
      ku: [
        'ڕێکخستنی وتاری سیمینار: سەرەتا ڕاستییە گشتییەکان (G1–G4) پاشان ئەزموونی کەسی (P1–P5) بە ڕیزبەندی کاتی.',
        'هەڵبژاردنی Present Simple بۆ ڕاستی گشتی و Past Simple بۆ ئەزموونی ڕابردوو.',
      ],
      ar: [
        'تنظيم الحديث الأكاديمي: الحقائق العامة أولاً (G1–G4) ثم التجارب الشخصية (P1–P5) بترتيب زمني.',
        'اختيار المضارع البسيط للحقائق والماضي البسيط للتجارب السابقة.',
      ],
    },
    teacherTip: {
      en: 'Official Teacher’s Book Exact Drama Order (p. 40): G1 Drama is a very important subject → G2 Children learn a lot about themselves in Drama → G3 Most secondary schools in Britain have Drama classes → G4 Some children take examinations in Drama at GCSE or A level → P1 I took Drama for GCSE → P2 We did a lot of drama games, and we put on a play every term → P3 I was the main person in one of the plays → P4 I wasn’t very good, but I had a lot of fun → P5 I got a good pass in the examination.',
      ku: 'ڕیزبەندی فەرمی کتێبی مامۆستا بۆ وتاری Drama (ل. ٤٠): سەرەتا ٤ ڕستەی گشتی (G1–G4 بە Present Simple) پاشان ٥ ڕستەی ئەزموونی کەسی (P1–P5 بە Past Simple). هەمیشە لە گشتییەوە بچۆ بۆ تایبەت!',
      ar: 'الترتيب الرسمي من كتاب المدرس لمثال الدراما (ص ٤٠): ٤ جمل حقائق عامة (G1–G4) بالمضارع البسيط، تليها ٥ جمل تجربة شخصية (P1–P5) بالماضي البسيط بترتيب زمني متسلسل.',
    },
    vocabLesson: '1.6',
    exercises: [
      {
        type: 'mcq',
        title: { en: 'Exercise B3: Classify All 9 Official Drama Sentences — General Fact (G) or Personal Experience (P)?', ku: 'ڕاهێنانی B3: هەر ٩ ڕستەکەی Drama پۆلێن بکە — ڕاستی گشتی (G) یان ئەزموونی کەسی (P)؟', ar: 'التمرين B3: صنّف الجمل التسع الرسمية — حقيقة عامة (G) أم تجربة شخصية (P)؟' },
        items: [
          { q: '1. "Drama is a very important subject."', options: ['G — General Fact (Present Simple)', 'P — Personal Experience (Past Simple)'], answer: 0 },
          { q: '2. "Children learn a lot about themselves in Drama."', options: ['G — General Fact (Present Simple)', 'P — Personal Experience (Past Simple)'], answer: 0 },
          { q: '3. "Most secondary schools in Britain have Drama classes."', options: ['G — General Fact (Present Simple)', 'P — Personal Experience (Past Simple)'], answer: 0 },
          { q: '4. "Some children take examinations in Drama at GCSE or A level."', options: ['G — General Fact (Present Simple)', 'P — Personal Experience (Past Simple)'], answer: 0 },
          { q: '5. "I took Drama for GCSE."', options: ['G — General Fact (Present Simple)', 'P — Personal Experience (Past Simple)'], answer: 1 },
          { q: '6. "We did a lot of drama games, and we put on a play every term."', options: ['G — General Fact (Present Simple)', 'P — Personal Experience (Past Simple)'], answer: 1 },
          { q: '7. "I was the main person in one of the plays."', options: ['G — General Fact (Present Simple)', 'P — Personal Experience (Past Simple)'], answer: 1 },
          { q: '8. "I wasn’t very good, but I had a lot of fun."', options: ['G — General Fact (Present Simple)', 'P — Personal Experience (Past Simple)'], answer: 1 },
          { q: '9. "I got a good pass in the examination."', options: ['G — General Fact (Present Simple)', 'P — Personal Experience (Past Simple)'], answer: 1 },
        ],
      },
    ],
  },

  {
    code: '1.9',
    section: 'Speaking',
    page: '21',
    title: { en: '1.9 Grammar for Speaking: Present Simple & Past Simple', ku: '١.٩ ڕێزمان بۆ قسەکردن: ڕانەبردووی سادە و ڕابردووی سادە', ar: '1.9 قواعد المحادثة: المضارع البسيط والماضي البسيط' },
    subtitle: { en: 'The Verb "be" vs Other Verbs — Kurdistan vs Britain', ku: 'کرداری be بەرامبەر کردارەکانی تر — کوردستان و بەریتانیا', ar: 'فعل الكينونة be مقابل الأفعال الأخرى' },
    photos: [],
    smartboardId: 'speaking-systems',
    audioIds: [],
    objectives: {
      en: [
        'Use the verb "be" (is/are/was/were + complement) accurately in Present and Past Simple.',
        'Master key irregular past verbs from Lesson 1.9: begin→began, take→took, mean→meant, leave→left.',
      ],
      ku: [
        'بەکارهێنانی دروستی کرداری be (is/are/was/were + تەواوکەر) لە ڕانەبردوو و ڕابردووی سادەدا.',
        'لەبەرکردنی کردارە ناڕێکە گرنگەکانی وانەی ١.٩: begin→began, take→took, mean→meant, leave→left.',
      ],
      ar: [
        'استخدام فعل الكينونة be مع المكمّل بدقة في المضارع والماضي البسيط.',
        'إتقان الأفعال الشاذة الأساسية من الدرس 1.9: begin→began, take→took, mean→meant, leave→left.',
      ],
    },
    teacherTip: {
      en: 'Teacher’s Book Note (p. 41): Notice that "be" takes a COMPLEMENT ("Education is compulsory"), while other verbs take an OBJECT ("Students take national exams"). Never mix "aren’t/wasn’t" with main base verbs!',
      ku: 'تێبینی کتێبی مامۆستا (ل. ٤١): کرداری be تەواوکەر وەردەگرێت، کردارەکانی تر بەرکار وەردەگرن. هەرگیز aren’t یان wasn’t لە پێش کرداری سادە مەنووسە!',
      ar: 'ملاحظة كتاب المدرس (ص ٤١): فعل be يأخذ مكمّلاً (Complement)، بينما تأخذ الأفعال الأخرى مفعولاً به (Object). لا تستخدم aren’t/wasn’t أبداً قبل الفعل المجرد!',
    },
    referenceTable: {
      title: { en: 'Official Irregular Past Verbs (Teacher’s Book p. 41)', ku: 'خشتەی فەرمی کردارە ناڕێکەکان (کتێبی مامۆستا ل. ٤١)', ar: 'جدول الأفعال الشاذة الرسمية (كتاب المدرس ص 41)' },
      headers: ['Base Form (Present)', 'Past Simple (V2)', 'Academic Example'],
      rows: [
        ['be (am / is / are)', 'was / were', 'I was good at primary school; the exams were fair.'],
        ['begin', 'began', 'The academic year began in October.'],
        ['take', 'took', 'I took ten GCSEs and three A levels.'],
        ['mean', 'meant', 'Going to university meant living away from home.'],
        ['leave', 'left', 'I didn’t leave school at 16; I left at 18.'],
        ['go', 'went', 'I went to secondary school in Erbil.'],
        ['have / get', 'had / got', 'I had a lot of fun and got a good pass.'],
      ],
    },
    explanation: {
      en: 'In English, every sentence uses either the verb BE (is/are/was/were + complement) or OTHER VERBS (begin/lasts/don’t take/started/took/didn’t leave + object). Use Present Simple to describe Kurdistan’s education system today, and Past Simple to describe your own school years!',
      ku: 'لە ئینگلیزیدا دوو جۆر کردار هەیە: کرداری be (is/are/was/were) و کردارەکانی تر (begin/lasts/started/took). Present Simple بۆ وەسفکردنی سیستەمی خوێندنی کوردستان ئێستا، و Past Simple بۆ باسکردنی ساڵانی قوتابخانەی خۆت.',
      ar: 'في الإنجليزية إما فعل الكينونة be أو الأفعال الأخرى. استخدم المضارع البسيط لوصف نظام التعليم في كوردستان اليوم، والماضي البسيط للحديث عن سنوات دراستك السابقة.',
    },
    vocabLesson: '1.6',
    exercises: [
      {
        type: 'cloze',
        title: { en: 'Exercises A & B: Present Simple (General) & Past Simple (Personal)', ku: 'ڕاهێنانی A و B: تەواوکردنی ڕستەکان بە کاتی گونجاو', ar: 'التمرينان A و B: أكمل الجمل بالزمن المناسب' },
        wordBank: ['is', 'lasts', "don't", 'was', 'started', "didn't"],
        items: [
          { before: '1. Education', after: 'compulsory up to grade 9 in Kurdistan.', answer: 'is' },
          { before: '2. Primary school', after: 'six years in Britain.', answer: 'lasts' },
          { before: '3. Young children', after: 'take national exams at nursery school.', answer: "don't" },
          { before: '4. I', after: 'good at English in primary school.', answer: 'was' },
          { before: '5. I', after: 'primary school at the age of six.', answer: 'started' },
          { before: '6. I', after: 'leave school at 16; I continued to university.', answer: "didn't" },
        ],
      },
    ],
  },

  {
    code: '1.10',
    section: 'Speaking',
    page: '22',
    title: { en: '1.10 Applying New Speaking Skills: What is a Good Teacher?', ku: '١.١٠ جێبەجێکردنی قسەکردن: مامۆستای باش کێیە؟', ar: '1.10 تطبيق مهارات المحادثة: ما هو المعلم الجيد؟' },
    subtitle: { en: 'Sound Review, Good vs Bad Teachers & Assignment 1 Talk', ku: 'پێداچوونەوەی دەنگ، مامۆستای باش و خراپ، و ئەرکی وتاری ١', ar: 'مراجعة الأصوات، صفات المعلم الجيد والسيئ، وتكليف الحديث ١' },
    photos: ['./media/images/good_teacher.jpg', './media/images/bad_teacher.jpg'],
    smartboardId: 'speaking-systems',
    audioIds: [],
    objectives: {
      en: [
        'Contrast qualities of good teachers vs bad teachers using accurate academic phrases.',
        'Deliver Assignment 1: A structured 2-part talk (General qualities in Present Simple + Best teacher you had in Past Simple).',
      ],
      ku: [
        'بەراوردکردنی سیفەتەکانی مامۆستای باش و مامۆستای خراپ بە دەستەواژەی ئەکادیمی ورد.',
        'پێشکەشکردنی ئەرکی ١: وتارێکی دوو بەشی (سیفەتی گشتی بە Present Simple + باشترین مامۆستات بە Past Simple).',
      ],
      ar: [
        'المقارنة بين صفات المعلم الجيد والسيئ باستخدام تعبيرات أكاديمية دقيقة.',
        'تقديم حديث التكليف ١: صفات المعلم الجيد (مضارع بسيط) ثم أفضل معلم درّسك (ماضٍ بسيط).',
      ],
    },
    teacherTip: {
      en: 'Teacher’s Book Rubric Reminder (p. 17 & p. 42): When presenting your talk, look up from your notes, make eye contact, speak loudly at a steady pace, introduce your topic clearly, and finish with a short conclusion!',
      ku: 'ئامۆژگاری کتێبی مامۆستا (ل. ١٧ و ٤٢): لە کاتی وتارەکەت سەیری چاوی گوێگران بکە، تەنها لە کاغەز مەخوێنەرەوە، بە دەنگی ڕوون و خێرایی گونجاو قسە بکە و پێشەکی و کۆتایی هەبێت!',
      ar: 'تذكير كتاب المدرس (ص ١٧ و ٤٢): أثناء إلقاء حديثك، ارفع نظرك عن الورقة، حافظ على التواصل البصري، تحدث بصوت واضح، وابدأ بمقدمة واختم بخاتمة موجزة.',
    },
    referenceTable: {
      title: { en: 'Official Good Teachers vs Bad Teachers Table (Teacher’s Book p. 42)', ku: 'خشتەی فەرمی مامۆستای باش بەرامبەر مامۆستای خراپ (کتێبی مامۆستا ل. ٤٢)', ar: 'الجدول الرسمي لصفات المعلم الجيد مقابل السيئ (كتاب المدرس ص 42)' },
      headers: ['Good Teachers (✓)', 'Bad Teachers (✗)'],
      rows: [
        ['Keep order calmly and fairly', 'Get angry, shout, and lose control'],
        ['Explain concepts clearly & answer questions', 'Do not explain clearly'],
        ['Show enthusiasm for their subject', 'Seem bored or unprepared'],
        ['Treat children/students as individuals', 'Belittle children and are sarcastic'],
        ['Have a good sense of humour & make eye contact', 'Are unfair and give harsh punishments'],
        ['Are patient, mark work, and return it quickly', 'Do not return marked work on time'],
      ],
    },
    explanation: {
      en: 'Combine everything from the Speaking section! Review /ɪ/ vs /iː/ (feel/ill, eat/eel, is he/his) and /b/ vs /p/ (bit/pit, buy/pie, cab/cap). Then analyze qualities of good teachers (keep order, patient, fair, treat students with respect, explain clearly) vs bad teachers (sarcastic, make fun of students, shout, unprepared), and record your Assignment 1 talk in the Speaking Studio!',
      ku: 'هەموو کارامەییەکانی قسەکردن کۆبکەرەوە! پێداچوونەوە بە دەنگەکان بکە، سیفەتەکانی مامۆستای باش (ڕێکخستنی پۆل، ڕێزگرتن، ڕوونکردنەوەی باش) و مامۆستای خراپ (گاڵتەکردن و تەوس / sarcastic) بەراورد بکە و وتارەکەت لە بەشی قسەکردن تۆمار بکە!',
      ar: 'اجمع كل مهارات المحادثة! راجع الأصوات، وقارن بين صفات المعلم الجيد (الحفاظ على النظام، الاحترام، الشرح الواضح) والمعلم السيئ (السخرية من الطلاب)، ثم سجّل حديث التكليف ١ في استوديو المحادثة!',
    },
    vocabLesson: '1.6',
    exercises: [
      {
        type: 'mcq',
        title: { en: 'Good vs Bad Teacher Traits & Sound Check', ku: 'سیفەتی مامۆستای باش و خراپ و پشکنینی دەنگ', ar: 'صفات المعلم الجيد والسيئ واختبار الأصوات' },
        items: [
          { q: 'What does "keep order" mean?', options: ['Make fun of students', 'Stop bad behaviour calmly', 'Give extra homework'], answer: 1 },
          { q: 'What does "sarcastic" mean?', options: ['Making unkind fun of someone', 'Treating students as adults', 'Helping weak learners'], answer: 0 },
          { q: 'In Assignment 1, which tense should you use when describing the best teacher you EVER HAD?', options: ['Present Simple', 'Past Simple', 'Imperative'], answer: 1 },
        ],
      },
    ],
  },

  // ==================== SECTION 3: READING ====================
  {
    code: '1.11',
    section: 'Reading',
    page: '23',
    title: { en: '1.11 Vocabulary for Reading: English-English Dictionaries', ku: '١.١١ وشەسازی بۆ خوێندنەوە: فەرهەنگی ئینگلیزی-ئینگلیزی', ar: '1.11 مفردات القراءة: قواميس إنجليزي-إنجليزي' },
    subtitle: { en: 'Computer Words, Primary vs Secondary Research & Dictionary Entries', ku: 'وشەکانی کۆمپیوتەر، توێژینەوەی سەرەتایی و لاوەکی، و خوێندنەوەی فەرهەنگ', ar: 'مصطلحات الحاسوب، البحث الأولي والثانوي، ومداخل القاموس' },
    photos: [],
    smartboardId: 'reading-research',
    audioIds: [],
    objectives: {
      en: [
        'Use 9 core computer & Internet terms (domain, search engine, portal, virus, link, password).',
        'Distinguish Primary Research (your own experiments/data) from Secondary Research (books/articles).',
        'Read English-English dictionary entries including stress marks (ˈ) and multiple parts of speech.',
      ],
      ku: [
        'بەکارهێنانی ٩ وشەی سەرەکی کۆمپیوتەر و ئینتەرنێت.',
        'جیاکردنەوەی توێژینەوەی سەرەتایی (Primary) لە لاوەکی (Secondary).',
        'خوێندنەوەی مەدخەلی فەرهەنگی ئینگلیزی-ئینگلیزی و هێمای جەخت (ˈ).',
      ],
      ar: [
        'استخدام مصطلحات الحاسوب والإنترنت التسعة بدقة.',
        'التمييز بين البحث الأولي (تجاربك الخاصة) والبحث الثانوي (قراءة المصادر).',
        'قراءة مداخل القاموس الإنجليزي وعلامة النبر (ˈ) وتعدد أقسام الكلام.',
      ],
    },
    teacherTip: {
      en: 'Teacher’s Book Dictionary Tip (p. 44): Many English two-syllable words change stress depending on part of speech! "REcord" (/ˈrekɔːd/) = noun, while "reCORD" (/rɪˈkɔːd/) = verb.',
      ku: 'تێبینی کتێبی مامۆستا (ل. ٤٤): لە وشەی دوو بڕگەییدا جەختەکە مانا دەگۆڕێت: ˈrecord ناوە (تۆمار)، بەڵام reˈcord کردارە (تۆمارکردن).',
      ar: 'نصيحة القاموس من كتاب المدرس (ص ٤٤): يتغير موضع النبر في بعض الكلمات حسب نوعها: ˈrecord اسم (سجل)، بينما reˈcord فعل (يسجّل).',
    },
    explanation: {
      en: 'Lesson 1.11 teaches 38 reading & research words, including 9 essential computer terms (domain, search engine, Internet, webpage, website, portal, virus, link, password). It also explains Primary Research (doing experiments yourself and recording/analyzing data) vs Secondary Research (reading other people’s books and articles). Finally, learn how dictionary entries show part of speech (n/v/adj/adv), stress mark (\'), and multiple meanings (e.g., record as noun vs verb).',
      ku: 'وانەی ١.١١ سی و هەشت وشەی خوێندنەوە و توێژینەوە فێرت دەکات: ٩ وشەی کۆمپیوتەر و جیاوازی توێژینەوەی سەرەتایی (Primary: تاقیکردنەوەی خۆت) و لاوەکی (Secondary: خوێندنەوەی سەرچاوەی کەسانی تر). هەروەها چۆنیەتی خوێندنەوەی فەرهەنگ وەک وشەی record کە وەک ناو و کردار دەنگی دەگۆڕێت.',
      ar: 'يقدم الدرس ١.١١ مفردات القراءة والحاسوب والفرق بين البحث الأولي (إجراء التجارب بنفسك) والبحث الثانوي (قراءة مصادر الآخرين)، وكيفية قراءة مداخل القاموس مثل record (اسم وفعل).',
    },
    vocabLesson: '1.11',
    exercises: [
      {
        type: 'match',
        title: { en: 'Exercise A: Match the 9 Computer Words to Their Meanings', ku: 'ڕاهێنانی A: ٩ وشەی کۆمپیوتەر ببەستەرەوە بە واتاکانیان', ar: 'التمرين A: صل مصطلحات الحاسوب التسعة بمعانيها' },
        pairs: [
          { left: '1. domain', right: 'a type of website, e.g., .ac = an academic website' },
          { left: '2. search engine', right: 'a program which finds websites and webpages' },
          { left: '3. (the) Internet', right: 'the way computers in different locations share information' },
          { left: '4. webpage', right: 'one page on a website' },
          { left: '5. website', right: 'a set of webpages on the world wide web' },
          { left: '6. portal', right: 'an entrance on the Internet to a set of resources' },
          { left: '7. virus', right: 'a program which damages computer documents' },
          { left: '8. link', right: 'a connection between two Internet documents' },
          { left: '9. password', right: 'a way of protecting your computer or documents' },
        ],
      },
      {
        type: 'cloze',
        title: { en: 'Exercise B: Primary vs Secondary Research Cloze', ku: 'ڕاهێنانی B: پڕکردنەوەی دەقەکە دەربارەی توێژینەوە', ar: 'التمرين B: أكمل النص حول البحث العلمي' },
        wordBank: ['topic', 'secondary', 'primary', 'experiment', 'recording', 'data'],
        items: [
          { before: 'You must write 2,000 words on a particular', after: 'by next Tuesday.', answer: 'topic' },
          { before: 'Research in the library or on the Internet is called', after: 'research.', answer: 'secondary' },
          { before: 'Sometimes you must do', after: 'research ("first" research).', answer: 'primary' },
          { before: 'It means doing an', after: 'yourself...', answer: 'experiment' },
          { before: '...and', after: 'the results.', answer: 'recording' },
          { before: 'You must then analyze your', after: '.', answer: 'data' },
        ],
      },
    ],
  },

  {
    code: '1.12',
    section: 'Reading',
    page: '24–25',
    title: { en: '1.12 Real-time Reading: Life ... at University', ku: '١.١٢ خوێندنەوەی ڕاستەوخۆ: ژیان لە زانکۆدا', ar: '1.12 القراءة الحية: الحياة في الجامعة' },
    subtitle: { en: 'Full 5-Section Magazine Article + Clickable Trilingual Glossary', ku: 'وتاری تەواوی ٥ بەشەکە + فەرهەنگی سێ‌زمانەی ڕاستەوخۆ', ar: 'المقال الكامل من ٥ أقسام + قاموس ثلاثي فوري' },
    photos: ['./media/images/cover_dorm.jpg', './media/images/teacher_students.jpg', './media/images/library_students.jpg', './media/images/life_woman.jpg'],
    smartboardId: 'reading-research',
    audioIds: [],
    objectives: {
      en: [
        'Predict article content using headings and visual layout before reading in detail.',
        'Extract practical advice for freshers across 5 areas of university life and deduce word meaning in context.',
      ],
      ku: [
        'پێشبینیکردنی ناوەڕۆکی وتار بە سەردێڕ و وێنەکان پێش خوێندنەوەی ورد.',
        'دەرهێنانی ئامۆژگارییە کردارییەکانی ٥ بەشەکەی ژیانی زانکۆ و دۆزینەوەی مانای وشە لە ناو دەقدا.',
      ],
      ar: [
        'التنبؤ بمحتوى المقال من العناوين والصور قبل القراءة التفصيلية.',
        'استخلاص نصائح الحياة الجامعية الخمس واستنتاج معاني المفردات من السياق.',
      ],
    },
    teacherTip: {
      en: 'Official Teacher’s Book Model Notes & Critical Thinking (p. 45): Rule of thumb for university success = 2 hours of private study for EVERY 1 hour of lecture! Official Critical Thinking Essay Practice: "Schools are like prisons. Discuss." (Research facts, compare viewpoints, then give your informed opinion!)',
      ku: 'تێبینی فەرمی کتێبی مامۆستا (ل. ٤٥): یاسای سەرکەوتنی زانکۆ = بۆ هەر ١ کاتژمێر وانەی پۆل، ٢ کاتژمێر خوێندنی تایبەتی خۆت بکە! بابەتی فەرمی بیرکردنەوەی ڕەخنەگرانە: "Schools are like prisons. Discuss."',
      ar: 'ملاحظات كتاب المدرس الرسمية (ص ٤٥): قاعدة النجاح الجامعي = ساعتان من الدراسة الذاتية مقابل كل ساعة محاضرة! وموضوع التفكير النقدي الرسمي للتدريب: "Schools are like prisons. Discuss."',
    },
    explanation: {
      en: 'Read the 5-section magazine article "Life ... at university" carefully. Notice how every section starts with a clear heading describing how university life differs from school life, followed by practical advice using imperatives. Click any underlined word to hear it and see its Kurdish & Arabic meaning!',
      ku: 'وتاری پێنج بەشەکەی "Life ... at university" بخوێنەرەوە. سەرنج بدە هەر بەشێک بە سەردێڕێک دەستپێدەکات کە جیاوازی زانکۆ و قوتابخانە ڕوون دەکاتەوە. کلیک لەسەر هەر وشەیەکی ژێرهێڵکراو بکە بۆ بیستنی دەنگ و بینینی مانا کوردی و عەرەبییەکەی!',
      ar: 'اقرأ المقال المكون من ٥ أقسام حول الحياة الجامعية. لاحظ كيف يبدأ كل قسم بعنوان واضح ويقدم نصائح عملية. انقر على أي كلمة تحتها خط لسماع نطقها ورؤية معناها بالكردية والعربية!',
    },
    readingPassage: {
      heading: 'Life ... at university',
      subheading: 'University life is different from school life in many ways.',
      sections: [
        { num: 1, title: 'University life sometimes means living away from home.', body: 'In the past, your parents managed your life. Now, you are responsible for your own schedule, deadlines, and exams. Buy a calendar to remind you of important dates! Look after your health: eat sensibly, get enough sleep, and join extracurricular clubs to relax and make new friends.' },
        { num: 2, title: 'University life sometimes means sharing accommodation.', body: 'Many students live in halls of residence or shared flats with flatmates. Always respect other students and their possessions. Never use your flatmates’ food or equipment without permission, and always clean the shared kitchen and bathroom after using them.' },
        { num: 3, title: 'University life usually means working harder at your studies.', body: 'At school, teachers check your work every day. At university, you have fewer classroom hours, but you must do much more private study. Plan at least two to three hours of independent study for every lecture hour, and revise regularly instead of cramming.' },
        { num: 4, title: 'University life sometimes means learning new language skills.', body: 'You must listen carefully to long lectures, participate actively in small tutorials, read academic research efficiently, and write well-organized essays and reports. Practice all four skills every week!' },
        { num: 5, title: 'University life always means developing critical thinking.', body: 'At school, essay titles often ask you to describe facts. At university, lecturers expect you to compare ideas, research reliable facts and other people’s studies, evaluate evidence, and express an informed opinion of your own.' },
      ],
    },
    vocabLesson: '1.11',
    exercises: [
      {
        type: 'match',
        title: { en: 'Exercise C: Match Vocabulary in Context to Dictionary Definitions', ku: 'ڕاهێنانی C: وشەکانی ناو دەقەکە بە پێناسەکانیان ببەستەرەوە', ar: 'التمرين C: صل المفردات في السياق بتعريفاتها' },
        pairs: [
          { left: '1. sensibly', right: '(adv) in a correct or practical way' },
          { left: '2. extracurricular', right: '(adj) after lectures' },
          { left: '3. respect', right: '(v) show someone you have a good opinion of them' },
          { left: '4. efficiently', right: '(adv) with no waste of time' },
          { left: '5. opinion', right: '(n) personal idea or view' },
          { left: '6. permission', right: '(n) allowing someone to do something' },
          { left: '7. remind', right: '(v) make someone remember something' },
          { left: '8. manage', right: '(v) organize or control' },
        ],
      },
    ],
  },

  {
    code: '1.13',
    section: 'Reading',
    page: '26',
    title: { en: '1.13 Learning New Reading Skills: Reading Advice Leaflets', ku: '١.١٣ کارامەیی نوێی خوێندنەوە: خوێندنەوەی بڵاوکراوەکانی ڕێنمایی', ar: '1.13 مهارات القراءة الجديدة: قراءة نشرات النصائح' },
    subtitle: { en: 'Preparing to Read & Recognizing Advice and Instructions', ku: 'ئامادەکاری بۆ خوێندنەوە و ناسینەوەی ئامۆژگاری و ڕێنمایی', ar: 'الاستعداد للقراءة وتمييز النصائح والتعليمات' },
    photos: [],
    smartboardId: 'reading-research',
    audioIds: [],
    objectives: {
      en: [
        'Prepare effectively before reading leaflets by scanning headings and introductory sentences.',
        'Recognize imperatives and strong modal "must" used for advice and technical instructions.',
        'Master 10 essential academic verb-noun collocations from Theme 1.',
      ],
      ku: [
        'ئامادەکاری پێش خوێندنەوە بە سەیرکردنی سەردێڕ و پەرەگرافی یەکەم.',
        'ناسینەوەی فەرمان و کرداری must بۆ ئامۆژگاری و ڕێنمایی توند.',
        'فێربوونی ١٠ هاوڕێیەتی سەرەکی کردار و ناو لە یەکەی یەکەمدا.',
      ],
      ar: [
        'الاستعداد للقراءة بفحص العناوين والفقرة الافتتاحية للتنبؤ بالمحتوى.',
        'تمييز صيغة الأمر والفعل must في النصائح القوية والتعليمات.',
        'إتقان ١٠ متلازمات أكاديمية أساسية (فعل + اسم).',
      ],
    },
    teacherTip: {
      en: 'Teacher’s Book Note (p. 46): Notice that "must" is used in leaflets for VERY strong advice or strict rules (e.g., "You must attend all lectures"), while bare imperatives give direct steps ("Switch on the projector").',
      ku: 'تێبینی کتێبی مامۆستا (ل. ٤٦): وشەی must لە بڵاوکراوە زانکۆییەکاندا بۆ ئامۆژگاری زۆر بەهێز و یاسای ناچاری بەکاردێت، بەڵام فەرمانی سادە بۆ هەنگاوە ڕاستەوخۆکانە.',
      ar: 'ملاحظة كتاب المدرس (ص ٤٦): تُستخدم must في النشرات الجامعية للنصائح القوية جداً أو التعليمات الإلزامية، بينما تُستخدم صيغة الأمر للخطوات المباشرة.',
    },
    explanation: {
      en: 'Skills Check 1 (Preparing to read): (1) Read the title/heading and ask "What information is in this text?" (2) Read the introduction/first paragraph and check "Is my prediction correct?" Skills Check 2: Imperative verbs signal both ADVICE ("Buy a calendar. Don’t worry.") and INSTRUCTIONS ("Switch on the device.").',
      ku: 'پشکنینی کارامەیی ١: پێش خوێندنەوە، سەرەتا سەردێڕ و پەرەگرافی یەکەم بخوێنەرەوە بۆ پێشبینیکردن. پشکنینی کارامەیی ٢: فەرمان (Imperative) بۆ ئامۆژگاری (Buy a calendar) و ڕێنمایی (Switch on the device) بەکاردێت.',
      ar: 'مهارة ١: اقرأ العنوان والمقدمة أولاً للتنبؤ بمحتوى النص. مهارة ٢: نستخدم صيغة الأمر لإعطاء النصائح (Buy a calendar) والتعليمات (Switch on the device).',
    },
    vocabLesson: '1.11',
    exercises: [
      {
        type: 'match',
        title: { en: 'Exercise B2: Match Each Leaflet Title & Intro to Its Matching Paragraph', ku: 'ڕاهێنانی B2: سەردێڕی هەر بڵاوکراوەیەک بە بڕگە گونجاوەکەی ببەستەرەوە', ar: 'التمرين B2: صل عنوان كل نشرة بالفقرة المناسبة لها' },
        pairs: [
          { left: '1. Staff at Greenhill University', right: 'Mr Mills is in charge of ISS — go to him for extra English help.' },
          { left: '2. University Sports Club', right: 'Opening hours: 7.00 a.m.–10.00 p.m. Mon–Fri; 9.00 a.m.–6.00 p.m. Sat–Sun.' },
          { left: '3. Using the projector', right: 'Switch on the device → Switch on your laptop → Go to PowerPoint.' },
          { left: '4. IT Services and Support', right: 'All hall rooms have free Internet (not wireless — buy a cable).' },
          { left: '5. IMPORTANT NOTICE: Portable Electrical Equipment', right: 'Inspection day: leave electrical items on your desk (£1.10 each).' },
        ],
      },
      {
        type: 'match',
        title: { en: 'Teacher’s Book Extra: 10 Core Academic Verb-Noun Collocations (p. 46)', ku: 'ڕاهێنانی کتێبی مامۆستا: ١٠ هاوڕێیەتی کردار و ناو (ل. ٤٦)', ar: 'تمرين كتاب المدرس: ١٠ متلازمات أكاديمية أساسية (ص 46)' },
        pairs: [
          { left: '1. manage', right: 'your life' },
          { left: '2. eat', right: 'healthily' },
          { left: '3. respect', right: 'fellow students' },
          { left: '4. do', right: 'research' },
          { left: '5. miss', right: 'deadlines' },
          { left: '6. spend', right: 'time studying' },
          { left: '7. think', right: 'critically' },
          { left: '8. listen to', right: 'lectures' },
          { left: '9. participate in', right: 'tutorials' },
          { left: '10. write', right: 'essays' },
        ],
      },
    ],
  },

  {
    code: '1.14',
    section: 'Reading',
    page: '27',
    title: { en: '1.14 Grammar for Reading: Imperatives & Time Phrases', ku: '١.١٤ ڕێزمان بۆ خوێندنەوە: فەرمان و دەستەواژە کاتییەکان', ar: '1.14 قواعد القراءة: صيغة الأمر وعبارات الزمن' },
    subtitle: { en: 'Internet Safety Advice + Present vs Past Time Markers', ku: 'ئامۆژگاری سەلامەتی ئینتەرنێت + کاتەکانی ئێستا و ڕابردوو', ar: 'نصائح أمان الإنترنت + مؤشرات الحاضر والماضي' },
    photos: ['./media/images/laptop_man.jpg'],
    smartboardId: 'reading-research',
    audioIds: [],
    objectives: {
      en: [
        'Form positive and negative imperatives (Base verb / Always / Don’t / Never) for Internet safety advice.',
        'Distinguish present time markers from past time markers immediately when reading academic texts.',
      ],
      ku: [
        'دروستکردنی ڕستەی فەرمانی ئەرێنی و نەرێنی بۆ ئامۆژگاری سەلامەتی ئینتەرنێت.',
        'جیاکردنەوەی خێرای دەستەواژە کاتییەکانی ئێستا و ڕابردوو لە کاتی خوێندنەوەدا.',
      ],
      ar: [
        'صياغة جمل الأمر الإيجابية والسلبية لنصائح أمان الإنترنت.',
        'تمييز مؤشرات الزمن الحاضر والماضي بسرعة عند قراءة النصوص الأكاديمية.',
      ],
    },
    teacherTip: {
      en: 'Teacher’s Book Grammar Tip (p. 47): When a sentence starts with a time phrase like "At one time," or "Nowadays,", put a comma after it — it immediately tells the reader which tense to expect!',
      ku: 'ئامۆژگاری کتێبی مامۆستا (ل. ٤٧): کاتێک دەستەواژەی کات لە سەرەتای ڕستە دێت (وەک Nowadays, یان At one time,)، کۆما دوای دادەنێین و یەکسەر کاتی کردارەکە دیاری دەکات!',
      ar: 'نصيحة كتاب المدرس (ص ٤٧): عند بدء الجملة بعبارة زمنية مثل Nowadays, أو At one time, نضع فاصلة بعدها لتوجيه القارئ فوراً لزمن الجملة!',
    },
    referenceTable: {
      title: { en: '8 Official Internet Safety Advice Models (Teacher’s Book p. 47)', ku: '٨ ڕستەی فەرمی سەلامەتی ئینتەرنێت (کتێبی مامۆستا ل. ٤٧)', ar: '٨ جمل نموذجية رسمية لأمان الإنترنت (كتاب المدرس ص 47)' },
      headers: ['Rule #', 'Official Imperative Model Advice'],
      rows: [
        ['1', 'Always protect your computer with up-to-date anti-virus software.'],
        ['2', 'Never give your password or personal details to strangers online.'],
        ['3', 'Don’t open email attachments from people you do not know.'],
        ['4', 'Always change your passwords regularly and keep them secret.'],
        ['5', 'Don’t click on suspicious links or pop-up advertisements.'],
        ['6', 'Never download software from untrusted websites.'],
        ['7', 'Always log out of your university email account on public computers.'],
        ['8', 'Don’t share your bank or credit card information on unencrypted sites.'],
      ],
    },
    explanation: {
      en: 'Imperatives have no subject (Relax! / Buy a calendar / Don’t worry! / Never use their possessions). Time phrases at the beginning or end of a sentence immediately tell you whether the writer is talking about the PRESENT (Now, Nowadays, Currently, At the moment, At the present time) or the PAST (At one time, At that time, In her childhood, In the 20th century, Last week, Then, Yesterday).',
      ku: 'فەرمان بکەری نییە و بە کرداری سادە یان Don’t / Never دەستپێدەکات. دەستەواژە کاتییەکان کاتی ڕستەکە دیاری دەکەن: ئێستا (Now, Nowadays, Currently, At the moment) یان ڕابردوو (At one time, In the past, Then, Last week, Yesterday).',
      ar: 'صيغة الأمر بدون فاعل وتبدأ بالفعل المجرد أو Don’t/Never. وعبارات الزمن تخبرك فوراً هل الحديث عن الحاضر (Now, Currently, Nowadays) أم الماضي (At one time, In the past, Then, Yesterday).',
    },
    vocabLesson: '1.11',
    exercises: [
      {
        type: 'mcq',
        title: { en: 'Exercise B: Classify Time Phrases — Present or Past?', ku: 'ڕاهێنانی B: دەستەواژە کاتییەکان پۆلێن بکە — ئێستا یان ڕابردوو؟', ar: 'التمرين B: صنّف عبارات الزمن — حاضر أم ماضٍ؟' },
        items: [
          { q: '"At one time," / "At that time,"', options: ['Present', 'Past'], answer: 1 },
          { q: '"At the moment," / "At the present time,"', options: ['Present', 'Past'], answer: 0 },
          { q: '"Currently," / "Nowadays,"', options: ['Present', 'Past'], answer: 0 },
          { q: '"In her childhood," / "In the 20th century,"', options: ['Present', 'Past'], answer: 1 },
          { q: '"Then," / "Last week," / "Yesterday,"', options: ['Present', 'Past'], answer: 1 },
        ],
      },
    ],
  },

  {
    code: '1.15',
    section: 'Reading',
    page: '28–29',
    title: { en: '1.15 Applying New Reading Skills: Doing Research', ku: '١.١٥ جێبەجێکردنی خوێندنەوە: ئەنجامدانی توێژینەوە', ar: '1.15 تطبيق مهارات القراءة: إجراء البحث العلمي' },
    subtitle: { en: 'Library vs Internet, Academic Domains & Avoiding Plagiarism', ku: 'کتێبخانە بەرامبەر ئینتەرنێت، دۆمەینە زانستییەکان و دوورکەوتنەوە لە پلاجیاریزم', ar: 'المكتبة مقابل الإنترنت، النطاقات الأكاديمية، وتجنب الانتحال' },
    photos: ['./media/images/library_smiling.jpg'],
    smartboardId: 'reading-research',
    audioIds: [],
    objectives: {
      en: [
        'Evaluate university research sources: library vs Internet, .ac/.edu/.org/.gov vs .com/~ and Wikipedia.',
        'Classify every sentence in "Avoid plagiarism" by function: General Fact (GF), Past (PAST), Present (PRES), or Advice (ADV).',
      ],
      ku: [
        'هەڵسەنگاندنی سەرچاوەکانی توێژینەوە: کتێبخانە، دۆمەینە زانستییەکان (.ac/.edu/.org/.gov) و دوورکەوتنەوە لە ویکیپیدیا.',
        'پۆلێنکردنی ڕستەکانی بڕگەی "Avoid plagiarism" بەپێی ئەرک: GF (ڕاستی گشتی)، PAST (ڕابردوو)، PRES (ئێستا)، ADV (ئامۆژگاری).',
      ],
      ar: [
        'تقييم مصادر البحث الجامعي: المكتبة، النطاقات الأكاديمية (.ac/.edu/.org/.gov)، وتجنب ويكيبيديا كمصدر أساسي.',
        'تصنيف جمل فقرة تجنب الانتحال حسب وظيفتها: حقيقة عامة (GF)، ماضٍ (PAST)، حاضر (PRES)، نصيحة (ADV).',
      ],
    },
    teacherTip: {
      en: 'Official Teacher’s Book Corrections (Ex C, p. 49): (c) "Never use the Internet" → FALSE: Use the Internet if you can’t find good books! (f) "Don’t read sites with .org or .gov" → FALSE: These are good sites after .ac or .edu! (g) "Always start with Wikipedia" → FALSE: Never use Wikipedia as an academic source!',
      ku: 'ڕاستکردنەوە فەرمییەکانی کتێبی مامۆستا (ڕاهێنانی C، ل. ٤٩): ئینتەرنێت بەکاربهێنە ئەگەر کتێبی گونجاوت دەستنەکەوت؛ سایتەکانی .org و .gov باشن دوای .ac و .edu؛ بەڵام هەرگیز بە Wikipedia دەست پێ مەکە وەک سەرچاوەی ئەکادیمی!',
      ar: 'التصحيحات الرسمية من كتاب المدرس (التمرين C، ص ٤٩): يمكنك استخدام الإنترنت إذا لم تجد كتباً مناسبة؛ نطاقات .org و .gov جيدة بعد .ac و .edu؛ لكن لا تبدأ أبداً بويكيبيديا كمصدر أكاديمي!',
    },
    explanation: {
      en: 'Read the full 4-section guide "Research at university" — including the exact verbatim Teacher’s Book text for Section 4 (Avoid plagiarism: Latin "steal or kidnap", the 2001 American university case where 158 cases were found and 48 students had to leave!). Master the GF / PAST / PRES / ADV sentence-function tags.',
      ku: 'وتاری "Research at university" بخوێنەرەوە لەگەڵ دەقی وردی کتێبی مامۆستا بۆ بەشی ٤ (پلاجیاریزم لە لاتینییەوە هاتووە بە واتای دزین یان ڕفاندن؛ لە ساڵی ٢٠٠١ لە زانکۆیەکی ئەمریکی ١٥٨ حاڵەت دۆزرایەوە و ٤٨ قوتابی دەرکران!).',
      ar: 'اقرأ مقال البحث الجامعي مع النص الحرفي الرسمي من كتاب المدرس للقسم ٤ (الانتحال مشتق من اللاتينية بمعنى السرقة؛ وفي عام ٢٠٠١ كُشفت ١٥٨ حالة بجامعة أمريكية ففُصل ٤٨ طالباً!).',
    },
    readingPassage: {
      heading: 'Research at university',
      subheading: 'At university, you must do a lot of research for your assignments — good research earns high marks!',
      sections: [
        { num: 1, title: '1. Go to the library', body: 'Go to the library if possible before searching online. A university library is well organized, the information in academic books and journals is checked by experts, and the librarian can help you find accurate sources quickly.' },
        { num: 2, title: '2. Use academic sources', body: 'When you use the Internet, evaluate search engine results carefully. Do not rely on commercial websites ending in .com or .co.uk, or private personal pages with a tilde (~) in the URL. Instead, prefer academic and non-commercial domains such as .ac, .edu, .org, and .gov.' },
        { num: 3, title: '3. Use more than one source', body: 'Never rely on only one website or start with Wikipedia. Check at least two or three reliable academic sources to make sure your facts are accurate and complete. Take notes in your own words and always record the complete URL and the date you read each webpage.' },
        { num: 4, title: '4. Avoid plagiarism (Exact Textbook & Teacher’s Book Text)', body: 'Plagiarism is copying work. The word comes from Latin. It means to "steal or kidnap". At one time, students took paragraphs from webpages. Lecturers accepted their work. But in 2001, a lecturer at an American university checked student assignments. He had a new computer program. He found 158 cases of plagiarism. Forty-eight students had to leave the university. Nowadays, all university lecturers use computer programs. They find plagiarism easily. Don’t cut and paste from websites! Sometimes, the lecturer gives no marks for an assignment with plagiarism. Sometimes, the university asks the student to leave.' },
      ],
    },
    vocabLesson: '1.11',
    exercises: [
      {
        type: 'mcq',
        title: { en: 'Exercises C & D: Official Teacher’s Book Advice Corrections & GF / PAST / PRES / ADV Tags (pp. 48–49)', ku: 'ڕاهێنانی C و D: ڕاستکردنەوەکانی کتێبی مامۆستا و پۆلێنی GF / PAST / PRES / ADV', ar: 'التمرينان C و D: تصحيحات كتاب المدرس وتصنيف الجمل GF / PAST / PRES / ADV' },
        items: [
          { q: 'Ex C(c): Is "Never use the Internet" good advice?', options: ['True — never use it', 'False — Use the Internet if you can’t find good books'], answer: 1 },
          { q: 'Ex C(f): Is "Don’t read sites with .org or .gov" correct?', options: ['True — avoid them', 'False — These are good sites after .ac or .edu'], answer: 1 },
          { q: 'Ex C(g): Is "Always start with Wikipedia" good academic advice?', options: ['True — always use it', 'False — Never use this site as an academic source'], answer: 1 },
          { q: 'Ex D: "Plagiarism is copying work. The word comes from Latin. It means to steal or kidnap."', options: ['GF — General Fact', 'PAST — Talk about the Past', 'PRES — Talk about the Present', 'ADV — Give Advice'], answer: 0 },
          { q: 'Ex D: "At one time, students took paragraphs from webpages... In 2001, he found 158 cases of plagiarism. Forty-eight students had to leave."', options: ['GF — General Fact', 'PAST — Talk about the Past', 'PRES — Talk about the Present', 'ADV — Give Advice'], answer: 1 },
          { q: 'Ex D: "Nowadays, all university lecturers use computer programs. They find plagiarism easily."', options: ['GF — General Fact', 'PAST — Talk about the Past', 'PRES — Talk about the Present', 'ADV — Give Advice'], answer: 2 },
          { q: 'Ex D: "Don’t cut and paste from websites!"', options: ['GF — General Fact', 'PAST — Talk about the Past', 'PRES — Talk about the Present', 'ADV — Give Advice'], answer: 3 },
        ],
      },
    ],
  },

  // ==================== KNOWLEDGE QUIZ ====================
  {
    code: 'KQ',
    section: 'Reading',
    page: '30',
    title: { en: 'Knowledge Quiz: Education', ku: 'تاقیکردنەوەی زانیاری (Knowledge Quiz): پەروەردە', ar: 'اختبار المعرفة (Knowledge Quiz): التعليم' },
    subtitle: { en: 'Visual Check of Theme 1 Concepts (Page 30)', ku: 'پێداچوونەوەی وێنەیی تەواوی زانیارییەکانی بەشی ١ تا ٣', ar: 'مراجعة مرئية شاملة لمعلومات الأقسام ١–٣' },
    photos: ['./media/images/customs_handshake.jpg', './media/images/secondary_pupils.jpg', './media/images/sixthform_students.jpg', './media/images/good_students.jpg'],
    smartboardId: 'reading-research',
    audioIds: [],
    explanation: {
      en: 'Test everything you have learned in Theme 1 so far: Campus buildings, UK customs (handshakes & eye contact), 10 university definition items, 4 types of UK school, and qualities of good vs bad teachers!',
      ku: 'هەموو ئەو زانیارییانە تاقی بکەرەوە کە تا ئێستا لە یەکەی یەکەمدا فێربوویت: باڵەخانەکانی کەمپ، دابونەریتی بەریتانی، ١٠ وێنەی پێناسە، ٤ جۆر قوتابخانە لە بەریتانیا، و مامۆستای باش و خراپ!',
      ar: 'اختبر كل ما تعلمته حتى الآن في الوحدة الأولى: مباني الحرم، العادات البريطانية، الصور التعريفية، مراحل المدارس في بريطانيا، وصفات المعلم الجيد والسيئ!',
    },
    vocabLesson: '1.1',
    exercises: [
      {
        type: 'mcq',
        title: { en: 'Theme 1 Knowledge Quiz (6 Core Questions from Page 30)', ku: 'پرسیارەکانی تاقیکردنەوەی زانیاری لاپەڕە ٣٠', ar: 'أسئلة اختبار المعرفة — صفحة ٣٠' },
        items: [
          { q: '1. Which building on Greenhill campus is a special social place for students?', options: ['The SCR', 'The Students’ Union (SU)', 'The Admin Block'], answer: 1 },
          { q: '2. In the UK, when should you shake hands?', options: ['Every morning with your classmates', 'When meeting someone formally for the first time', 'Never'], answer: 1 },
          { q: '3. Which word means "a machine for showing slides from PowerPoint"?', options: ['a lab', 'a projector', 'a theatre'], answer: 1 },
          { q: '4. How many types of school are there in the UK system?', options: ['2 (primary, secondary)', '4 (nursery, primary, secondary, sixth form)', '6 types'], answer: 1 },
          { q: '5. Which trait belongs to a GOOD teacher?', options: ['Sarcastic and makes fun of pupils', 'Keeps order fairly and treats students with respect', 'Never prepares lessons'], answer: 1 },
          { q: '6. Which domain is MOST reliable for university research?', options: ['.ac.uk / .edu', 'Personal ~ page', 'Sponsored .com ad'], answer: 0 },
        ],
      },
    ],
  },

  // ==================== SECTION 4: WRITING ====================
  {
    code: '1.16',
    section: 'Writing',
    page: '31',
    title: { en: '1.16 Vocabulary for Writing: Getting into a University', ku: '١.١٦ وشەسازی بۆ نووسین: وەرگیران لە زانکۆ', ar: '1.16 مفردات الكتابة: القبول الجامعي' },
    subtitle: { en: 'Application Vocabulary & Word-Root Families', ku: 'وشەکانی فۆرمی داواکاری و خێزانی وشەکان', ar: 'مفردات التقديم وعائلات الكلمات' },
    photos: [],
    smartboardId: 'writing-statement',
    audioIds: [],
    objectives: {
      en: [
        'Recognize silent letters in high-frequency English spelling (wrong, write, what, knife, know).',
        'Use university-application vocabulary accurately and expand word-root families using a dictionary.',
      ],
      ku: [
        'ناسینەوەی پیتە بێدەنگەکان (Silent Letters) لە ڕێنووسی ئینگلیزیدا (wrong, write, what, knife, know).',
        'بەکارهێنانی وشەکانی فۆرمی زانکۆ و دۆزینەوەی خێزانی ڕەگی وشەکان لە فەرهەنگدا.',
      ],
      ar: [
        'تمييز الحروف الصامتة في الإملاء الإنجليزي (wrong, write, what, knife, know).',
        'استخدام مفردات التقديم الجامعي وبناء عائلات الكلمات من جذرها.',
      ],
    },
    teacherTip: {
      en: 'Teacher’s Book Spelling Alert (p. 51): Watch out for SILENT LETTERS! "w" is silent in wrong/write, "h" in what, and "k" in knife/know. Also note exact Book Answer for Ex B item 6: "You must also COMPLETE a Personal Statement"!',
      ku: 'ئاگادارکردنەوەی ڕێنووسی کتێبی مامۆستا (ل. ٥١): ئاگات لە پیتە بێدەنگەکان بێت! پیتی w لە wrong/write و پیتی k لە knife/know ناخوێنرێنەوە. هەروەها لە ڕاهێنانی B بڕگەی ٦ وەڵامە وردەکەی کتێب وشەی complete ە.',
      ar: 'تنبيه إملائي من كتاب المدرس (ص ٥١): انتبه للحروف الصامتة في wrong, write, what, knife, know! ولاحظ أن الإجابة الرسمية للبند 6 في التمرين B هي complete.',
    },
    explanation: {
      en: 'Lesson 1.16 introduces 38 writing & university-application words (applicant, application, apply, applicable, qualification, referee, block capital, lower case, edit, rewrite). Notice how English dictionaries group words with the same root together (apply → applicant, application, applicable)!',
      ku: 'وانەی ١.١٦ سی و هەشت وشەی نووسین و پێشکەشکردن بۆ زانکۆ فێرت دەکات وەک application، qualification، referee، block capital. سەرنج بدە چۆن وشە هاوڕەگەکان لە فەرهەنگدا نزیک یەکن (apply, applicant, application, applicable).',
      ar: 'يقدم الدرس ١.١٦ مفردات التقديم الجامعي (application, qualification, referee, block capital) ويوضح كيف تجتمع الكلمات ذات الجذر الواحد معاً في القاموس.',
    },
    vocabLesson: '1.16',
    exercises: [
      {
        type: 'cloze',
        title: { en: 'Exercise B: Complete "How do I get into a UK university?" (Exact Teacher’s Book Key, p. 51)', ku: 'ڕاهێنانی B: پڕکردنەوەی بڵاوکراوەی وەرگیران لە زانکۆی بەریتانی (وەڵامی کتێبی مامۆستا)', ar: 'التمرين B: أكمل نشرة القبول في جامعة بريطانية (مفتاح كتاب المدرس)' },
        wordBank: ['application', 'details', 'qualifications', 'level', 'complete', 'applying', 'experience', 'hobbies', 'referee'],
        items: [
          { before: '2. You must complete an', after: 'form, in paper or online.', answer: 'application' },
          { before: '3. The form asks for personal', after: ', such as name and address.', answer: 'details' },
          { before: '4. These details include information about your education and your', after: '.', answer: 'qualifications' },
          { before: '5. You must demonstrate that your language', after: 'is high enough.', answer: 'level' },
          { before: '6. You must also', after: 'a Personal Statement.', answer: 'complete' },
          { before: '7. This statement tells the university your reasons for', after: 'for a particular course.', answer: 'applying' },
          { before: '8. You must also tell the university about any work', after: ', full-time or part-time.', answer: 'experience' },
          { before: '9. Admissions officers want to know about your', after: 'and interests.', answer: 'hobbies' },
          { before: '10. You must supply the name of a', after: '— e.g. a teacher in Kurdistan.', answer: 'referee' },
        ],
      },
      {
        type: 'mcq',
        title: { en: 'Exercise C: Word-Root Dictionary Challenge', ku: 'ڕاهێنانی C: گەڕان بەدوای ڕەگی وشەکان', ar: 'التمرين C: تحدي جذور الكلمات' },
        items: [
          { q: 'What is the noun from "organize"?', options: ['organized', 'organization', 'organizingly'], answer: 1 },
          { q: 'What is the noun for a person who edits a book?', options: ['edition', 'editor', 'editee'], answer: 1 },
          { q: 'What is the plural of "hobby"?', options: ['hobbys', 'hobbies', 'hobbyes'], answer: 1 },
          { q: 'What is the verb from "qualification"?', options: ['qualify', 'quality', 'qualificate'], answer: 0 },
        ],
      },
    ],
  },

  {
    code: '1.17',
    section: 'Writing',
    page: '32–33',
    title: { en: '1.17 Real-time Writing: Application Form & Personal Statement', ku: '١.١٧ نووسینی ڕاستەوخۆ: فۆرمی داواکاری و وتاری کەسی', ar: '1.17 الكتابة الحية: استمارة التقديم والبيان الشخصي' },
    subtitle: { en: 'Spotting Form Errors & Completing Olivia Amanda Martins’ Statement', ku: 'دۆزینەوەی هەڵەکانی فۆرم و تەواوکردنی وتاری کەسی ئۆلیڤیا', ar: 'اكتشاف أخطاء الاستمارة وإكمال البيان الشخصي لأوليفيا' },
    photos: ['./media/images/grad_girls.jpg', './media/images/girls_football.jpg', './media/images/drama_play.jpg'],
    smartboardId: 'writing-statement',
    audioIds: [],
    objectives: {
      en: [
        'Spot and avoid 5 real-world errors when completing official application forms.',
        'Study the full official discourse structure of Olivia Amanda Martins’ Personal Statement.',
      ],
      ku: [
        'دۆزینەوە و دوورکەوتنەوە لە ٥ هەڵەی باوی پڕکردنەوەی فۆرمی فەرمی داواکاری.',
        'فێربوونی پێکهاتەی تەواوی وتاری کەسی ئۆلیڤیا ئاماندا مارتینز.',
      ],
      ar: [
        'اكتشاف وتجنب الأخطاء الخمسة الشائعة عند تعبئة استمارات التقديم الرسمية.',
        'دراسة البنية الرسمية الكاملة للبيان الشخصي لأوليفيا أماندا مارتينز.',
      ],
    },
    teacherTip: {
      en: 'Official Teacher’s Book Form Errors (p. 52): Ricardo made 5 errors: (1) wrote more than one letter per space, (2) did NOT use BLACK ink, (3) wrote inside the "Do not write in this space" column, (4) put crosses (✗) instead of ticks (✓) and marked TWO boxes instead of one, (5) wrote "20th October 85" instead of DD/MM/YYYY (20/10/1985)!',
      ku: '٥ هەڵە فەرمییەکەی ڕیکاردۆ لە کتێبی مامۆستا (ل. ٥٢): زیاتر لە پیتێکی لە خانەیەک نووسیوە، قەڵەمی ڕەشی بەکارنەهێناوە، لە خانەی "Do not write in this space" نووسیویەتی، هێمای ✗ ی لە دوو چوارگۆشە داناوە لەجیاتی یەک ✓، و بەروارەکەی بە DD/MM/YYYY نەنووسیوە!',
      ar: 'أخطاء ريكاردو الخمسة الرسمية من كتاب المدرس (ص ٥٢): كتب أكثر من حرف في المربع، لم يستخدم الحبر الأسود، كتب في عمود "Do not write in this space"، وضع علامة ✗ في مربعين بدلاً من ✓ واحدة، ولم يلتزم بصيغة التاريخ DD/MM/YYYY!',
    },
    readingPassage: {
      heading: 'Official Model Personal Statement — Olivia Amanda Martins (Teacher’s Book p. 53)',
      subheading: 'Study all 4 paragraphs carefully before writing your own in Lesson 1.20:',
      sections: [
        { num: 1, title: 'Personal Details & Course Choice', body: 'My name is Olivia Amanda Martins and I am eighteen years old. I am British. I was born in London on 15th April 1992. I am single. I live in Lymington on the south coast of England. I am applying for the BA course in Education. I want to study Education because I enjoy learning about this subject very much. I am particularly interested in primary education. I hope to become a primary teacher.' },
        { num: 2, title: 'Previous Education (Past Simple)', body: 'I attended Pennington Primary School from September 1998 to July 2004. I went to Lymington Secondary School from September 2004 to July 2009. Then I enrolled at sixth form college.' },
        { num: 3, title: 'Current Studies & Qualifications (Present Continuous + Past Simple)', body: 'I am studying at Brockenhurst Sixth Form College now. I started in September 2009. I am taking English, Psychology and Drama in the sixth form. At the end of secondary school, I obtained ten GCSEs in a wide range of subjects, including Maths, Biology and French. Next year, I hope to get a B in English and Psychology and a C in Drama. I am trained in first aid, and I also have a life-saving certificate.' },
        { num: 4, title: 'Hobbies, Work Experience & Conclusion', body: 'At secondary school, I was the captain of the girls’ football team. Out of school, I go to Guides. I also participate in a local youth theatre. At the moment, I am working part-time for a local publishing company. I am doing research for a series of books for primary children. In conclusion, I am a hardworking student. I get on well with people of all kinds. I believe that primary teaching is the career for me because I like working with young children.' },
      ],
    },
    explanation: {
      en: 'In Exercise A (Page 32), look at Ricardo’s mistakes on the Sports Club form: (1) He crossed out Mr and Dr instead of deleting Mrs/Miss/Ms/Dr! (2) He wrote in cursive/lowercase instead of BLOCK CAPITALS, (3) He ticked TWO membership boxes instead of "Tick one", (4) He wrote "20th October 85" instead of DD/MM/YYYY (20/10/1985)! Then in Exercise C (Page 33), transfer Olivia Amanda Martins’ application details accurately into her Personal Statement.',
      ku: 'لە ڕاهێنانی A (لاپەڕە ٣٢) سەیری هەڵەکانی ڕیکاردۆ بکە: خەتی بەسەر Mr هێناوە لەجیاتی بەجێهێشتنی، بە پیتی گەورە (PRINT) نەینووسیوە، دوو چوارگۆشەی هەڵبژاردووە لەجیاتی یەک، و بەروارەکەی بە DD/MM/YYYY نەنووسیوە! پاشان لە لاپەڕە ٣٣ وتاری کەسی ئۆلیڤیا تەواو بکە.',
      ar: 'في التمرين A لاحظ أخطاء ريكاردو في الاستمارة: شطب Mr بدلاً من الألقاب الأخرى، لم يكتب بحروف منفصلة كبيرة، اختار مربعين بدلاً من واحد، ولم يكتب التاريخ بصيغة DD/MM/YYYY. ثم أكمل البيان الشخصي لأوليفيا.',
    },
    vocabLesson: '1.16',
    exercises: [
      {
        type: 'cloze',
        title: { en: 'Exercise C: Complete Olivia Amanda Martins’ Personal Statement (Page 33)', ku: 'ڕاهێنانی C: تەواوکردنی وتاری کەسی ئۆلیڤیا مارتینز (لاپەڕە ٣٣)', ar: 'التمرين C: أكمل البيان الشخصي لأوليفيا مارتينز (صفحة 33)' },
        wordBank: ['in London', 'single', 'BA Education', 'primary teaching', 'a primary teacher', 'am studying', '10 GCSEs', 'am working'],
        items: [
          { before: 'My name is Olivia Amanda Martins and I am 18. I was born', after: 'on 15th April 1992.', answer: 'in London' },
          { before: 'I am', after: '. I live in Lymington on the south coast of England.', answer: 'single' },
          { before: 'I am applying for', after: 'because I enjoy learning about this subject.', answer: 'BA Education' },
          { before: 'I am particularly interested in', after: '.', answer: 'primary teaching' },
          { before: 'I hope to become', after: '.', answer: 'a primary teacher' },
          { before: 'I', after: 'English, Psychology and Drama in the sixth form now.', answer: 'am studying' },
          { before: 'At the end of secondary school, I obtained', after: 'including Maths, Biology and French.', answer: '10 GCSEs' },
          { before: 'At the moment, I', after: 'part-time for a local publishing company.', answer: 'am working' },
        ],
      },
    ],
  },

  {
    code: '1.18',
    section: 'Writing',
    page: '34',
    title: { en: '1.18 Learning New Writing Skills: Paragraphs from a Personal Statement', ku: '١.١٨ کارامەیی نوێی نووسین: پەرەگرافەکانی وتاری کەسی', ar: '1.18 مهارات الكتابة الجديدة: فقرات البيان الشخصي' },
    subtitle: { en: 'Spelling the /iː/ Sound & Grouping Sentences into 8 Paragraphs', ku: 'ڕێنووسی دەنگی /iː/ و ڕێکخستنی ڕستەکان لە ٨ پەرەگرافدا', ar: 'إملاء صوت /iː/ وتنظيم الجمل في ٨ فقرات' },
    photos: ['./media/images/guitar_man.jpg'],
    smartboardId: 'writing-statement',
    audioIds: [],
    objectives: {
      en: [
        'Spell words with the long /iː/ sound using all 5 patterns (e, ee, ea, ie, y).',
        'Group all 16 of Pablo Juarez’s sentences accurately into the 8 Personal Statement paragraphs.',
      ],
      ku: [
        'ڕێنووسی دروستی دەنگی درێژی /iː/ بە هەر ٥ شێوازەکە (e, ee, ea, ie, y).',
        'دابەشکردنی هەر ١٦ ڕستەکەی پابلۆ خوارێز بەسەر ٨ پەرەگرافەکەی وتاری کەسیدا.',
      ],
      ar: [
        'إتقان إملاء الصوت الطويل /iː/ بجميع أنماطه الخمسة (e, ee, ea, ie, y).',
        'توزيع جمل بابلو خواريز الـ ١٦ بدقة على الفقرات الثماني للبيان الشخصي.',
      ],
    },
    teacherTip: {
      en: 'Official Teacher’s Book Answer Key (p. 54): Notice how every single paragraph in a Personal Statement has ONE clear job! Review the complete 16-sentence Pablo Juarez Official Paragraph Map below.',
      ku: 'وەڵامی فەرمی کتێبی مامۆستا (ل. ٥٤): سەرنج بدە چۆن هەر پەرەگرافێک لە وتاری کەسیدا تەنها یەک بابەتی دیاریکراوی هەیە! خشتەی تەواوی هەر ١٦ ڕستەکەی پابلۆ خوارێز لە خوارەوە بخوێنەرەوە.',
      ar: 'مفتاح الإجابات الرسمي من كتاب المدرس (ص ٥٤): لكل فقرة في البيان الشخصي موضوع واحد محدد! راجع خريطة الجمل الـ ١٦ الكاملة لبابلو خواريز أدناه.',
    },
    referenceTable: {
      title: { en: 'Complete Official 16-Sentence Map: Pablo Juarez (Teacher’s Book p. 54)', ku: 'خشتەی فەرمی هەر ١٦ ڕستەکەی پابلۆ خوارێز و ژمارەی پەرەگرافەکان (ل. ٥٤)', ar: 'الخريطة الرسمية الكاملة لجمل بابلو خواريز الـ ١٦ (كتاب المدرس ص 54)' },
      headers: ['Para #', 'Paragraph Topic', 'Pablo Juarez’s Official Sentences'],
      rows: [
        ['1', 'Personal details', 'My name is Pablo Juarez and I am Spanish. • I am married. • I live in Madrid.'],
        ['2', 'Course + reasons', 'I am applying for the BA course in Engineering. • I am particularly interested in machines. • I want to become an engineer.'],
        ['3', 'Schools in the past', 'I studied at the American School of Madrid.'],
        ['4', 'School now / last finished', 'I am not studying at school now. • I finished school in July 2009.'],
        ['5', 'Qualifications', 'I obtained the International Baccalaureate (IB) in 2009. • I scored 38 points in the IB.'],
        ['6', 'Hobbies & interests', 'I enjoy playing the guitar and writing music. • I also participate in a small music group.'],
        ['7', 'Work experience', 'I am working full-time as a sales assistant at the moment.'],
        ['8', 'Conclusion', 'In conclusion, I always try hard in my studies. • I believe that engineering is the career for me because I like working with machines.'],
      ],
    },
    explanation: {
      en: 'Skills Check 1: Five main ways to spell the /iː/ sound — e (details), ee (degree, eighteen), ea (read, teach, mean, leave, increase), ie (achieve, believe), y (faculty, study). Skills Check 2: In English, put ALL information about ONE subject into the SAME paragraph! Practice sorting Pablo Juarez’s sentences into the 8 Personal Statement paragraphs.',
      ku: 'پشکنینی کارامەیی ١: پێنج شێوازی ڕێنووسی دەنگی /iː/ بریتین لە e, ee, ea, ie, y. پشکنینی کارامەیی ٢: هەموو زانیارییەکانی یەک بابەت بخەرە ناو یەک پەرەگرافەوە! ڕستەکانی پابلۆ خوارێز بەسەر ٨ پەرەگرافەکەدا دابەش بکە.',
      ar: 'مهارة ١: خمس طرق رئيسية لإملاء الصوت /iː/ هي e, ee, ea, ie, y. مهارة ٢: اجمع كل المعلومات حول موضوع واحد في فقرة واحدة، وصنّف جمل بابلو خواريز في الفقرات الثماني.',
    },
    vocabLesson: '1.16',
    exercises: [
      {
        type: 'mcq',
        title: { en: 'Exercise A & B: /iː/ Spelling & Pablo Juarez’s 8-Paragraph Classification', ku: 'ڕاهێنانی A و B: ڕێنووس و دابەشکردنی ڕستەکان بەسەر پەرەگرافەکاندا', ar: 'التمرينان A و B: الإملاء وتصنيف جمل البيان الشخصي' },
        items: [
          { q: 'Correct spelling of "incr___se", "eight___n", "degr___":', options: ['ea / ee / ee', 'ee / ea / ea', 'ie / ee / y'], answer: 0 },
          { q: 'Which paragraph does "My name is Pablo Juarez and I am Spanish." belong to?', options: ['1. Personal details', '2. Course + reasons', '8. Conclusion'], answer: 0 },
          { q: 'Which paragraph does "I am applying for the BA course in Engineering." belong to?', options: ['1. Personal details', '2. Course + reasons', '5. Qualifications'], answer: 1 },
          { q: 'Which paragraph does "I studied at the American School of Madrid." belong to?', options: ['3. Schools in the past', '4. School now + subjects', '7. Work'], answer: 0 },
          { q: 'Which paragraph does "I enjoy playing the guitar and writing music." belong to?', options: ['5. Qualifications', '6. Hobbies and interests', '7. Work'], answer: 1 },
          { q: 'Which paragraph does "I am working full-time as a sales assistant at the moment." belong to?', options: ['4. School now', '6. Hobbies', '7. Work'], answer: 2 },
        ],
      },
    ],
  },

  {
    code: '1.19',
    section: 'Writing',
    page: '35',
    title: { en: '1.19 Grammar for Writing: Present Simple & Present Continuous', ku: '١.١٩ ڕێزمان بۆ نووسین: ڕانەبردووی سادە و بەردەوام', ar: '1.19 قواعد الكتابة: المضارع البسيط والمضارع المستمر' },
    subtitle: { en: 'General Facts, Likes/Wants/Hopes & Actions Happening Around Now', ku: 'ڕاستی گشتی، ئارەزوو و هیواکان، و کارە بەردەوامەکانی ئێستا', ar: 'الحقائق العامة، الرغبات والآمال، والأفعال الجارية حالياً' },
    photos: [],
    smartboardId: 'writing-statement',
    audioIds: [],
    objectives: {
      en: [
        'Use Present Simple for general facts and verb patterns (like/love/enjoy + -ing vs want/hope + to).',
        'Use Present Continuous for temporary activities happening around this period of your life.',
      ],
      ku: [
        'بەکارهێنانی Present Simple بۆ ڕاستی گشتی و شێوازی کردار (enjoy + -ing بەرامبەر hope + to).',
        'بەکارهێنانی Present Continuous بۆ چالاکییە کاتییەکانی ئەم قۆناغەی ژیانت.',
      ],
      ar: [
        'استخدام المضارع البسيط للحقائق وأنماط الأفعال (like/love/enjoy + -ing مقابل want/hope + to).',
        'استخدام المضارع المستمر للأعمال المؤقتة الجارية في هذه المرحلة من حياتك.',
      ],
    },
    teacherTip: {
      en: 'Teacher’s Book Insight (p. 56): Unlike Kurdish and Arabic, English has TWO present tenses! Present Continuous isn’t ONLY for "right this second" — we use it for temporary projects happening around now (e.g., "I am studying at Salahaddin University" / "I am working part-time").',
      ku: 'تێبینی کتێبی مامۆستا (ل. ٥٦): بە پێچەوانەی کوردی و عەرەبی، ئینگلیزی دوو کاتی ڕانەبردووی هەیە! Present Continuous تەنها بۆ ئەم چرکەیە نییە، بەڵکو بۆ ئەم قۆناغە کاتییەی ژیانت بەکاردێت (I am studying at Salahaddin University).',
      ar: 'ملاحظة كتاب المدرس (ص ٥٦): تمتلك الإنجليزية زمنَين للحاضر؛ والمضارع المستمر لا يقتصر على هذه اللحظة فقط بل يشمل الفترات المؤقتة الحالية مثل "I am studying at Salahaddin University".',
    },
    explanation: {
      en: 'Three essential grammar tools for writing your Personal Statement: (1) Present Simple for general facts ("I am 18. I live in Erbil."), (2) Likes/Wants/Hopes verb patterns ("I like/love/enjoy + V-ing", "I want/hope + to + base verb"), (3) Present Continuous for actions happening around this time in your life ("I am studying Engineering. I am working part-time.").',
      ku: 'سێ ئامرازی ڕێزمانی بۆ نووسینی وتاری کەسی: ١. Present Simple بۆ ڕاستی گشتی. ٢. شێوازی کردار: like/love/enjoy + ing بەڵام want/hope + to + کرداری سادە. ٣. Present Continuous بۆ کارەکانی ئەم ماوەیەی ژیانت (I am studying...).',
      ar: 'ثلاث أدوات قواعدية للبيان الشخصي: المضارع البسيط للحقائق، وأنماط الأفعال (like/love/enjoy + V-ing و want/hope + to + المصدر)، والمضارع المستمر لما تفعله في هذه الفترة.',
    },
    vocabLesson: '1.16',
    exercises: [
      {
        type: 'mcq',
        title: { en: 'Exercise B1: Rewrite the Incorrect Sentences Correctly (Page 35)', ku: 'ڕاهێنانی B1: هەڵە ڕێزمانییەکانی ڕستەکان چاک بکە (لاپەڕە ٣٥)', ar: 'التمرين B1: صحح الجمل الخاطئة (صفحة 35)' },
        items: [
          { q: 'Fix: "I love teach young children new things."', options: ['I love teaching young children new things.', 'I am love teach young children.', 'I loving teach young children.'], answer: 0 },
          { q: 'Fix: "I enjoy to learn mathematics."', options: ['I enjoy learn mathematics.', 'I enjoy learning mathematics.', 'I am enjoy learning mathematics.'], answer: 1 },
          { q: 'Fix: "I want doing a course in medicine."', options: ['I want to do a course in medicine.', 'I want do a course in medicine.', 'I am want doing a course.'], answer: 0 },
          { q: 'Fix: "I hope becoming a doctor."', options: ['I hoping to become a doctor.', 'I hope to become a doctor.', 'I hope become a doctor.'], answer: 1 },
        ],
      },
    ],
  },

  {
    code: '1.20',
    section: 'Writing',
    page: '36',
    title: { en: '1.20 Applying New Writing Skills: A Personal Statement (TOWER)', ku: '١.٢٠ جێبەجێکردنی نووسین: وتاری کەسی و تاوەری نووسین (TOWER)', ar: '1.20 تطبيق مهارات الكتابة: البيان الشخصي وبرج الكتابة' },
    subtitle: { en: 'Interactive 5-Stage TOWER Personal Statement Builder', ku: 'دروستکەری کارلێکەری وتاری کەسی بە ٥ قۆناغی TOWER', ar: 'أداة تفاعلية لبناء البيان الشخصي عبر مراحل TOWER الخمس' },
    photos: ['./media/images/students_sitting.jpg', './media/images/library_students.jpg'],
    smartboardId: 'writing-statement',
    audioIds: [],
    objectives: {
      en: [
        'Use all 5 TOWER stages (Think → Organize → Write → Edit [S/G/P] → Rewrite) to produce a polished Personal Statement.',
        'Combine all 4 Theme 1 grammar tenses accurately in one coherent 1-page Personal Statement.',
      ],
      ku: [
        'بەکارهێنانی هەر ٥ قۆناغی TOWER بۆ نووسینی وتارێکی کەسی بێ هەڵە.',
        'بەیەکەوە بەکارهێنانی هەر چوار کاتە ڕێزمانییەکە لە وتارێکی کەسی یەک لاپەڕەییدا.',
      ],
      ar: [
        'تطبيق مراحل TOWER الخمس (التفكير، التنظيم، الكتابة، التدقيق S/G/P، إعادة الكتابة).',
        'دمج الأزمنة الأربعة بدقة في بيان شخصي متماسك لا يتجاوز صفحة واحدة.',
      ],
    },
    teacherTip: {
      en: 'Official Teacher’s Book Warning (p. 57): University admissions officers will NOT accept Personal Statements longer than ONE page! Keep every paragraph focused and always check S (Spelling), G (Grammar), and P (Punctuation) before rewriting.',
      ku: 'ئاگاداری فەرمی کتێبی مامۆستا (ل. ٥٧): بەرپرسانی وەرگرتن لە زانکۆکان وتاری کەسی لە یەک لاپەڕە درێژتر وەرناگرن! پێش نووسینەوەی کۆتایی هەمیشە S (ڕێنووس)، G (ڕێزمان)، و P (خاڵبەندی) بپشکنە.',
      ar: 'تنبيه رسمي من كتاب المدرس (ص ٥٧): لا تقبل إدارات القبول الجامعي بياناً شخصياً أطول من صفحة واحدة! دقق دائماً الإملاء (S) والقواعد (G) والترقيم (P) قبل كتابة النسخة النهائية.',
    },
    explanation: {
      en: 'Follow The TOWER of Writing: T = Think (Who? What? Where?), O = Organize (writing plan & paragraphs), W = Write (First draft = Writing for the writer), E = Edit (Check Spelling [S], Grammar [G], Punctuation [P]), R = Rewrite (Final version = Writing for the reader). Use the interactive Personal Statement Builder below to compose and check your own statement!',
      ku: 'تاوەری نووسین (TOWER) جێبەجێ بکە: Think (بیرکردنەوە) ← Organize (ڕێکخستن) ← Write (ڕەشنووسی یەکەم) ← Edit (پێداچوونەوەی S ڕێنووس، G ڕێزمان، P خاڵبەندی) ← Rewrite (وەشانی کۆتایی). لە خوارەوە وتاری کەسی خۆت بنووسە و پشکنینی بۆ بکە!',
      ar: 'اتبع برج الكتابة TOWER: فكّر، نظّم، اكتب المسودة الأولى، دقّق (الإملاء S، القواعد G، الترقيم P)، ثم أعد الكتابة بنسخة نهائية. استخدم أداة البناء التفاعلية أدناه لكتابة بيانك الشخصي وتقييمه فوراً!',
    },
    vocabLesson: '1.16',
    towerBuilder: true,
    exercises: [
      {
        type: 'match',
        title: { en: 'Exercise A: All 9 Official Education Verb + Noun Collocations (Teacher’s Book p. 56)', ku: 'ڕاهێنانی A: هەر ٩ هاوڕێیەتییە فەرمییەکەی کردار و ناو (ل. ٥٦)', ar: 'التمرين A: جميع المتلازمات اللفظية التسع الرسمية (ص 56)' },
        pairs: [
          { left: '1. apply to', right: 'a university' },
          { left: '2. attend', right: 'a school / university' },
          { left: '3. complete', right: 'an application form' },
          { left: '4. enrol at', right: 'a college' },
          { left: '5. have', right: 'a certificate' },
          { left: '6. lead', right: 'a group / club' },
          { left: '7. obtain', right: 'qualifications / certificates' },
          { left: '8. play', right: 'a sport / musical instrument' },
          { left: '9. study', right: 'a subject' },
        ],
      },
    ],
  },

  // ==================== PORTFOLIO ====================
  {
    code: 'PF',
    section: 'Writing',
    page: '37–39',
    title: { en: 'Portfolio: Activities and Clubs', ku: 'پۆرتفۆلیۆ: چالاکی و یانەکانی زانکۆ', ar: 'ملف الإنجاز: الأنشطة والأندية الطلابية' },
    subtitle: { en: 'Drama Club, Volleyball Club, Geography Club & 8 Campus Clubs', ku: 'یانەی شانۆ، بالە، جوگرافیا و ٨ یانەی زانکۆیی', ar: 'نادي المسرح، الكرة الطائرة، الجغرافيا و٨ أندية جامعية' },
    photos: [
      './media/images/club_chess.jpg', './media/images/club_debate.jpg', './media/images/club_it.jpg',
      './media/images/club_fitness.jpg', './media/images/club_tennis.jpg', './media/images/club_karate.jpg',
      './media/images/club_astronomy.jpg', './media/images/club_bookclub.jpg',
    ],
    smartboardId: 'writing-statement',
    audioIds: ['1.24', '1.25'],
    objectives: {
      en: [
        'Integrate all four skills (Listening 1.24/1.25, Reading 3 posters, Note-taking, and Giving a 1–2 min talk).',
        'Compare all 5 official university clubs (IT Club, Debating Society, Drama, Volleyball, Geography).',
      ],
      ku: [
        'بەیەکەوە بەکارهێنانی هەر چوار کارامەییەکە (گوێگرتن لە ١.٢٤ و ١.٢٥، خوێندنەوەی ٣ پۆستەر، تێبینی نووسین، و وتاردان).',
        'بەراوردکردنی هەر ٥ یانە زانکۆییە فەرمییەکە (IT، دیبەیت، شانۆ، بالە، جوگرافیا).',
      ],
      ar: [
        'دمج المهارات الأربع معاً (الاستماع 1.24/1.25، قراءة الملصقات الثلاثة، تدوين الملاحظات، وإلقاء حديث).',
        'المقارنة بين الأندية الجامعية الخمسة الرسمية (IT، المناظرة، المسرح، الكرة الطائرة، الجغرافيا).',
      ],
    },
    teacherTip: {
      en: 'Official Teacher’s Book Key (pp. 58–59): Students CAN join BOTH the IT Club (Wed 12.30–1.30) and the Debating Society (Thu 4.00–5.00) because their times do not clash! Listen to newly restored Tracks 1.24 & 1.25 below and study the Official 5-Club Model Notes Table.',
      ku: 'وەڵامی فەرمی کتێبی مامۆستا (ل. ٥٨–٥٩): قوتابیان دەتوانن بەشداری هەردوو یانەی IT (چوارشەممە ١٢:٣٠–١:٣٠) و کۆمەڵەی دیبەیت (پێنجشەممە ٤:٠٠–٥:٠٠) بکەن چونکە کاتەکانیان تێکەڵ نابێت! گوێ لە تراکی نوێی ١.٢٤ و ١.٢٥ بگرە.',
      ar: 'مفتاح كتاب المدرس الرسمي (ص ٥٨–٥٩): يمكن للطالب الانضمام لنادي IT (الأربعاء 12:30–1:30) وجمعية المناظرة (الخميس 4:00–5:00) معاً لعدم تعارض الأوقات! استمع للمسارين 1.24 و 1.25 الجديدين أدناه.',
    },
    referenceTable: {
      title: { en: 'Official 5-Club Model Notes Comparison Table (Teacher’s Book pp. 58–59)', ku: 'خشتەی فەرمی بەراوردکردنی هەر ٥ یانەکە (کتێبی مامۆستا ل. ٥٨–٥٩)', ar: 'جدول المقارنة الرسمي للأندية الخمسة (كتاب المدرس ص 58–59)' },
      headers: ['Club', 'Who For?', 'Where?', 'Day & Time', 'Main Activities'],
      rows: [
        ['IT Club (1.24)', 'Anyone interested in computers', 'IT Room (next to Room 16)', 'Wed 12.30 – 1.30', 'Computer games, Word/Excel help, C++ programming (20 PCs)'],
        ['Debating Society (1.25)', 'Public speakers & listeners', 'School hall', 'Thu 4.00 – 5.00', 'Lead debates (2 speeches each) or vote as audience'],
        ['Drama Club', 'People who like acting (all welcome)', 'Drama Studio', 'Tue 3.45 – 6.00', 'Put on a play every semester (e.g., A Doll’s House)'],
        ['Volleyball Club', 'Good players AND beginners', 'Netball courts', 'Fri 12.30 – 1.30', 'Team practice for good players; learn & have fun for beginners'],
        ['Geography Club', 'Anyone interested in the world', 'Room 24 (2nd floor)', 'Mon 4.30 – 5.30', 'Assignment help, geography games, projects, nature field trips'],
      ],
    },
    explanation: {
      en: 'Integrate all four skills! Explore the 8 campus clubs (Chess, Debating, IT, Fitness, Tennis, Karate, Astronomy, Book Club) and study the authentic posters for Drama Club, Volleyball Club, and Geography Club from Pages 38–39.',
      ku: 'هەر چوار کارامەییەکە پێکەوە بەکاربهێنە! ٨ یانەی زانکۆیی و پۆستەرەکانی یانەی شانۆ، یانەی بالە، و یانەی جوگرافیا لە لاپەڕە ٣٨–٣٩ بخوێنەرەوە.',
      ar: 'ادمج المهارات الأربع معاً! استكشف الأندية الجامعية الثمانية واقرأ ملصقات نادي المسرح ونادي الكرة الطائرة ونادي الجغرافيا من الصفحات ٣٨–٣٩.',
    },
    clubPosters: [
      {
        name: 'Drama Club',
        img: './media/images/drama_play.jpg',
        when: 'Every Tuesday, 3.45 p.m. – 6.00 p.m.',
        where: 'Drama Studio',
        who: 'Run by Year 3 students — open to anyone! No auditions.',
        details: 'We put on a play every semester. Next production: Ibsen’s A Doll’s House (starts Tuesday 14th September). Everyone is involved in some way.',
      },
      {
        name: 'Volleyball Club',
        img: './media/images/volleyball.jpg',
        when: 'Fridays, 12.30 p.m. – 1.30 p.m. (1 hour)',
        where: 'Netball courts',
        who: 'Good players AND complete beginners!',
        details: 'You must wear sports clothes and trainers. Good players practise with the team; beginners learn the game and have fun!',
      },
      {
        name: 'Geography Club',
        img: './media/images/world_map.jpg',
        when: 'Mondays, 4.30 p.m. – 5.30 p.m. (1 hour)',
        where: 'Room 24 (second floor)',
        who: 'Anyone interested in the world (even if you cannot answer the quiz questions!)',
        details: 'Help with assignments, geography games, projects, and many field trips to local areas of interest such as nature reserves.',
      },
    ],
    vocabLesson: '1.16',
    exercises: [
      {
        type: 'mcq',
        title: { en: 'Portfolio Clubs Information Check (Pages 38–39)', ku: 'پشکنینی زانیاری یانەکان (لاپەڕە ٣٨–٣٩)', ar: 'تحقق من معلومات الأندية (صفحات 38–39)' },
        items: [
          { q: 'When and where does the Drama Club meet?', options: ['Mondays at 4.30 in Room 24', 'Tuesdays at 3.45 in the Drama Studio', 'Fridays at 12.30 on netball courts'], answer: 1 },
          { q: 'Can a complete beginner join the Volleyball Club?', options: ['No, only professionals', 'Yes! It is for good players and complete beginners', 'Only Year 3 students'], answer: 1 },
          { q: 'Which club organizes field trips to nature reserves?', options: ['Drama Club', 'Volleyball Club', 'Geography Club'], answer: 2 },
        ],
      },
    ],
  },
];
