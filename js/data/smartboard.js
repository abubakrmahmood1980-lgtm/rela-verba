// RELA — Motion-Graphics Smartboard Lectures (Sentence-by-Sentence Synchronized Motion Subtitles + Barzan OmniVoice)
// + Official Book DVD Videos with Full Timed Kurdish/Arabic Subtitles & Interactive Comprehension Quizzes

export const OFFICIAL_DVD_VIDEOS = [
  {
    id: 'dvd-1',
    label: 'DVD 1',
    file: './media/video/dvd1.mp4',
    vttKu: './media/video/dvd1_ku.vtt',
    vttAr: './media/video/dvd1_ar.vtt',
    title: {
      en: 'DVD 1 — Lesson 1.1: Students Discussing Academic Word Connections',
      ku: 'DVD 1 — وانەی ١.١: گفتوگۆی قوتابیان لەسەر پەیوەندی نێوان وشە ئەکادیمییەکان',
      ar: 'DVD 1 — الدرس ١.١: حوار الطلبة حول العلاقات بين المفردات الأكاديمية',
    },
    lessons: ['1.1'],
    cues: [
      { start: 1.6, end: 7.2, en: "What's the connection between History and Mathematics? — They're both subjects.", ku: 'پەیوەندی نێوان مێژوو (History) و بیرکاری (Mathematics) چییە؟ — هەردووکیان وانە و بابەتی خوێندنن.', ar: 'ما العلاقة بين التاريخ (History) والرياضيات (Mathematics)؟ — كلاهما مادتان دراسيتان.' },
      { start: 8.0, end: 13.5, en: "Begin and end. — That one's easy. They're opposites.", ku: 'دەستپێکردن (Begin) و کۆتاییهاتن (End). — ئەوە زۆر ئاسانە، پێچەوانەی یەکترن.', ar: 'يبدأ (Begin) وينتهي (End). — هذا سهل جداً، إنهما متضادتان.' },
      { start: 15.5, end: 26.3, en: 'What about lecturer and teacher? — They both teach. — Yes, but a lecturer teaches at a university, and a teacher works in a school.', ku: 'ئەی سەبارەت بە مامۆستای زانکۆ (lecturer) و مامۆستا (teacher)؟ — هەردووکیان وانە دەڵێنەوە. بەڵام lecturer لە زانکۆ وانە دەڵێتەوە و teacher لە قوتابخانە کار دەکات.', ar: 'ماذا عن المحاضر (lecturer) والمعلم (teacher)؟ — كلاهما يُدرّس، لكن المحاضر يُدرّس في الجامعة، بينما يعمل المعلم في المدرسة.' },
      { start: 28.3, end: 35.2, en: "In charge of and responsible for. — They're the same. They mean do a job.", ku: '«In charge of» و «responsible for». — هەمان شتن، مانای ئەنجامدانی کارێک دەدەن.', ar: 'عبارتا «In charge of» و «responsible for». — إنهما متشابهتان، وتعنيان القيام بعمل أو مهمة.' },
      { start: 35.5, end: 43.0, en: "Well, they're not quite the same, are they? In charge of goes with a place or group of people, like 'he's in charge of the library'.", ku: 'لە ڕاستیدا تەواو وەک یەک نین، وایە؟ «In charge of» لەگەڵ شوێن یان کۆمەڵێک کەس دێت، وەک: «ئەو بەرپرسی کتێبخانەکەیە».', ar: 'في الحقيقة هما ليستا متطابقتين تماماً، أليس كذلك؟ «In charge of» تُستخدم مع مكان أو مجموعة أشخاص، مثل: «هو المسؤول عن المكتبة».' },
      { start: 43.0, end: 49.8, en: "Whereas responsible for goes with an action or a thing, doesn't it? 'She's responsible for the schedule.'", ku: 'لە کاتێکدا «responsible for» لەگەڵ کارێک یان شتێک دێت، وایە؟ وەک: «ئەو بەرپرسی خشتەی وانەکانە».', ar: 'بينما تُستخدم «responsible for» مع فعل أو شيء محدد، أليس كذلك؟ مثل: «هي مسؤولة عن الجدول الدراسي».' },
      { start: 52.6, end: 57.5, en: "Head and in charge of. — That's easy too. They're the same.", ku: 'سەرۆک (Head) و بەرپرس (in charge of). — ئەوەش ئاسانە، هەمان مانایان هەیە.', ar: 'رئيس (Head) ومسؤول عن (in charge of). — هذا سهل أيضاً، لهما نفس المعنى.' },
      { start: 57.8, end: 65.6, en: "Well, not quite. You use them differently, don't you? You say 'she is the head of Year 1', or 'she is in charge of Year 1'.", ku: 'نا، تەواو وەک یەک نین؛ بە شێوەی جیاواز بەکاریان دەهێنیت، وایە؟ دەڵێیت «سەرۆکی قۆناغی یەکەم» (the head of Year 1) یان «بەرپرسی قۆناغی یەکەم» (in charge of Year 1).', ar: 'ليس تماماً؛ أنت تستخدمهما بشكل مختلف، أليس كذلك؟ نقول «رئيسة السنة الأولى» (the head of Year 1) أو «المسؤولة عن السنة الأولى» (in charge of Year 1).' },
      { start: 65.8, end: 69.0, en: "Yes, head is a noun. So we can say 'the head'.", ku: 'بەڵێ، وشەی «head» ناوە (noun)، بۆیە دەتوانین بڵێین «the head».', ar: 'نعم، كلمة «head» هي اسم (noun)، لذلك يمكننا أن نقول «the head».' },
      { start: 69.8, end: 77.8, en: "Accommodation and hall of residence? — They're both places to live. Accommodation is more general, I think.", ku: 'ئەی شوێنی نیشتەجێبوون (Accommodation) و بەشەناوخۆیی (hall of residence)؟ — هەردووکیان شوێنی ژیانن، پێم وایە Accommodation گشتیترە.', ar: 'وماذا عن السكن (Accommodation) والسكن الجامعي (hall of residence)؟ — كلاهما مكانان للعيش، وأعتقد أن كلمة Accommodation أكثر عمومية.' },
      { start: 78.2, end: 83.2, en: 'Yes, hall of residence is for students at a college or a university.', ku: 'بەڵێ، بەشەناوخۆیی (hall of residence) تایبەتە بە قوتابیانی کۆلێژ یان زانکۆ.', ar: 'نعم، السكن الجامعي (hall of residence) مخصص لطلبة الكلية أو الجامعة.' },
    ],
    quiz: [
      {
        q: { en: '1. What is the connection between "History" and "Mathematics"?', ku: '١. پەیوەندی نێوان "History" و "Mathematics" چییە؟', ar: '١. ما العلاقة بين "History" و "Mathematics"؟' },
        options: ['They are opposites', 'They are both academic subjects', 'They are places on campus', 'They are university staff'],
        answer: 1,
      },
      {
        q: { en: '2. According to the students, what is the difference between a "lecturer" and a "teacher"?', ku: '٢. بەپێی قسەی قوتابیان، جیاوازی نێوان "lecturer" و "teacher" چییە؟', ar: '٢. بحسب الطلبة، ما الفرق بين "lecturer" و "teacher"؟' },
        options: ['A lecturer teaches at a university, and a teacher works in a school', 'A teacher works only online', 'A lecturer manages money', 'They have completely different jobs unrelated to teaching'],
        answer: 0,
      },
      {
        q: { en: '3. Which phrase usually goes with a PLACE or a GROUP OF PEOPLE (e.g., the library)?', ku: '٣. کام دەستەواژە زیاتر لەگەڵ شوێن یان کۆمەڵێک کەس دێت (بۆ نموونە کتێبخانە)؟', ar: '٣. أي عبارة تُستخدم عادة مع مكان أو مجموعة أشخاص (مثل المكتبة)؟' },
        options: ['responsible for', 'in charge of', 'begin and end', 'hall of residence'],
        answer: 1,
      },
      {
        q: { en: '4. Why can we say "the head of Year 1", whereas we say "in charge of Year 1"?', ku: '٤. بۆچی دەڵێین "the head of Year 1" بەڵام دەڵێین "in charge of Year 1"؟', ar: '٤. لماذا نقول "the head of Year 1" بينما نقول "in charge of Year 1"؟' },
        options: ['Because "head" is a verb', 'Because "head" is a noun (so we can use "the head")', 'Because "in charge" is a place', 'Because they are opposites'],
        answer: 1,
      },
      {
        q: { en: '5. How is a "hall of residence" different from general "accommodation"?', ku: '٥. جیاوازی بەشەناوخۆیی (hall of residence) لەگەڵ وشەی گشتی "accommodation" چییە؟', ar: '٥. كيف يختلف "hall of residence" عن كلمة "accommodation" العامة؟' },
        options: ['It is a sports centre', 'It is specifically for students at a college or university', 'It is only for lecturers', 'It means a timetable'],
        answer: 1,
      },
    ],
  },
  {
    id: 'dvd-2',
    label: 'DVD 2',
    file: './media/video/dvd2.mp4',
    vttKu: './media/video/dvd2_ku.vtt',
    vttAr: './media/video/dvd2_ar.vtt',
    title: {
      en: 'DVD 2 — Lesson 1.2: Mr Peter Beech’s Welcome Speech & Mrs Pinner’s Campus Intro',
      ku: 'DVD 2 — وانەی ١.٢: وتاری بەخێرهێنانی بەڕێز پیتەر بیچ و ناساندنی کەمپ لەلایەن خاتوو پینەر',
      ar: 'DVD 2 — الدرس ١.٢: كلمة الترحيب للسيد بيتر بيتش ومقدمة السيدة بينر حول الحرم',
    },
    lessons: ['1.2', '1.3'],
    cues: [
      { start: 2.2, end: 7.4, en: "Okay, let's begin. Welcome to the Faculty of Education. My name is Peter Beech.", ku: 'باشە، با دەست پێ بکەین. بەخێربێن بۆ کۆلێژی پەروەردە. ناوم پیتەر بیچە.', ar: 'حسناً، لنبدأ. مرحباً بكم في كلية التربية. اسمي بيتر بيتش.' },
      { start: 7.9, end: 15.8, en: 'We all hope that you will have a great time here, and learn a lot too, of course.', ku: 'هەموومان هیوادارین کاتێکی زۆر خۆش لێرە بەسەر ببەن، و بێگومان شتی زۆریش فێرببن.', ar: 'نأمل جميعاً أن تقضوا وقتاً رائعاً هنا، وأن تتعلموا الكثير أيضاً بالطبع.' },
      { start: 16.5, end: 20.5, en: 'Okay, first some important information about people.', ku: 'باشە، سەرەتا هەندێک زانیاری گرنگ سەبارەت بە ستاف و کەسایەتییەکان.', ar: 'حسناً، أولاً بعض المعلومات المهمة حول الأشخاص والمسؤولين.' },
      { start: 20.5, end: 28.6, en: "As I said, I'm Peter Beech, I'm the Dean of Education, and that means I'm responsible for this faculty, the Faculty of Education.", ku: 'وەک وتم، من پیتەر بیچم و ڕاگری کۆلێژی پەروەردەم (Dean)، ئەوەش مانای وایە بەرپرسی ئەم کۆلێژەم، کۆلێژی پەروەردە.', ar: 'كما قلت، أنا بيتر بيتش، عميد كلية التربية، وهذا يعني أنني المسؤول عن هذه الكلية، كلية التربية.' },
      { start: 29.5, end: 35.3, en: 'The Bursar is Mrs Pearce. She deals with all the money, so she is a very important person.', ku: 'بەرپرسی دارایی (Bursar) خاتوو پیرسە. ئەو هەموو کاروباری پارە بەڕێوەدەبات، بۆیە کەسایەتییەکی زۆر گرنگە.', ar: 'أمينة الصندوق (Bursar) هي السيدة بيرس. إنها تتعامل مع جميع الشؤون المالية، لذا فهي شخصية مهمة جداً.' },
      { start: 36.0, end: 42.0, en: "This is Mrs Pinner. She is the Head of Year 1, and she's responsible for the schedule.", ku: 'ئەمە خاتوو پینەرە. ئەو سەرۆکی قۆناغی یەکەمە و بەرپرسی خشتەی وانەکانە (schedule).', ar: 'هذه السيدة بينر. إنها رئيسة السنة الأولى، وهي المسؤولة عن الجدول الدراسي.' },
      { start: 42.9, end: 47.5, en: 'After this meeting, Mrs Pinner is going to talk to you about your schedule for the first semester.', ku: 'دوای ئەم کۆبوونەوەیە، خاتوو پینەر سەبارەت بە خشتەی وانەکانتان بۆ وەرزی یەکەم قسەتان بۆ دەکات.', ar: 'بعد هذا الاجتماع، ستتحدث إليكم السيدة بينر حول جدولكم الدراسي للفصل الأول.' },
      { start: 48.3, end: 54.0, en: "The Accommodation Manager, that's Mr Heel; he's in charge of the halls of residence on the campus.", ku: 'بەڕێوەبەری نیشتەجێبوون، بەڕێز هیڵە؛ ئەو بەرپرسی بەشەناوخۆییەکانە لە ناو کەمپی زانکۆدا.', ar: 'مدير السكن هو السيد هيل؛ وهو المسؤول عن السكنات الطلابية داخل الحرم الجامعي.' },
      { start: 54.5, end: 61.1, en: 'And finally, Mr Ben Hill looks after the Resource Centre. Ben will help you find the information you need.', ku: 'و لە کۆتاییدا، بەڕێز بێن هیڵ سەرپەرشتی سەنتەری سەرچاوەکان دەکات. بێن یارمەتیتان دەدات ئەو زانیارییانە بدۆزنەوە کە پێویستتانن.', ar: 'وأخيراً، يشرف السيد بن هيل على مركز المصادر التعليمية. سيساعدكم بن في العثور على المعلومات التي تحتاجونها.' },
      { start: 61.9, end: 69.7, en: "Okay, well, that's it from me for the moment. Oh no, I forgot! One more very important person: Mr Mills.", ku: 'باشە، ئەمە هەموو شتێک بوو لە منەوە بۆ ئێستا. ئۆو نا، بیرم چوو! کەسایەتییەکی تری زۆر گرنگ هەیە: بەڕێز میڵز.', ar: 'حسناً، هذا كل شيء مني في الوقت الحالي. أوه لا، لقد نسيت! شخص آخر مهم جداً: السيد ميلز.' },
      { start: 70.1, end: 73.7, en: 'He helps international students if they have any problems.', ku: 'ئەو یارمەتی قوتابیانی نێودەوڵەتی دەدات ئەگەر هەر کێشەیەکیان هەبێت.', ar: 'إنه يساعد الطلبة الدوليين إذا واجهوا أي مشكلات.' },
      { start: 74.5, end: 80.4, en: "Okay, well I'll talk to you again later in Freshers' Week. Now, I'll hand over to Mrs Pinner.", ku: 'باشە، دواتر لە هەفتەی قوتابیانی قۆناغی یەکەمدا دیسان قسەتان لەگەڵ دەکەمەوە. ئێستا مایکەکە دەدەمە خاتوو پینەر.', ar: 'حسناً، سأتحدث إليكم مجدداً لاحقاً خلال أسبوع المستجدين. والآن أترك الكلمة للسيدة بينر.' },
      { start: 82.2, end: 86.4, en: 'Thank you, Mr Beech. Right.', ku: 'زۆر سوپاس بەڕێز بیچ. زۆر باشە.', ar: 'شكراً لك يا سيد بيتش. حسناً.' },
      { start: 87.4, end: 91.5, en: 'You need some information about the campus, the university buildings.', ku: 'پێویستتان بە هەندێک زانیارییە سەبارەت بە کەمپەکە و باڵەخانەکانی زانکۆ.', ar: 'تحتاجون إلى بعض المعلومات حول الحرم الجامعي ومباني الجامعة.' },
      { start: 92.4, end: 96.0, en: 'Firstly, the library is near the main entrance...', ku: 'سەرەتا، کتێبخانەکە لە نزیک دەروازەی سەرەکییەوەیە...', ar: 'أولاً، تقع المكتبة بالقرب من المدخل الرئيسي...' },
    ],
    quiz: [
      {
        q: { en: '1. Who is Peter Beech and what is he responsible for?', ku: '١. پیتەر بیچ کێیە و بەرپرسی چییە؟', ar: '١. من هو بيتر بيتش وعن ماذا هو مسؤول؟' },
        options: ['The Bursar — money', 'The Dean of Education — responsible for the Faculty of Education', 'The Accommodation Manager', 'The Head of Year 1'],
        answer: 1,
      },
      {
        q: { en: '2. Why does Mr Beech call Mrs Pearce (the Bursar) "a very important person"?', ku: '٢. بۆچی بەڕێز بیچ بە خاتوو پیرس (Bursar) دەڵێت کەسایەتییەکی زۆر گرنگە؟', ar: '٢. لماذا يصف السيد بيتش السيدة بيرس (Bursar) بأنها شخصية مهمة جداً؟' },
        options: ['She manages the halls of residence', 'She deals with all the money', 'She teaches Mathematics', 'She runs the Library'],
        answer: 1,
      },
      {
        q: { en: '3. Who is responsible for the Year 1 schedule?', ku: '٣. کێ بەرپرسی خشتەی وانەکانی قۆناغی یەکەمە (schedule)؟', ar: '٣. من المسؤولة عن جدول السنة الأولى الدراسي؟' },
        options: ['Mrs Pinner', 'Mr Ben Hill', 'Mr Heel', 'Mr Mills'],
        answer: 0,
      },
      {
        q: { en: '4. What is the difference between Mr Heel’s job and Mr Ben Hill’s job?', ku: '٤. جیاوازی نێوان کاری بەڕێز هیڵ (Mr Heel) و بەڕێز بێن هیڵ (Mr Ben Hill) چییە؟', ar: '٤. ما الفرق بين وظيفة السيد هيل (Mr Heel) والسيد بن هيل (Mr Ben Hill)؟' },
        options: ['Mr Heel is in charge of the halls of residence; Mr Ben Hill looks after the Resource Centre', 'They both work in the cafeteria', 'Mr Ben Hill deals with money; Mr Heel helps international students', 'They have the exact same job'],
        answer: 0,
      },
      {
        q: { en: '5. Who did Mr Beech almost forget to mention at the end, and who does he help?', ku: '٥. بەڕێز بیچ لە کۆتاییدا خەریک بوو کێی لەبیر بچێت، و ئەو یارمەتی کێ دەدات؟', ar: '٥. من كاد السيد بيتش أن ينساه في النهاية، ومن يساعد؟' },
        options: ['Mrs Pearce — local lecturers', 'Mr Mills — international students if they have any problems', 'Mrs Pinner — graduates', 'Mr Heel — library visitors'],
        answer: 1,
      },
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
        narrationEn: 'Dear students of Salahaddin University, welcome to RELA! Today we begin Theme One, Education. In your first year, you are called a fresher. Let us explore the key people and places on a university campus.',
        subKu: 'قوتابیانی خۆشەویستی زانکۆی سەلاحەدین، بەخێربێن بۆ ئەپڵیکەیشنی RELA! ئەمڕۆ دەست بە یەکەی یەکەم (Education) دەکەین. لە قۆناغی یەکەمدا پێت دەوترێت (fresher). با پێکەوە کەسایەتی و شوێنەکانی کەمپی زانکۆ بناسین.',
        subAr: 'طلبتنا الأعزاء في جامعة صلاح الدين، مرحباً بكم في تطبيق RELA! نبدأ اليوم بالوحدة الأولى (التعليم). في سنتك الأولى تُسمى طالباً مستجداً (fresher). لنستكشف معاً أهم الشخصيات والأماكن في الحرم الجامعي.',
        sentenceCues: [
          {
            en: 'Dear students of Salahaddin University, welcome to RELA!',
            ku: 'قوتابیانی خۆشەویستی زانکۆی سەلاحەدین، بەخێربێن بۆ ئەپڵیکەیشنی RELA!',
            ar: 'طلبتنا الأعزاء في جامعة صلاح الدين، مرحباً بكم في تطبيق RELA!',
          },
          {
            en: 'Today we begin Theme One, Education.',
            ku: 'ئەمڕۆ دەست بە یەکەی یەکەم (Education — پەروەردە) دەکەین.',
            ar: 'نبدأ اليوم بالوحدة الأولى: التعليم (Education).',
          },
          {
            en: 'In your first year, you are called a fresher.',
            ku: 'لە ساڵی یەکەمی زانکۆدا پێت دەوترێت (fresher — قوتابی قۆناغی یەکەم).',
            ar: 'في سنتك الجامعية الأولى تُسمى طالباً مستجداً (fresher).',
          },
          {
            en: 'Let us explore the key people and places on a university campus.',
            ku: 'با پێکەوە کەسایەتی و شوێنە گرنگەکانی کەمپی زانکۆ بناسین.',
            ar: 'لنستكشف معاً أهم الشخصيات والأماكن في الحرم الجامعي.',
          },
        ],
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
        sentenceCues: [
          {
            en: 'Look closely at the smartboard.',
            ku: 'بە وردی سەیری سمارت بۆردەکە بکە.',
            ar: 'انظر بتركيز إلى السبورة الذكية.',
          },
          {
            en: 'Notice the difference between "in charge of" and "responsible for".',
            ku: 'سەرنجی جیاوازی نێوان "in charge of" و "responsible for" بدە.',
            ar: 'لاحظ الفرق بين "in charge of" و "responsible for".',
          },
          {
            en: 'A Dean is responsible for a faculty.',
            ku: 'ڕاگر (Dean) بەرپرسی کۆلێژ یان فاکەڵتییە.',
            ar: 'العميد (Dean) مسؤول عن الكلية بالكامل.',
          },
          {
            en: 'The Bursar deals with fees.',
            ku: 'بەرپرسی دارایی (Bursar) مامەڵە لەگەڵ کرێی خوێندن دەکات.',
            ar: 'أمين الصندوق (Bursar) يتعامل مع الرسوم المالية.',
          },
          {
            en: 'And Mr Heel is in charge of the halls of residence, where students live on campus.',
            ku: 'بەڕێز هیڵیش بەرپرسی بەشەناوخۆییەکانە کە قوتابیان لە ناو کەمپدا تێیدا دەژین.',
            ar: 'والسيد هيل مسؤول عن السكنات الطلابية حيث يعيش الطلبة داخل الحرم.',
          },
        ],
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
        sentenceCues: [
          {
            en: 'Every university campus has essential buildings.',
            ku: 'هەموو کەمپێکی زانکۆ کۆمەڵێک باڵەخانەی سەرەکی هەیە.',
            ar: 'يضم كل حرم جامعي مباني أساسية مهمة.',
          },
          {
            en: 'Near the entrance, you find the Library and Resource Centre.',
            ku: 'نزیک دەروازەی سەرەکی، کتێبخانە و سەنتەری سەرچاوەکان دەدۆزیتەوە.',
            ar: 'قرب المدخل الرئيسي تجد المكتبة ومركز المصادر.',
          },
          {
            en: 'Opposite is the Admin Block for fees, and behind it is the Welfare Office and Medical Centre.',
            ku: 'بەرامبەری کارگێڕییە بۆ کرێی خوێندن، و لە پشتیشی نووسینگەی خۆشگوزەرانی و سەنتەری پزیشکییە.',
            ar: 'ومقابلها مبنى الإدارة للرسوم، وخلفه مكتب الرعاية والمركز الطبي.',
          },
          {
            en: 'Finally, the Students Union is the special place for students to socialize.',
            ku: 'لە کۆتاییدا یەکێتی قوتابیان (SU) شوێنی تایبەتی قوتابیانە بۆ کۆبوونەوە و چالاکی.',
            ar: 'وأخيراً اتحاد الطلبة (SU) هو المكان الخاص للطلبة للتواصل والأنشطة.',
          },
        ],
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
        sentenceCues: [
          {
            en: 'In university lectures, speakers often use new academic words.',
            ku: 'لە وانە زانکۆییەکاندا، مامۆستایان زۆرجار وشەی ئەکادیمی نوێ بەکاردەهێنن.',
            ar: 'في المحاضرات الجامعية، غالباً ما يستخدم المتحدثون كلمات أكاديمية جديدة.',
          },
          {
            en: 'Do not stop listening!',
            ku: 'هەرگیز مەوەستە لە گوێگرتن!',
            ar: 'لا تتوقف عن الاستماع أبداً!',
          },
          {
            en: 'Wait a second and listen for signal phrases like: That means, In other words, I mean, or which is.',
            ku: 'چرکەیەک چاوەڕێ بکە و گوێ لە دەستەواژە ئاماژەدەرەکان بگرە وەک: That means، In other words، I mean، یان which is.',
            ar: 'انتظر لحظة واستمع لعبارات الإشارة مثل: That means و In other words و I mean و which is.',
          },
          {
            en: 'The speaker is giving you the definition right after the word!',
            ku: 'چونکە قسەکەر ڕاستەوخۆ دوای وشەکە پێناسەکەت پێ دەڵێت!',
            ar: 'فالمتحدث يعطيك التعريف مباشرة بعد ذكر الكلمة!',
          },
        ],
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
        sentenceCues: [
          {
            en: 'Now look at the two grammar patterns on the board.',
            ku: 'ئێستا سەیری دوو شێوازە ڕێزمانییەکە بکە لەسەر تەختەکە.',
            ar: 'انظر الآن إلى القاعدتين النحويتين على السبورة.',
          },
          {
            en: 'To define a noun, use: Subject plus is plus a general word like person, place, or machine, plus extra information.',
            ku: 'بۆ پێناسەکردنی ناو: بکەر + is + وشەیەکی گشتی (وەک person, place, machine) + زانیاری زیادە بەکاربهێنە.',
            ar: 'لتعريف اسم، استخدم: الفاعل + is + كلمة عامة مثل person أو place أو machine + معلومات إضافية.',
          },
          {
            en: 'To define an action, use: Subject plus means or is, followed by a verb ending in ing, such as: Revising is going over something again.',
            ku: 'بۆ پێناسەکردنی کردار: بکەر + means یان is + کردارێک بە -ing، وەک: Revising is going over something again.',
            ar: 'ولتعرّف فعلاً، استخدم: الفاعل + means أو is متبوعاً بفعل ينتهي بـ ing مثل: Revising is going over something again.',
          },
        ],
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
        sentenceCues: [
          {
            en: 'Finally, in Lesson 1.5, Mr Mills teaches six British customs.',
            ku: 'لە کۆتاییدا، لە وانەی ١.٥دا بەڕێز میڵز شەش دابونەریتی بەریتانی فێر دەکات.',
            ar: 'أخيراً، في الدرس ١.٥ يشرح السيد ميلز ست عادات بريطانية.',
          },
          {
            en: 'Always use titles like Mr, Mrs, or Doctor with the surname, never the first name.',
            ku: 'هەمیشە نازناوەکانی Mr، Mrs، یان Doctor لەگەڵ ناوی خێزانی بەکاربهێنە نەک ناوی یەکەم.',
            ar: 'استخدم دائماً الألقاب مثل Mr أو Mrs أو Doctor مع اسم العائلة، وليس الاسم الأول أبداً.',
          },
          {
            en: 'Make polite eye contact, keep about sixty centimetres social distance, respect gender equality, and participate actively in tutorials.',
            ku: 'بە ڕێزەوە سەیری چاوی قسەکەر بکە، مەودای ٦٠ سم بپارێزە، ڕێز لە یەکسانی ڕەگەزی بگرە و بەشداری کارا لە توتۆریاڵەکاندا بکە.',
            ar: 'حافظ على التواصل البصري المهذب ومسافة ٦٠ سم، واحترم المساواة بين الجنسين، وشارك بفاعلية في الحلقات النقاشية.',
          },
        ],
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
        sentenceCues: [
          {
            en: 'Let us compare education systems.',
            ku: 'با سیستەمەکانی خوێندن بەراورد بکەین.',
            ar: 'دعونا نقارن بين أنظمة التعليم.',
          },
          {
            en: 'Britain has four stages of school: nursery, primary, secondary, and sixth form.',
            ku: 'بەریتانیا چوار قۆناغی قوتابخانەی هەیە: نێرسەری، بنەڕەتی، ناوەندی، و سیکس فۆرم.',
            ar: 'تضم بريطانيا أربع مراحل مدرسية: الروضة، الابتدائية، الثانوية، و Sixth Form.',
          },
          {
            en: 'Notice the key verb collocations: students take or sit an exam, and students do an assignment.',
            ku: 'سەرنجی هاوڕێیەتی کردارەکان بدە: قوتابیان take یان sit an exam دەکەن، و do an assignment دەکەن.',
            ar: 'انتبه للمتلازمات اللفظية: الطلاب يؤدون الامتحان بـ take/sit، وينجزون الواجب بـ do an assignment.',
          },
          {
            en: 'Never say "make an exam"!',
            ku: 'هەرگیز مەڵێ "make an exam"!',
            ar: 'لا تقل أبداً "make an exam"!',
          },
        ],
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
        sentenceCues: [
          {
            en: 'When giving a seminar talk in English, organize your ideas in two clear parts.',
            ku: 'کاتێک لە سیمینارێکدا بە ئینگلیزی قسە دەکەیت، بیرۆکەکانت بەسەر دوو بەشی ڕووندا دابەش بکە.',
            ar: 'عند إلقاء حديث في حلقة نقاشية بالإنجليزية، نظّم أفكارك في جزأين واضحين.',
          },
          {
            en: 'First, give general facts using the Present Simple tense.',
            ku: 'یەکەم، ڕاستییە گشتییەکان بە کاتی ڕانەبردووی سادە (Present Simple) باس بکە.',
            ar: 'أولاً، اذكر الحقائق العامة باستخدام زمن المضارع البسيط (Present Simple).',
          },
          {
            en: 'Second, share your personal experiences in the past using the Past Simple tense.',
            ku: 'دووەم، ئەزموونە کەسییەکانی ڕابردووت بە کاتی ڕابردووی سادە (Past Simple) بگێڕەرەوە.',
            ar: 'ثانياً، شارك تجاربك الشخصية السابقة باستخدام زمن الماضي البسيط (Past Simple).',
          },
          {
            en: 'Always move chronologically from earliest to latest.',
            ku: 'هەمیشە بە ڕیزبەندی کاتی لە کۆنترینەوە بەرەو نوێترین بڕۆ.',
            ar: 'انتقل دائماً بترتيب زمني من الأقدم إلى الأحدث.',
          },
        ],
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
        sentenceCues: [
          {
            en: 'In English, remember there are two verb families: the verb be and all other verbs.',
            ku: 'لە ئینگلیزیدا لەبیرت بێت دوو خێزانی کردار هەن: کرداری be و هەموو کردارەکانی تر.',
            ar: 'في الإنجليزية، تذكر وجود عائلتين من الأفعال: فعل الكينونة (be) وباقي الأفعال.',
          },
          {
            en: 'With be, we make negatives with isn’t, aren’t, wasn’t, weren’t.',
            ku: 'لەگەڵ کرداری be، نەرێ بە isn’t، aren’t، wasn’t، weren’t دروست دەکەین.',
            ar: 'مع فعل be نصيغ النفي باستخدام isn’t و aren’t و wasn’t و weren’t.',
          },
          {
            en: 'With other verbs, we need the helping verb do: don’t, doesn’t in the present, and didn’t plus the base verb in the past.',
            ku: 'لەگەڵ کردارەکانی تر پێویستمان بە کرداری یارمەتیدەر do هەیە: don’t و doesn’t لە ڕانەبردوودا، و didn’t + کرداری سادە لە ڕابردوودا.',
            ar: 'أما مع الأفعال الأخرى فنحتاج الفعل المساعد do: نستخدم don’t/doesn’t في المضارع، و didn’t + الفعل المجرد في الماضي.',
          },
        ],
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
        sentenceCues: [
          {
            en: 'Do not read an academic article word by word from the start.',
            ku: 'وتارێکی ئەکادیمی هەر لە سەرەتاوە وشە بە وشە مەخوێنەرەوە.',
            ar: 'لا تقرأ المقال الأكاديمي كلمة بكلمة من البداية.',
          },
          {
            en: 'First, read the heading and subheadings to predict the topic.',
            ku: 'سەرەتا سەردێڕ و ژێرسەردێڕەکان بخوێنەرەوە بۆ پێشبینیکردنی بابەتەکە.',
            ar: 'أولاً، اقرأ العنوان الرئيسي والعناوين الفرعية للتنبؤ بالموضوع.',
          },
          {
            en: 'Next, read the introduction to verify your prediction.',
            ku: 'پاشان پێشەکییەکە بخوێنەرەوە تا پێشبینییەکەت پشتڕاست بکەیتەوە.',
            ar: 'بعد ذلك، اقرأ المقدمة للتحقق من صحة توقعك.',
          },
          {
            en: 'Look for imperative verbs because they highlight practical advice and step-by-step instructions.',
            ku: 'بەدوای کردارە فەرمانییەکاندا بگەڕێ چونکە ئامۆژگاری کرداری و ڕێنمایی هەنگاو‌بەهەنگاو پیشان دەدەن.',
            ar: 'ابحث عن أفعال الأمر لأنها تُبرز النصائح العملية والتعليمات خطوة بخطوة.',
          },
        ],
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
        sentenceCues: [
          {
            en: 'Imperatives have no subject — they start directly with the base verb, or with Don’t or Never for strong negative advice.',
            ku: 'ڕستەی فەرمانی بکەری نییە — ڕاستەوخۆ بە کرداری سادە، یان بە Don’t و Never بۆ ئامۆژگاری نەرێنی بەهێز دەستپێدەکات.',
            ar: 'صيغة الأمر بدون فاعل — تبدأ مباشرة بالفعل المجرد، أو بـ Don’t و Never للنصيحة السلبية القوية.',
          },
          {
            en: 'Also watch time phrases at the start of sentences: Now, Currently, and Nowadays tell you the writer is talking about the present, while At one time, In the past, and Then point to the past.',
            ku: 'ئاگات لە دەستەواژە کاتییەکان بێت: Now، Currently، و Nowadays ئاماژەن بۆ ئێستا، بەڵام At one time، In the past، و Then ئاماژەن بۆ ڕابردوو.',
            ar: 'وانتبه لعبارات الزمن: Now و Currently و Nowadays تدل على الحاضر، بينما At one time و In the past و Then تدل على الماضي.',
          },
        ],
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
        sentenceCues: [
          {
            en: 'When writing assignments at Salahaddin University, start in the library if possible because books are checked and organized.',
            ku: 'لە کاتی نووسینی ئەرک و ڕاپۆرت لە زانکۆی سەلاحەدین، ئەگەر کرا لە کتێبخانەوە دەستپێبکە چونکە کتێبەکان پشکنراو و ڕێکخراون.',
            ar: 'عند كتابة التكاليف في جامعة صلاح الدين، ابدأ بالمكتبة إن أمكن لأن الكتب مدققة ومنظمة.',
          },
          {
            en: 'Online, prefer academic domains like dot a c, dot e d u, and dot g o v.',
            ku: 'لە ئینتەرنێتدا سەرچاوە ئەکادیمییەکان هەڵبژێرە وەک .ac و .edu و .gov.',
            ar: 'وعلى الإنترنت فضّل النطاقات الأكاديمية مثل .ac و .edu و .gov.',
          },
          {
            en: 'Always take notes in your own words and never cut and paste, because plagiarism is a serious university offence.',
            ku: 'هەمیشە بە وشەی خۆت تێبینی بنووسە و هەرگیز کۆپی و پەیست مەکە، چونکە دزی زانستی (Plagiarism) تاوانێکی گەورەی زانکۆییە.',
            ar: 'دوّن ملاحظاتك دائماً بأسلوبك الخاص ولا تنسخ وتلصق أبداً، لأن الانتحال العلمي مخالفة جامعية جسيمة.',
          },
        ],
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
        sentenceCues: [
          {
            en: 'In English academic writing, we group all sentences about one topic into the same paragraph.',
            ku: 'لە نووسینی ئەکادیمی ئینگلیزیدا، هەموو ڕستەکانی یەک بابەت دەخەینە ناو هەمان پەرەگرافەوە.',
            ar: 'في الكتابة الأكاديمية الإنجليزية نجمع كل الجمل التي تدور حول موضوع واحد في فقرة واحدة.',
          },
          {
            en: 'A winning university Personal Statement has eight clear paragraphs: Personal details, Course and reasons, Past schools, Present studies, Qualifications, Hobbies, Work, and a confident Conclusion.',
            ku: 'وتارێکی کەسی زانکۆیی سەرکەوتوو ٨ پەرەگرافی ڕوونی هەیە: زانیاری کەسی، کۆرس و هۆکار، قوتابخانەکانی پێشوو، خوێندنی ئێستا، بڕوانامەکان، خولیا، کار، و دەرەنجامێکی بەهێز.',
            ar: 'يتكون البيان الشخصي الجامعي الناجح من ٨ فقرات واضحة: البيانات الشخصية، التخصص وأسبابه، المدارس السابقة، الدراسة الحالية، المؤهلات، الهوايات، العمل، وخاتمة واثقة.',
          },
        ],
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
        sentenceCues: [
          {
            en: 'Watch out for one of the most common student errors!',
            ku: 'ئاگاداری یەکێک لە هەڵە هەرە باوەکانی قوتابیان بە!',
            ar: 'انتبه لواحد من أكثر أخطاء الطلبة شيوعاً!',
          },
          {
            en: 'After like, love, and enjoy, use the verb with ing: I enjoy learning English.',
            ku: 'دوای like و love و enjoy کردار بە -ing بەکاربهێنە: I enjoy learning English.',
            ar: 'بعد like و love و enjoy استخدم الفعل مع ing: I enjoy learning English.',
          },
          {
            en: 'After want and hope, use to plus the base verb: I want to study Engineering, and I hope to become an engineer.',
            ku: 'دوای want و hope وشەی to + کرداری سادە بەکاربهێنە: I want to study Engineering, and I hope to become an engineer.',
            ar: 'بعد want و hope استخدم to + المصدر: I want to study Engineering, and I hope to become an engineer.',
          },
          {
            en: 'Never write "I am like studying"!',
            ku: 'هەرگیز مەنووسە "I am like studying"!',
            ar: 'لا تكتب أبداً "I am like studying"!',
          },
        ],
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
        sentenceCues: [
          {
            en: 'Never submit your very first draft!',
            ku: 'هەرگیز یەکەم ڕەشنووست ڕاستەوخۆ پێشکەش مەکە!',
            ar: 'لا تُسلّم مسودتك الأولى أبداً!',
          },
          {
            en: 'Follow the TOWER of Writing: T for Think, O for Organize, W for Write your first draft, E for Edit — checking Spelling, Grammar, and Punctuation — and finally R for Rewrite your clean final version for the reader.',
            ku: 'تاوەری نووسین (TOWER) جێبەجێ بکە: Think (بیرکردنەوە)، Organize (ڕێکخستن)، Write (ڕەشنووسی یەکەم)، Edit (پێداچوونەوەی ڕێنووس S، ڕێزمان G، خاڵبەندی P)، و لە کۆتاییدا Rewrite (نووسینەوەی پاک و کۆتایی بۆ خوێنەر).',
            ar: 'اتبع برج الكتابة TOWER: فكّر (Think)، نظّم (Organize)، اكتب المسودة الأولى (Write)، دقّق الإملاء S والقواعد G والترقيم P (Edit)، وأخيراً أعد الكتابة (Rewrite) بنسخة نهائية نظيفة للقارئ.',
          },
        ],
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
