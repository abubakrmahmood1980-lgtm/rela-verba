// RELA / Verba — Motion-Graphics Smartboard Lectures (Narrated in English with Barzan Voice Profile)
// + Official Book DVD Video Subtitle Tracks (Off / Kurdish Sorani / Arabic) + Barzan Voice Samples

export const OFFICIAL_DVD_VIDEOS = [
  {
    id: 'dvd-1',
    file: './media/video/theme1_dvd.mp4',
    title: {
      en: 'DVD 1.A–1.C: Welcome to Greenhill University & Campus Tour',
      ku: 'ڤیدیۆی کتێب (١): بەخێرهاتن بۆ زانکۆی گرینهیڵ و گەشتی کەمپ',
      ar: 'فيديو الكتاب (١): الترحيب في جامعة غرين هيل وجولة الحرم',
    },
    lessons: ['1.1', '1.2', '1.3'],
    cues: [
      { start: 0, end: 18, ku: 'بەخێربێن بۆ کۆلێژی پەروەردە لە زانکۆی گرینهیڵ. ئەمە دەستپێکی هەفتەی قوتابیانی قۆناغی یەکەمە.', ar: 'مرحباً بكم في كلية التربية بجامعة غرين هيل. هذه بداية أسبوع الطلبة المستجدين.' },
      { start: 18, end: 42, ku: 'بەڕێز پیتەر بیچ ڕاگری کۆلێژە و بەرپرسی سەرجەم بەشەکانی کۆلێژی پەروەردەیە.', ar: 'السيد بيتر بيتش هو عميد الكلية والمسؤول عن جميع أقسام كلية التربية.' },
      { start: 42, end: 70, ku: 'خاتوو پیرس بەرپرسی داراییە (Bursar) و کاروباری پارە و کرێی خوێندن بەڕێوە دەبات.', ar: 'السيدة بيرس هي أمينة الصندوق (Bursar) وتدير جميع الشؤون المالية والرسوم.' },
      { start: 70, end: 100, ku: 'خاتوو پینەر سەرۆکی قۆناغی یەکەمە و بەرپرسی خشتەی وانەکانە (schedule). گوێ بگرە بۆ پێناسەی وشەکان.', ar: 'السيدة بينر هي رئيسة السنة الأولى والمسؤولة عن الجدول الدراسي. استمع جيداً لتعريف المصطلحات.' },
      { start: 100, end: 135, ku: 'کتێبخانە نزیک دەروازەی سەرەکییە و لە تەنیشتی سەنتەری سەرچاوەکانە (Resource Centre).', ar: 'المكتبة تقع قرب المدخل الرئيسي وبجانبها مركز المصادر التعليمية.' },
      { start: 135, end: 185, ku: 'بەشەناوخۆییەکان (Halls A, B, C) لە باکووری کەمپدان و یەکێتی قوتابیان (SU) شوێنێکی تایبەتە بۆ قوتابیان.', ar: 'السكنات الطلابية (A, B, C) في شمال الحرم، واتحاد الطلبة (SU) مكان خاص للطلاب.' },
    ],
  },
  {
    id: 'dvd-2',
    file: './media/video/theme1_dvd.mp4',
    title: {
      en: 'DVD 1.D–1.F: Academic Skills & British University Customs',
      ku: 'ڤیدیۆی کتێب (٢): کارامەییە ئەکادیمییەکان و دابونەریتی زانکۆی بەریتانی',
      ar: 'فيديو الكتاب (٢): المهارات الأكاديمية وعادات الجامعات البريطانية',
    },
    lessons: ['1.3', '1.5'],
    cues: [
      { start: 0, end: 25, ku: 'لە گوێگرتنی ئەکادیمیدا، هەمیشە چاوەڕێی پێناسەی وشە نوێیەکان بکە بە دەستەواژەکانی That means و In other words.', ar: 'في الاستماع الأكاديمي، انتظر دائماً تعريف الكلمات الجديدة بعبارات مثل That means و In other words.' },
      { start: 25, end: 55, ku: 'ئەرک (Assignment) کارێکە بە تەنیا ئەنجامی دەدەیت و دوا مۆڵەت (Deadline) کاتی کۆتایی تەسلیمکردنیەتی.', ar: 'التكليف (Assignment) عمل تنجزه بمفردك والموعد النهائي (Deadline) هو آخر وقت لتسليمه.' },
      { start: 55, end: 90, ku: 'توێژینەوە (Research) واتا خوێندنەوەی وتارەکان لە گۆڤارە زانستییەکان (Journals) و کتێبخانەدا.', ar: 'البحث (Research) يعني قراءة المقالات في المجلات العلمية والمكتبة.' },
      { start: 90, end: 130, ku: 'لە بەریتانیا لەگەڵ مامۆستا و سەرۆکی زانکۆ سەیری چاویان بکە و مەودای نزیکەی ٦٠ سانتیمەتر بپارێزە.', ar: 'في بريطانيا انظر في أعين المحاضرين وحافظ على مسافة اجتماعية بنحو ٦٠ سنتيمتراً.' },
      { start: 130, end: 185, ku: 'بەشداری کارا لە وانە و گفتوگۆکاندا (Tutorials) کلیلی سەرکەوتنتە لە زانکۆدا.', ar: 'المشاركة الفعالة في المحاضرات والحلقات النقاشية هي مفتاح نجاحك الجامعي.' },
    ],
  },
];

