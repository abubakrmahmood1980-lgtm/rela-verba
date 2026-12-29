// RELA / Verba — Multi-Version Assessment System (Versions A, B, C)
// STRICT REQUIREMENTS:
// - 4 Skills ONLY: Listening (25 pts) + Speaking (25 pts) + Reading (25 pts) + Writing (25 pts) = 100 pts (100%)
// - NO Pronunciation section!
// - Passing mark = 60% (>= 60% PASS; < 60% Review Weak Sections & Retake)

export const ASSESSMENTS = [
  // =========================== VERSION A ===========================
  {
    id: 'version-a',
    code: 'Version A',
    title: {
      en: 'Theme 1 Comprehensive Assessment — Version A',
      ku: 'تاقیکردنەوەی گشتگیری یەکەی ١ — ڤێرژنی A',
      ar: 'الاختبار الشامل للوحدة ١ — النموذج A',
    },
    description: {
      en: 'Covers Freshers’ Week, Greenhill Staff, UK Schooling, University Life Reading & Personal Statement Writing.',
      ku: 'باس لە هەفتەی قۆناغی یەکەم، ستافی زانکۆ، خوێندنی بەریتانیا، خوێندنەوەی ژیانی زانکۆ و نووسینی وتاری کەسی دەکات.',
      ar: 'يغطي أسبوع المستجدين، كادر الجامعة، التعليم البريطاني، قراءة الحياة الجامعية، وكتابة البيان الشخصي.',
    },
    listening: {
      maxScore: 25,
      audioFile: './media/audio/05 Track 5.mp3',
      audioTitle: 'Track 1.5 — Mr Beech’s Welcome Speech (Greenhill University)',
      questions: [
        { q: '1. Who is the Dean of Education at Greenhill University?', options: ['Tim Mills', 'Peter Beech', 'Ben Hill', 'Bill Heel'], answer: 1 },
        { q: '2. What is Mrs Pearce’s job (the Bursar)?', options: ['Organizes the schedule', 'Deals with all the money and fees', 'Looks after the library', 'Teaches Drama'], answer: 1 },
        { q: '3. Who is responsible for the Year 1 schedule?', options: ['Mrs Pinner', 'Mrs Pearce', 'Mr Beech', 'Mr Mills'], answer: 0 },
        { q: '4. What is Mr Bill Heel in charge of?', options: ['The Sports Centre', 'The halls of residence', 'The Resource Centre', 'International students'], answer: 1 },
        { q: '5. Who helps international students if they have problems?', options: ['Ben Hill', 'Peter Beech', 'Tim Mills', 'Pat Pinner'], answer: 2 },
      ],
    },
    speaking: {
      maxScore: 25,
      prompt: {
        en: 'Give a short structured spoken response (25–45 seconds) about the education system in Kurdistan and your own school experience. Use Present Simple for general facts and Past Simple for your own past schooling.',
        ku: 'وەڵامێکی دەنگی کورت و ڕێکخراو بدەرەوە (٢٥–٤٥ چرکە) دەربارەی سیستەمی خوێندن لە کوردستان و ئەزموونی قوتابخانەی خۆت (ڕانەبردوو بۆ گشتی و ڕابردوو بۆ خۆت).',
        ar: 'قدّم إجابة شفهية منظمة (٢٥–٤٥ ثانية) حول نظام التعليم في كوردستان وتجربتك المدرسية السابقة (مضارع للحقائق وماضٍ لتجربتك).',
      },
      modelAnswer: 'In Kurdistan, children start primary school at six and study for nine basic years and three secondary years. Students take national exams in grade twelve. Personally, I started school at six, I liked English and Science, and I passed my exams to study at Salahaddin University.',
      expectedKeywords: ['school', 'primary', 'secondary', 'exams', 'started', 'liked', 'university', 'kurdistan'],
      selfCheckRubric: [
        { en: 'Started with general facts in Present Simple', ku: 'سەرەتا ڕاستی گشتی بە ڕانەبردووی سادە وت', ar: 'بدأت بحقائق عامة بالمضارع البسيط' },
        { en: 'Switched to Past Simple for personal school history', ku: 'لە بەشی دووەمدا ڕابردووی سادەت بەکارهێنا', ar: 'انتقلت إلى الماضي البسيط لتجربتك الشخصية' },
        { en: 'Spoke clearly in chronological order', ku: 'بە ڕوونی و بە ڕیزبەندی کاتی قسەت کرد', ar: 'تحدثت بوضوح وبترتيب زمني' },
      ],
    },
    reading: {
      maxScore: 25,
      passageTitle: 'University Life & Managing Your Studies',
      passage: 'University life is very different from school life. In the past, your parents and school teachers managed your daily schedule. Now, you are responsible for attending lectures, meeting assignment deadlines, and preparing for exams. Buy a calendar to remind you of important dates! Eat sensibly, get enough sleep, and respect your flatmates if you share accommodation. Never use their possessions without permission. Finally, participate actively in tutorials and develop critical thinking by researching reliable facts before forming your opinion.',
      questions: [
        { q: '1. Who managed your schedule in the past according to the passage?', options: ['University deans', 'Parents and school teachers', 'Flatmates', 'Librarians'], answer: 1 },
        { q: '2. Why does the writer advise students to buy a calendar?', options: ['To decorate their dorm', 'To remind them of important dates and deadlines', 'To replace lectures', 'To share with friends'], answer: 1 },
        { q: '3. What should you NEVER do when sharing accommodation?', options: ['Clean the kitchen', 'Eat sensibly', 'Use flatmates’ possessions without permission', 'Sleep early'], answer: 2 },
        { q: '4. Which word in the text means "allowing someone to do something"?', options: ['opinion', 'permission', 'deadline', 'schedule'], answer: 1 },
        { q: '5. Which sentence in the passage uses an IMPERATIVE to give advice?', options: ['In the past, your parents managed your schedule.', 'Buy a calendar to remind you of important dates!', 'University life is very different from school life.', 'Now, you are responsible.'], answer: 1 },
      ],
    },
    writing: {
      maxScore: 25,
      part1Title: { en: 'Part 1: Grammar & Editing (10 pts)', ku: 'بەشی ١: ڕێزمان و پێداچوونەوە (١٠ نمرە)', ar: 'الجزء ١: القواعد والتدقيق (10 درجات)' },
      mcqs: [
        { q: '1. Choose the error-free Personal Statement sentence:', options: ['I am like studying engineering.', 'I enjoy studying engineering and I hope to become an engineer.', 'I enjoy to study engineering and hope becoming an engineer.'], answer: 1 },
        { q: '2. Which date format follows official British form rules (DD/MM/YYYY)?', options: ['15th April 92', '04/15/2007', '15/04/2007'], answer: 2 },
      ],
      part2Prompt: {
        en: 'Part 2 (15 pts): Write a 2-paragraph mini Personal Statement (at least 45 words) introducing yourself (name, city, university/college) and explaining what you are studying now and what you hope to become.',
        ku: 'بەشی ٢ (١٥ نمرە): وتارێکی کەسی کورت لە ٢ پەرەگرافدا بنووسە (لانیکەم ٤٥ وشە): خۆت بناسێنە (ناو، شار، زانکۆ/کۆلێژ) و باسی ئەوە بکە ئێستا چی دەخوێنیت و هیوا دەخوازیت ببیت بە چی.',
        ar: 'الجزء ٢ (15 درجة): اكتب بياناً شخصياً قصيراً من فقرتين (٤٥ كلمة على الأقل) تعرّف فيه بنفسك وتذكر تخصصك الحالي وما تأمل أن تصبحه مستقبلاً.',
      },
      requiredSignals: ['my name', 'live', 'studying', 'hope to', 'because'],
    },
  },

  // =========================== VERSION B ===========================
  {
    id: 'version-b',
    code: 'Version B',
    title: {
      en: 'Theme 1 Comprehensive Assessment — Version B',
      ku: 'تاقیکردنەوەی گشتگیری یەکەی ١ — ڤێرژنی B',
      ar: 'الاختبار الشامل للوحدة ١ — النموذج B',
    },
    description: {
      en: 'Covers Campus Map Facilities, British Customs, Research & Plagiarism Reading, and University Advice Writing.',
      ku: 'باس لە خزمەتگوزارییەکانی کەمپ، دابونەریتی بەریتانی، خوێندنەوەی توێژینەوە و پلاجیاریزم، و نووسین دەکات.',
      ar: 'يغطي مرافق الحرم، العادات البريطانية، قراءة البحث والانتحال، والكتابة الأكاديمية.',
    },
    listening: {
      maxScore: 25,
      audioFile: './media/audio/16 Track 16.mp3',
      audioTitle: 'Track 1.16 — Mr Mills: Six British University Customs',
      questions: [
        { q: '1. In Britain, how should you use a title like Mr, Mrs, or Dr?', options: ['With the first name only', 'With the surname (e.g., Mr Williams)', 'With no name', 'Never use titles'], answer: 1 },
        { q: '2. Who is normally called "Professor" at a British university?', options: ['Every first-year tutor', 'Usually the head of a department or faculty', 'The bursar', 'All students'], answer: 1 },
        { q: '3. When should you shake hands in Britain?', options: ['Every day with colleagues', 'Not with colleagues every time you meet them', 'Only in lectures', 'Only in tutorials'], answer: 1 },
        { q: '4. What is the usual social distance between colleagues in Britain?', options: ['About 15 cm', 'About 60 cm (arm’s length)', 'About 3 metres', 'Standing shoulder to shoulder'], answer: 1 },
        { q: '5. What do British lecturers expect from students in tutorials?', options: ['Complete silence', 'Active participation and asking questions', 'Looking down at the floor', 'Reading silently'], answer: 1 },
      ],
    },
    speaking: {
      maxScore: 25,
      prompt: {
        en: 'Speak for 25–45 seconds explaining what makes a GOOD teacher in general (Present Simple) and describing the best teacher you ever had in the past (Past Simple).',
        ku: 'بۆ ماوەی ٢٥–٤٥ چرکە قسە بکە لەسەر ئەوەی مامۆستای باش کێیە بە گشتی (ڕانەبردووی سادە) و وەسفی باشترین مامۆستات لە ڕابردوودا بکە (ڕابردووی سادە).',
        ar: 'تحدث لمدة ٢٥–٤٥ ثانية موضحاً صفات المعلم الجيد بشكل عام (مضارع بسيط) ثم صف أفضل معلم درّسك في الماضي (ماضٍ بسيط).',
      },
      modelAnswer: 'A good teacher keeps order fairly, respects students, and explains lessons clearly. Good teachers never make fun of learners. My best teacher was Mrs Sara in secondary school. She treated us as adults and helped me improve my English.',
      expectedKeywords: ['good teacher', 'order', 'respect', 'best teacher', 'treated', 'helped', 'was'],
      selfCheckRubric: [
        { en: 'Described general qualities of a good teacher', ku: 'سیفەتە گشتییەکانی مامۆستای باشت باس کرد', ar: 'وصفت الصفات العامة للمعلم الجيد' },
        { en: 'Used Past Simple for your own past teacher', ku: 'ڕابردووی سادەت بۆ مامۆستاکەی ڕابردووت بەکارهێنا', ar: 'استخدمت الماضي البسيط لوصف معلمك السابق' },
        { en: 'Spoke fluently without long pauses', ku: 'بە ڕەوانی و بێ وەستانی زۆر قسەت کرد', ar: 'تحدثت بطلاقة دون توقف طويل' },
      ],
    },
    reading: {
      maxScore: 25,
      passageTitle: 'Doing Reliable Research at University',
      passage: 'When your lecturer gives an assignment, go to the library if possible. Library books and academic journals are organized and checked by experts, and the librarian can help you. If you use a search engine on the Internet, evaluate domains carefully. Avoid commercial .com websites and private sites with a tilde (~). Instead, choose academic and institutional sites ending in .ac, .edu, .org, or .gov. Always check more than one source, record complete URLs and dates, and report information in your own words. Never cut and paste — nowadays computer programs detect plagiarism quickly.',
      questions: [
        { q: '1. Why is the library recommended first for university research?', options: ['It has free Wi-Fi', 'It is organized, checked, and the librarian can help', 'Internet is forbidden', 'Books are shorter'], answer: 1 },
        { q: '2. Which domain set is recommended for reliable academic research?', options: ['.com and ~', '.ac, .edu, .org, .gov', 'Sponsored ads only', 'Social media blogs'], answer: 1 },
        { q: '3. What should you record for every useful webpage you read?', options: ['Only the colour of the page', 'The complete URL and the date', 'The password', 'Only the first word'], answer: 1 },
        { q: '4. What is plagiarism?', options: ['Doing an experiment in a lab', 'Copying another author’s words without credit', 'Reading two books', 'Asking a librarian'], answer: 1 },
        { q: '5. Which time phrase in the last sentence signals the PRESENT?', options: ['In the past', 'Nowadays', 'At one time', 'Yesterday'], answer: 1 },
      ],
    },
    writing: {
      maxScore: 25,
      part1Title: { en: 'Part 1: Paragraph Organization & TOWER (10 pts)', ku: 'بەشی ١: ڕێکخستنی پەرەگراف و TOWER (١٠ نمرە)', ar: 'الجزء ١: تنظيم الفقرات وبرج TOWER (10 درجات)' },
      mcqs: [
        { q: '1. Which paragraph topic fits "I obtained 92% in my Grade 12 national exams"?', options: ['1. Personal details', '5. Qualifications', '6. Hobbies and interests'], answer: 1 },
        { q: '2. In the TOWER of Writing, what happens in the Edit (E) stage?', options: ['Brainstorm ideas', 'Check Spelling (S), Grammar (G), and Punctuation (P)', 'Write the final clean copy'], answer: 1 },
      ],
      part2Prompt: {
        en: 'Part 2 (15 pts): Write a 50-word advice note to a new Salahaddin University fresher giving 4 practical pieces of advice using Imperatives (e.g., Buy, Attend, Never, Don’t) and explaining why.',
        ku: 'بەشی ٢ (١٥ نمرە): تێبینییەکی ئامۆژگاری بە نزیکەی ٥٠ وشە بۆ قوتابییەکی نوێی زانکۆی سەلاحەدین بنووسە بە بەکارهێنانی ٤ فەرمان (Buy, Attend, Never, Don’t).',
        ar: 'الجزء ٢ (15 درجة): اكتب نصيحة من ٥٠ كلمة لطالب مستجد في جامعة صلاح الدين تتضمن ٤ نصائح بصيغة الأمر (Buy, Attend, Never, Don’t).',
      },
      requiredSignals: ['attend', 'library', 'never', 'don', 'deadline'],
    },
  },

  // =========================== VERSION C ===========================
  {
    id: 'version-c',
    code: 'Version C',
    title: {
      en: 'Theme 1 Comprehensive Assessment — Version C',
      ku: 'تاقیکردنەوەی گشتگیری یەکەی ١ — ڤێرژنی C',
      ar: 'الاختبار الشامل للوحدة ١ — النموذج C',
    },
    description: {
      en: 'Covers UK Education Listening, Campus Club Speaking, Greenhill Campus Facilities Reading & Application Writing.',
      ku: 'باس لە گوێگرتنی خوێندنی بەریتانیا، قسەکردن لەسەر یانەکان، خوێندنەوەی کەمپ، و نووسینی داواکاری دەکات.',
      ar: 'يغطي الاستماع عن التعليم البريطاني، التحدث عن الأندية، قراءة مرافق الحرم، وكتابة التقديم.',
    },
    listening: {
      maxScore: 25,
      audioFile: './media/audio/20 Track 20.mp3',
      audioTitle: 'Track 1.20 — Model Talk: Education in the UK',
      questions: [
        { q: '1. How many kinds of school does Britain have?', options: ['Two', 'Three', 'Four', 'Five'], answer: 2 },
        { q: '2. At what age do children move to primary school in Britain?', options: ['At 3', 'At 5', 'At 11', 'At 16'], answer: 1 },
        { q: '3. How many years do pupils stay at primary school?', options: ['Four years', 'Five years', 'Six years', 'Two years'], answer: 2 },
        { q: '4. Which exams do British teenagers take at age 16?', options: ['A levels', 'GCSEs', '11+ exam', 'No exams'], answer: 1 },
        { q: '5. What percentage of British teenagers go on to university?', options: ['16%', '30%', '50%', '85%'], answer: 2 },
      ],
    },
    speaking: {
      maxScore: 25,
      prompt: {
        en: 'Speak for 25–45 seconds introducing a university club you would like to join (e.g., Drama Club, Volleyball Club, Geography Club, or IT Club). Explain when/where it meets and why you enjoy this activity.',
        ku: 'بۆ ماوەی ٢٥–٤٥ چرکە قسە بکە لەسەر یانەیەکی زانکۆیی کە دەتەوێت بەشداری تێدا بکەیت (شانۆ، بالە، جوگرافیا، یان IT) و باسی کات و شوێن و هۆکاری حەزکردنت بکە.',
        ar: 'تحدث لمدة ٢٥–٤٥ ثانية عن نادٍ جامعي ترغب بالانضمام إليه (المسرح، الكرة الطائرة، الجغرافيا، أو الحاسوب)، اذكر موعده ومكانه وسبب اهتمامك به.',
      },
      modelAnswer: 'I would like to join the Geography Club at university. The club meets for one hour on Mondays at 4.30 p.m. in Room 24. I enjoy learning about different countries and going on field trips to nature reserves, and I also want to get help with assignments.',
      expectedKeywords: ['club', 'meets', 'enjoy', 'want to', 'join', 'room', 'activities'],
      selfCheckRubric: [
        { en: 'Named the club, meeting time, and place', ku: 'ناوی یانە و کات و شوێنی کۆبوونەوەت وت', ar: 'ذكرت اسم النادي والوقت والمكان' },
        { en: 'Used correct patterns (enjoy + V-ing / want to + verb)', ku: 'شێوازی enjoy + ing و want to ت بە دروستی بەکارهێنا', ar: 'استخدمت الصيغ الصحيحة (enjoy + ing / want to)' },
        { en: 'Clear delivery and complete answer', ku: 'دەربڕینێکی ڕوون و وەڵامێکی تەواو', ar: 'إلقاء واضح وإجابة متكاملة' },
      ],
    },
    reading: {
      maxScore: 25,
      passageTitle: 'Greenhill University Campus & Student Clubs',
      passage: 'Greenhill University offers both strong academic facilities and lively extracurricular clubs. Near the main entrance stand the Library and the Resource Centre, where students access books and Internet research. Opposite the Library is the Admin Block for tuition fees, while the Welfare Office and Medical Centre are located directly behind it. For free time, students visit the Students’ Union or join campus clubs: the Drama Club meets every Tuesday at 3.45 p.m. in the Drama Studio with no auditions; the Volleyball Club welcomes both experts and beginners on Friday lunchtimes; and the Geography Club meets on Mondays in Room 24 and organizes field trips to local nature reserves.',
      questions: [
        { q: '1. Which two buildings are near the main entrance?', options: ['Admin Block and Sports Centre', 'Library and Resource Centre', 'Halls A and B', 'JCR and SCR'], answer: 1 },
        { q: '2. Where are the Welfare Office and Medical Centre located?', options: ['Inside the Drama Studio', 'Behind the Admin Block', 'Next to the netball courts', 'In Room 24'], answer: 1 },
        { q: '3. Do students need to audition to act in the Drama Club?', options: ['Yes, strict auditions', 'No — they do not audition, they just give people parts', 'Only beginners audition', 'Only Year 3 students act'], answer: 1 },
        { q: '4. When does the Volleyball Club meet?', options: ['Monday evenings', 'Tuesday afternoons', 'Friday lunchtimes', 'Sunday mornings'], answer: 2 },
        { q: '5. Which club organizes field trips to nature reserves?', options: ['Drama Club', 'Volleyball Club', 'Geography Club', 'Admin Block'], answer: 2 },
      ],
    },
    writing: {
      maxScore: 25,
      part1Title: { en: 'Part 1: Defining Grammar & Tenses (10 pts)', ku: 'بەشی ١: ڕێزمانی پێناسە و کاتەکان (١٠ نمرە)', ar: 'الجزء ١: قواعد التعريف والأزمنة (10 درجات)' },
      mcqs: [
        { q: '1. Choose the correct action definition:', options: ['Revising means go over something again.', 'Revising means going over something you studied before.', 'Revising is went over something.'], answer: 1 },
        { q: '2. Choose the correct sentence for an ongoing action happening this semester:', options: ['At the moment, I am studying General English at Salahaddin University.', 'At the moment, I studied General English.', 'At the moment, I am study General English.'], answer: 0 },
      ],
      part2Prompt: {
        en: 'Part 2 (15 pts): Write a 45+ word paragraph describing your past schooling (Past Simple) AND your current university studies & hobbies (Present Simple / Present Continuous).',
        ku: 'بەشی ٢ (١٥ نمرە): پەرەگرافێک (لانیکەم ٤٥ وشە) بنووسە کە خوێندنی ڕابردووت (Past Simple) و خوێندنی ئێستات لە زانکۆ و خولیاکانت (Present Simple / Continuous) باس بکات.',
        ar: 'الجزء ٢ (15 درجة): اكتب فقرة (٤٥ كلمة فأكثر) تصف فيها دراستك السابقة (الماضي البسيط) ودراستك الجامعية الحالية وهواياتك (المضارع البسيط والمستمر).',
      },
      requiredSignals: ['attended', 'studied', 'am studying', 'enjoy', 'university'],
    },
  },
];