export const SMARTBOARD_LESSONS = {
  'listening-intro': {
    id: 'listening-intro',
    section: 'Listening',
    lessonCodes: ['1.1', '1.2'],
    title: {
      en: 'Smartboard 1: Freshers’ Week & University Roles',
      ku: 'سمارت بۆرد ١: هەفتەی قۆناغی یەکەم و ڕۆڵە زانکۆییەکان',
      ar: 'السبورة الذكية ١: أسبوع المستجدين وأدوار الكادر الجامعي',
    },
    slides: [
      {
        badge: 'STEP 1 • WELCOME TO THEME 1',
        title: 'Welcome, Salahaddin University Freshers!',
        cards: [
          { label: 'Course', main: 'General English — Theme 1: Education', sub: 'Listening • Speaking • Reading • Writing' },
          { label: 'Key Word', main: 'Fresher (n)', sub: 'A first-year university student' },
          { label: 'Key Skill', main: 'Listening to Lectures', sub: 'Hear academic roles & campus locations' },
        ],
        narrationEn: 'Dear students of Salahaddin University, welcome to RELA Verba! Today we begin Theme One, Education. In your first year, you are called a fresher. Let us explore the key people and places on a university campus.',
        subKu: 'قوتابیانی خۆشەویستی زانکۆی سەلاحەدین، بەخێربێن بۆ ئەپڵیکەیشنی RELA/Verba! ئەمڕۆ دەست بە یەکەی یەکەم (Education) دەکەین. لە قۆناغی یەکەمدا پێت دەوترێت (fresher). با پێکەوە کەسایەتی و شوێنەکانی کەمپی زانکۆ بناسین.',
        subAr: 'طلبتنا الأعزاء في جامعة صلاح الدين، مرحباً بكم في تطبيق RELA/Verba! نبدأ اليوم بالوحدة الأولى (التعليم). في سنتك الأولى تُسمى طالباً مستجداً (fresher). لنستكشف معاً أهم الشخصيات والأماكن في الحرم الجامعي.',
      },
      {
        badge: 'STEP 2 • UNIVERSITY ROLES',
        title: 'Who Is Responsible for What?',
        cards: [
          { label: 'Dean (Peter Beech)', main: 'Responsible for a Faculty', sub: 'Leads the entire college/faculty' },
          { label: 'Bursar (Mrs Pearce)', main: 'Deals with Money & Fees', sub: 'Course fees & financial office' },
          { label: 'Head of Year 1 (Pat Pinner)', main: 'Responsible for Schedule', sub: 'Organizes your semester timetable' },
          { label: 'Head of ISS (Tim Mills)', main: 'International Student Support', sub: 'Helps students adapt to campus life' },
        ],
        narrationEn: 'Look closely at the smartboard. Notice the difference between "in charge of" and "responsible for". A Dean is responsible for a faculty. The Bursar deals with fees. And Mr Heel is in charge of the halls of residence, where students live on campus.',
        subKu: 'بە وردی سەیری سمارت بۆردەکە بکە. جیاوازی نێوان "in charge of" و "responsible for" بزانە. ڕاگر (Dean) بەرپرسی کۆلێژە، Bursar کاروباری کرێی خوێندن بەڕێوەدەبات، و بەڕێز هیڵ بەرپرسی بەشەناوخۆییەکانە.',
        subAr: 'انظر بتركيز إلى السبورة الذكية. لاحظ الفرق بين "in charge of" و "responsible for". العميد مسؤول عن الكلية، وأمين الصندوق يدير الرسوم، والسيد هيل مسؤول عن السكن الطلابي.',
      },
      {
        badge: 'STEP 3 • CAMPUS MAP PLACES',
        title: 'Navigating Your University Campus',
        cards: [
          { label: 'Library & Resource Centre', main: 'Near the Main Entrance', sub: 'Books, computers & Internet research' },
          { label: 'Admin Block & Welfare Office', main: 'Opposite the Library', sub: 'Fees (Admin) & personal help (Welfare)' },
          { label: 'Students’ Union (SU)', main: 'Social Hub for Students', sub: 'Food court, clubs, laundrette & crèche' },
        ],
        narrationEn: 'Every university campus has essential buildings. Near the entrance, you find the Library and Resource Centre. Opposite is the Admin Block for fees, and behind it is the Welfare Office and Medical Centre. Finally, the Students Union is the special place for students to socialize.',
        subKu: 'هەموو کەمپێکی زانکۆ باڵەخانەی سەرەکی هەیە. نزیک دەروازە کتێبخانە و سەنتەری سەرچاوەکانە. بەرامبەری کارگێڕییە بۆ کرێی خوێندن، و لە پشتی نووسینگەی خۆشگوزەرانی و سەنتەری پزیشکییە. یەکێتی قوتابیانیش شوێنی کۆبوونەوەی قوتابیانە.',
        subAr: 'يضم كل حرم جامعي مباني أساسية: قرب المدخل توجد المكتبة ومركز المصادر، ومقابلها مبنى الإدارة للرسوم، وخلفه مكتب الرعاية والمركز الطبي، وأخيراً اتحاد الطلبة للاجتماع والأنشطة.',
      },
    ],
  },

  'listening-definitions': {
    id: 'listening-definitions',
    section: 'Listening',
    lessonCodes: ['1.3', '1.4', '1.5'],
    title: {
      en: 'Smartboard 2: Waiting for Definitions & Grammar of Defining',
      ku: 'سمارت بۆرد ٢: چاوەڕوانکردنی پێناسە و ڕێزمانی پێناسەکردن',
      ar: 'السبورة الذكية ٢: انتظار التعريفات وقواعد التعريف',
    },
    slides: [
      {
        badge: 'STEP 1 • LISTENING SKILL (1.3)',
        title: 'Do Not Panic When You Hear a New Word!',
        cards: [
          { label: 'Signal Phrase 1', main: 'That means ... / That is ...', sub: '“Head of Year 1 — that means I’m responsible for the schedule.”' },
          { label: 'Signal Phrase 2', main: 'I mean ... / In other words ...', sub: '“There’s a laundrette. In other words, you wash clothes there.”' },
          { label: 'Signal Phrase 3', main: '... which is / are ... (or pause)', sub: '“A food court — a place with lots of different restaurants.”' },
        ],
        narrationEn: 'In university lectures, speakers often use new academic words. Do not stop listening! Wait a second and listen for signal phrases like: That means, In other words, I mean, or which is. The speaker is giving you the definition right after the word!',
        subKu: 'لە وانە زانکۆییەکاندا، مامۆستا زۆرجار وشەی نوێ بەکاردەهێنێت. مەوەستە لە گوێگرتن! چرکەیەک چاوەڕێ بکە و گوێ لە دەستەواژە ئاماژەدەرەکان بگرە وەک: That means، In other words، I mean، چونکە قسەکەر ڕاستەوخۆ پێناسەکەت پێ دەڵێت!',
        subAr: 'في المحاضرات الجامعية، يستخدم المحاضر كلمات جديدة. لا تتوقف عن الاستماع! انتظر لحظة واستمع لعبارات الإشارة مثل That means و In other words و I mean، لأن المتحدث يعطيك التعريف مباشرة بعدها.',
      },
      {
        badge: 'STEP 2 • GRAMMAR OF DEFINING (1.4)',
        title: 'Two Golden Formulas for Defining',
        cards: [
          { label: 'Formula 1: Defining a NOUN', main: 'A(n) X + is + General Word + Extra Info', sub: 'A dean is a person in charge of a faculty.' },
          { label: 'General Words to Memorize', main: 'a person • a place • a machine • a text • a list', sub: 'A schedule is a list of days and times.' },
          { label: 'Formula 2: Defining an ACTION', main: 'X + means / is + Verb-ing + Extra Info', sub: 'Research means finding information in books or online.' },
        ],
        narrationEn: 'Now look at the two grammar patterns on the board. To define a noun, use: Subject plus is plus a general word like person, place, or machine, plus extra information. To define an action, use: Subject plus means or is, followed by a verb ending in ing, such as: Revising is going over something again.',
        subKu: 'ئێستا سەیری دوو یاسای ڕێزمانییەکە بکە. بۆ پێناسەکردنی ناو: ناو + is + وشەیەکی گشتی (person/place/machine) + زانیاری زیادە. بۆ پێناسەکردنی کردار: کردار + means/is + کردار بە -ing، وەک: Revising is going over something again.',
        subAr: 'انظر الآن إلى القاعدتين على السبورة. لتعريف اسم: الاسم + is + كلمة عامة (person/place/machine) + معلومات إضافية. ولتعريف فعل: الفعل + means/is + فعل ينتهي بـ ing مثل: Revising is going over something again.',
      },
      {
        badge: 'STEP 3 • BRITISH CUSTOMS (1.5)',
        title: '6 British University Customs to Remember',
        cards: [
          { label: 'Titles & Greetings', main: 'Title + Surname ONLY', sub: 'Say Mr Williams / Mrs Pearce (NOT Mr John!)' },
          { label: 'Eye Contact & Distance', main: 'Look in the eye • 60 cm', sub: 'Direct eye contact shows respect; stand arm’s length.' },
          { label: 'Handshakes & Participation', main: 'First meeting only • Ask questions', sub: 'Active participation in tutorials is expected!' },
        ],
        narrationEn: 'Finally, in Lesson 1.5, Mr Mills teaches six British customs. Always use titles like Mr, Mrs, or Doctor with the surname, never the first name. Make polite eye contact, keep about sixty centimetres social distance, respect gender equality, and participate actively in tutorials.',
        subKu: 'لە کۆتاییدا لە وانەی ١.٥دا بەڕێز میڵز شەش دابونەریتی بەریتانی ڕوون دەکاتەوە. نازناو هەمیشە لەگەڵ ناوی خێزانی بەکاربهێنە نەک ناوی یەکەم. سەیری چاوی قسەکەر بکە، مەودای ٦٠ سم بپارێزە، و بەشداری کارا لە گفتوگۆکاندا بکە.',
        subAr: 'أخيراً في الدرس ١.٥ يشرح السيد ميلز ست عادات بريطانية: استخدم الألقاب مع اسم العائلة فقط، حافظ على التواصل البصري ومسافة ٦٠ سم، احترم المساواة، وشارك بفاعلية في الحلقات النقاشية.',
      },
    ],
  },

  'speaking-systems': {
    id: 'speaking-systems',
    section: 'Speaking',
    lessonCodes: ['1.6', '1.7', '1.8', '1.9', '1.10', 'EE'],
    title: {
      en: 'Smartboard 3: Organizing a Talk & Present vs Past Simple',
      ku: 'سمارت بۆرد ٣: ڕێکخستنی وتار و ڕانەبردوو بەرامبەر ڕابردووی سادە',
      ar: 'السبورة الذكية ٣: تنظيم الحديث والمضارع البسيط مقابل الماضي البسيط',
    },
    slides: [
      {
        badge: 'STEP 1 • UK EDUCATION SYSTEM (1.6 – 1.7)',
        title: 'Four Stages of Schooling in Britain',
        cards: [
          { label: '1. Nursery (Ages 3–5)', main: 'No exams', sub: 'Like kindergarten in Kurdistan' },
          { label: '2. Primary (Ages 5–11)', main: '6 years • Mostly mixed', sub: 'A few sit the 11+ exam' },
          { label: '3. Secondary (Ages 11–16)', main: '5 years • Compulsory', sub: 'GCSE exams at age 16' },
          { label: '4. Sixth Form (Ages 16–18)', main: '2 years • Optional', sub: 'A-level exams → 50% go to university' },
        ],
        narrationEn: 'Let us compare education systems. Britain has four stages of school: nursery, primary, secondary, and sixth form. Notice the key verb collocations: students take or sit an exam, and students do an assignment. Never say "make an exam"!',
        subKu: 'با سیستەمی خوێندن بەراورد بکەین. بەریتانیا چوار قۆناغی هەیە: نێرسەری، بنەڕەتی، ناوەندی، و سیکس فۆرم. سەرنجی دەستەواژە گرنگەکان بدە: دەڵێین take/sit an exam و do an assignment. هەرگیز مەڵێ make an exam!',
        subAr: 'لنقارن أنظمة التعليم: تضم بريطانيا ٤ مراحل هي الروضة، الابتدائية، الثانوية، و Sixth Form. انتبه للتراكيب اللغوية: نستخدم take أو sit مع الامتحان و do مع الواجب، ولا نقل أبداً make an exam!',
      },
      {
        badge: 'STEP 2 • ORGANIZING A TALK (1.8)',
        title: 'The 2-Part Logical Structure',
        cards: [
          { label: 'Part 1: General Facts', main: 'Use PRESENT SIMPLE', sub: '“Kurdistan has primary and secondary schools.”' },
          { label: 'Part 2: Personal Experience', main: 'Use PAST SIMPLE', sub: '“I started primary school at six. I liked my teachers.”' },
          { label: 'Internal Order', main: 'Chronological Order', sub: 'Earliest → Latest (Nursery → Primary → Secondary → University)' },
        ],
        narrationEn: 'When giving a seminar talk in English, organize your ideas in two clear parts. First, give general facts using the Present Simple tense. Second, share your personal experiences in the past using the Past Simple tense. Always move chronologically from earliest to latest.',
        subKu: 'کاتێک لە سیمینارێکدا بە ئینگلیزی قسە دەکەیت، وتارەکەت بکە دوو بەش: یەکەم، ڕاستییە گشتییەکان بە ڕانەبردووی سادە (Present Simple). دووەم، ئەزموونی تایبەتی خۆت بە ڕابردووی سادە (Past Simple)، بە ڕیزبەندی کاتی لە کۆنترینەوە بۆ نوێترین.',
        subAr: 'عند تقديم حديث باللغة الإنجليزية، نظمه في جزأين: أولاً الحقائق العامة بزمن المضارع البسيط، وثانياً تجربتك الشخصية بزمن الماضي البسيط، بترتيب زمني من الأقدم إلى الأحدث.',
      },
      {
        badge: 'STEP 3 • PRESENT VS PAST GRAMMAR (1.9)',
        title: 'Verb "Be" vs Other Verbs',
        cards: [
          { label: 'Present Simple (be)', main: 'is / are / isn’t / aren’t', sub: 'Education is compulsory up to 16.' },
          { label: 'Present Simple (other)', main: 'verb / verb+s • don’t / doesn’t', sub: 'Primary school lasts six years. Children don’t take exams.' },
          { label: 'Past Simple (be)', main: 'was / were / wasn’t / weren’t', sub: 'I was good at primary school. Exams weren’t easy.' },
          { label: 'Past Simple (other)', main: 'verb-ed / irregular • didn’t + base', sub: 'I started at five. I took exams. I didn’t leave at 16.' },
        ],
        narrationEn: 'In English, remember there are two verb families: the verb be and all other verbs. With be, we make negatives with isn’t, aren’t, wasn’t, weren’t. With other verbs, we need the helping verb do: don’t, doesn’t in the present, and didn’t plus the base verb in the past.',
        subKu: 'لە ئینگلیزیدا دوو جۆر کردار هەن: کرداری be و کردارەکانی تر. لەگەڵ be نەرێ بە isn’t/aren’t/wasn’t/weren’t دەکرێت. لەگەڵ کردارەکانی تر don’t/doesn’t بۆ ڕانەبردوو و didn’t + کرداری سادە بۆ ڕابردوو بەکاردەهێنین.',
        subAr: 'تذكر أن في الإنجليزية نوعين من الأفعال: فعل الكينونة (be) وباقي الأفعال. مع be ننفي بـ isn’t/aren’t/wasn’t/weren’t، أما مع الأفعال الأخرى فنستخدم don’t/doesn’t في المضارع و didn’t + المصدر في الماضي.',
      },
    ],
  },

  'reading-research': {
    id: 'reading-research',
    section: 'Reading',
    lessonCodes: ['1.11', '1.12', '1.13', '1.14', '1.15', 'KQ'],
    title: {
      en: 'Smartboard 4: Reading Strategies, Imperatives & Academic Research',
      ku: 'سمارت بۆرد ٤: ستراتیژی خوێندنەوە، فەرمان و توێژینەوەی زانکۆیی',
      ar: 'السبورة الذكية ٤: استراتيجيات القراءة والأمر والبحث الجامعي',
    },
    slides: [
      {
        badge: 'STEP 1 • PREPARING TO READ (1.12 – 1.13)',
        title: 'Smart Academic Readers Predict First!',
        cards: [
          { label: 'Step A', main: 'Read Title & Subheadings', sub: 'Ask: What information is inside this text?' },
          { label: 'Step B', main: 'Read First Paragraph', sub: 'Check: Was my prediction correct?' },
          { label: 'Step C', main: 'Spot Imperatives', sub: 'Imperatives signal advice (“Buy a calendar”) or instructions (“Switch on”).' },
        ],
        narrationEn: 'Do not read an academic article word by word from the start. First, read the heading and subheadings to predict the topic. Next, read the introduction to verify your prediction. Look for imperative verbs because they highlight practical advice and step-by-step instructions.',
        subKu: 'وتارێکی ئەکادیمی هەر لە سەرەتاوە وشە بە وشە مەخوێنەرەوە. سەرەتا سەردێڕ و ژێرسەردێڕەکان بخوێنەرەوە بۆ پێشبینیکردن، پاشان پێشەکییەکە بخوێنەرەوە. سەرنجی کردارە فەرمانییەکان بدە چونکە ئامۆژگاری و ڕێنمایی پیشان دەدەن.',
        subAr: 'لا تقرأ المقال الأكاديمي كلمة بكلمة مباشرة. اقرأ العنوان والعناوين الفرعية أولاً للتنبؤ بالموضوع، ثم المقدمة للتحقق من توقعك. وانتبه لأفعال الأمر لأنها تشير للنصائح والتعليمات.',
      },
      {
        badge: 'STEP 2 • IMPERATIVES & TIME PHRASES (1.14)',
        title: 'Giving Advice & Spotting Time',
        cards: [
          { label: 'Positive Imperative', main: 'Base Verb (NO Subject!)', sub: 'Relax! • Buy a calendar. • Always do your best.' },
          { label: 'Negative Imperative', main: 'Don’t / Never + Base Verb', sub: 'Don’t worry! • Never give your password.' },
          { label: 'Present Time Phrases', main: 'Now • Nowadays • Currently • At the moment', sub: 'Signal Present Simple / Continuous' },
          { label: 'Past Time Phrases', main: 'In the past • At one time • Then • Last week', sub: 'Signal Past Simple' },
        ],
        narrationEn: 'Imperatives have no subject — they start directly with the base verb, or with Don’t or Never for strong negative advice. Also watch time phrases at the start of sentences: Now, Currently, and Nowadays tell you the writer is talking about the present, while At one time, In the past, and Then point to the past.',
        subKu: 'ڕستەی فەرمانی بکەری نییە و ڕاستەوخۆ بە کرداری سادە یان Don’t / Never دەستپێدەکات. هەروەها دەستەواژە کاتییەکان وەک Now و Nowadays ئاماژەن بۆ ئێستا، بەڵام In the past و At one time و Then ئاماژەن بۆ ڕابردوو.',
        subAr: 'صيغة الأمر لا تحتوي على فاعل وتبدأ بالفعل المجرد أو بـ Don’t / Never للنفي. كما أن عبارات الزمن مثل Now و Nowadays تشير للحاضر، بينما In the past و At one time و Then تشير للماضي.',
      },
      {
        badge: 'STEP 3 • DOING RESEARCH & AVOIDING PLAGIARISM (1.15)',
        title: 'Four Golden Rules of University Research',
        cards: [
          { label: '1. Primary vs Secondary', main: 'Experiment vs Library/Books', sub: 'Primary = first research; Secondary = other people’s work' },
          { label: '2. Academic Domains', main: 'Prefer .ac .edu .org .gov', sub: 'Be careful with .com, .co.uk, and personal (~) sites' },
          { label: '3. Multiple Sources', main: 'Check accuracy & record URLs', sub: 'Always verify facts across more than one source' },
          { label: '4. Avoid Plagiarism', main: 'Write in your OWN words!', sub: 'Never cut and paste — computer tools detect copying' },
        ],
        narrationEn: 'When writing assignments at Salahaddin University, start in the library if possible because books are checked and organized. Online, prefer academic domains like dot a c, dot e d u, and dot g o v. Always take notes in your own words and never cut and paste, because plagiarism is a serious university offence.',
        subKu: 'لە کاتی نووسینی ڕاپۆرت لە زانکۆی سەلاحەدین، ئەگەر کرا لە کتێبخانەوە دەستپێبکە. لە ئینتەرنێت سەرچاوە ئەکادیمییەکان (.ac, .edu, .gov) هەڵبژێرە. هەمیشە بە وشەی خۆت بنووسە و هەرگیز کۆپی و پەیست مەکە، چونکە دزی زانستی (Plagiarism) سزای قورسی هەیە.',
        subAr: 'عند كتابة بحوثك في جامعة صلاح الدين، ابدأ بالمكتبة إن أمكن. وعلى الإنترنت فضّل النطاقات الأكاديمية (.ac, .edu, .gov). دوّن ملاحظاتك بأسلوبك الخاص ولا تنسخ وتلصق أبداً، لأن الانتحال العلمي مخالفة جامعية خطيرة.',
      },
    ],
  },

  'writing-statement': {
    id: 'writing-statement',
    section: 'Writing',
    lessonCodes: ['1.16', '1.17', '1.18', '1.19', '1.20', 'PF'],
    title: {
      en: 'Smartboard 5: Personal Statements, Tenses & The TOWER of Writing',
      ku: 'سمارت بۆرد ٥: وتاری کەسی، کاتەکان و تاوەری نووسین (TOWER)',
      ar: 'السبورة الذكية ٥: البيان الشخصي والأزمنة وبرج الكتابة (TOWER)',
    },
    slides: [
      {
        badge: 'STEP 1 • APPLICATION FORMS & 8 PARAGRAPHS (1.17 – 1.18)',
        title: 'One Subject = One Clear Paragraph',
        cards: [
          { label: 'Form Rules', main: 'BLOCK CAPITALS • DD/MM/YYYY', sub: 'Follow instructions: delete as applicable, tick ONE box!' },
          { label: 'Paragraphs 1 – 4', main: '1. Personal Details • 2. Course + Reasons', sub: '3. Past Schools • 4. Current Study + Subjects' },
          { label: 'Paragraphs 5 – 8', main: '5. Qualifications • 6. Hobbies', sub: '7. Work Experience • 8. Conclusion' },
        ],
        narrationEn: 'In English academic writing, we group all sentences about one topic into the same paragraph. A winning university Personal Statement has eight clear paragraphs: Personal details, Course and reasons, Past schools, Present studies, Qualifications, Hobbies, Work, and a confident Conclusion.',
        subKu: 'لە نووسینی ئینگلیزیدا هەموو ڕستەکانی یەک بابەت دەخرێنە یەک پەرەگراف. وتاری کەسی سەرکەوتوو ٨ پەرەگرافی ڕوونی هەیە: زانیاری کەسی، کۆرس و هۆکار، قوتابخانەکانی پێشوو، خوێندنی ئێستا، بڕوانامەکان، خولیا، کار، و دەرەنجام.',
        subAr: 'في الكتابة الإنجليزية نجمع كل الجمل حول موضوع واحد في فقرة واحدة. يتكون البيان الشخصي الناجح من ٨ فقرات واضحة: البيانات الشخصية، التخصص والأسباب، المدارس السابقة، الدراسة الحالية، المؤهلات، الهوايات، العمل، والخاتمة.',
      },
      {
        badge: 'STEP 2 • GRAMMAR FOR WRITING (1.19)',
        title: 'Choosing the Exact Tense & Verb Pattern',
        cards: [
          { label: 'General Facts (Present Simple)', main: 'I am 18. I live in Erbil.', sub: 'Permanent facts about yourself' },
          { label: 'Likes vs Wants/Hopes', main: 'like / love / enjoy + V-ing', sub: 'want / hope + TO + base verb (I hope to become a doctor!)' },
          { label: 'Actions Now (Present Continuous)', main: 'I am studying Engineering.', sub: 'Happening around this period of life' },
          { label: 'Past Events (Past Simple)', main: 'I attended / I obtained / I scored', sub: 'Finished schools & exams' },
        ],
        narrationEn: 'Watch out for one of the most common student errors! After like, love, and enjoy, use the verb with ing: I enjoy learning English. After want and hope, use to plus the base verb: I want to study Engineering, and I hope to become an engineer. Never write "I am like studying"!',
        subKu: 'ئاگاداری هەڵە باوەکە بە! دوای like و love و enjoy کردار بە -ing دێت (I enjoy learning). بەڵام دوای want و hope وشەی to + کرداری سادە دێت (I hope to become a doctor). هەرگیز مەنووسە "I am like studying"!',
        subAr: 'انتبه لأشهر خطأ لدى الطلبة! بعد like و love و enjoy نستخدم فعل + ing (I enjoy learning)، أما بعد want و hope فنستخدم to + المصدر (I hope to become a doctor). ولا تكتب أبداً I am like studying!',
      },
      {
        badge: 'STEP 3 • THE TOWER OF WRITING (1.20)',
        title: 'Five Stages to an A+ Personal Statement',
        cards: [
          { label: 'T — Think', main: 'Who? What? Where?', sub: 'Brainstorm audience, content & facts' },
          { label: 'O — Organize', main: 'Plan paragraphs', sub: 'Group notes logically into sections' },
          { label: 'W — Write', main: 'First Draft', sub: 'Writing for the writer (get ideas down)' },
          { label: 'E & R — Edit → Rewrite', main: 'Check S / G / P → Final Copy', sub: 'S=Spelling, G=Grammar, P=Punctuation → Writing for the reader!' },
        ],
        narrationEn: 'Never submit your very first draft! Follow the TOWER of Writing: T for Think, O for Organize, W for Write your first draft, E for Edit — checking Spelling, Grammar, and Punctuation — and finally R for Rewrite your clean final version for the reader.',
        subKu: 'هەرگیز یەکەم ڕەشنووست ڕاستەوخۆ پێشکەش مەکە! تاوەری نووسین (TOWER) جێبەجێ بکە: Think (بیرکردنەوە)، Organize (ڕێکخستن)، Write (نووسینی ڕەشنووس)، Edit (پێداچوونەوەی ڕێنووس S، ڕێزمان G، خاڵبەندی P)، و Rewrite (نووسینەوەی کۆتایی).',
        subAr: 'لا تُسلّم مسودتك الأولى أبداً! اتبع برج الكتابة TOWER: فكّر (Think)، نظّم (Organize)، اكتب المسودة الأولى (Write)، دقّق الإملاء S والقواعد G والترقيم P (Edit)، ثم أعد الكتابة بنسخة نهائية نظيفة للقارئ (Rewrite).',
      },
    ],
  },
};

export function getSmartboardForLesson(lessonCode) {
  for (const sb of Object.values(SMARTBOARD_LESSONS)) {
    if (sb.lessonCodes.includes(lessonCode)) return sb;
  }
  return SMARTBOARD_LESSONS['listening-intro'];
}
