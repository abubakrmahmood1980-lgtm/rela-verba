// RELA / Verba — Enhanced Speaking Studio (Beyond-the-Book Practice)
// Categories: Daily Campus Scenarios, Quick Response Drills, Roleplay, Short Conversations

export const SPEAKING_PRACTICE = [
  // 1. DAILY CAMPUS SCENARIOS
  {
    id: 'sp-campus-1',
    category: 'daily',
    title: {
      en: 'Finding Your Classroom at Salahaddin University',
      ku: 'دۆزینەوەی هۆڵی وانەکەت لە زانکۆی سەلاحەدین',
      ar: 'البحث عن قاعة المحاضرات في جامعة صلاح الدين',
    },
    prompt: {
      en: 'It is your first morning on campus. Politely ask an older student where the General English lecture hall and the Resource Centre are located.',
      ku: 'یەکەم بەیانیتە لە کەمپی زانکۆ. بە ئەدەبەوە لە قوتابییەکی قۆناغی باڵاتر بپرسە هۆڵی ئینگلیزی گشتی و سەنتەری سەرچاوەکان لە کوێن.',
      ar: 'إنه صباحك الأول في الحرم الجامعي. اسأل طالباً أكبر منك بأدب عن مكان قاعة اللغة الإنجليزية ومركز المصادر.',
    },
    modelAnswer: 'Excuse me, I am a first-year student. Could you please tell me where the General English lecture hall is? Also, is the Resource Centre near the main library?',
    keywords: ['excuse me', 'first-year', 'lecture hall', 'resource centre', 'library'],
    tips: {
      en: 'Start with a polite opener ("Excuse me") and keep steady eye contact.',
      ku: 'بە دەستەواژەی ڕێزدارانەی "Excuse me" دەستپێبکە و سەیری چاوی قسەکەر بکە.',
      ar: 'ابدأ بعبارة مهذبة مثل "Excuse me" وحافظ على التواصل البصري.',
    },
  },
  {
    id: 'sp-campus-2',
    category: 'daily',
    title: {
      en: 'Visiting the Library & Borrowing a Book',
      ku: 'سەردانی کتێبخانە و بەکرێگرتنی کتێب',
      ar: 'زيارة المكتبة واستعارة كتاب',
    },
    prompt: {
      en: 'Ask the university librarian for help finding secondary research sources for your first assignment, and ask if a specific textbook is currently out.',
      ku: 'داوای یارمەتی لە کتێبخانەوانەکە بکە بۆ دۆزینەوەی سەرچاوە بۆ یەکەم ڕاپۆرتەکەت و بپرسە ئایا کتێبێکی دیاریکراو بەردەستە یان بەکرێگیراوە (out).',
      ar: 'اطلب مساعدة أمين المكتبة للعثور على مصادر لبحثك الأول، واسأله إن كان كتاب معين معاراً حالياً.',
    },
    modelAnswer: 'Good morning. I am doing research for my first assignment on education systems. Could you help me find two academic books, and check if this textbook is out at the moment?',
    keywords: ['good morning', 'research', 'assignment', 'academic', 'out'],
    tips: {
      en: 'Remember: "research" is uncountable — never say "a research"!',
      ku: 'بیرت بێت: "research" ناژمێردرێت — هەرگیز مەڵێ "a research"!',
      ar: 'تذكر أن كلمة "research" غير معدودة — لا تقل أبداً "a research"!',
    },
  },

  // 2. QUICK RESPONSE DRILLS
  {
    id: 'sp-quick-1',
    category: 'quick',
    title: {
      en: 'Quick Drill 1: Define a University Term in 10 Seconds',
      ku: 'ڕاهێنانی خێرا ١: پێناسەکردنی زاراوەیەکی زانکۆیی لە ١٠ چرکەدا',
      ar: 'تدريب سريع ١: عرّف مصطلحاً جامعياً في ١٠ ثوانٍ',
    },
    prompt: {
      en: 'Your classmate asks: "What does a Dean do, and what is a deadline?" Answer clearly using the defining grammar from Lesson 1.4!',
      ku: 'هاوپۆلەکەت دەپرسێت: "ڕاگر (Dean) چی دەکات و deadline چییە؟" بە ڕوونی وەڵام بدەرەوە بە یاسای وانەی ١.٤!',
      ar: 'يسألك زميلك: "ماذا يفعل العميد، وما هو الـ deadline؟" أجب بوضوح باستخدام قواعد الدرس ١.٤!',
    },
    modelAnswer: 'A dean is a person who is responsible for a whole faculty. A deadline is the final time or date to give in an assignment.',
    keywords: ['dean', 'person', 'responsible', 'faculty', 'deadline', 'assignment'],
    tips: {
      en: 'Use the exact pattern: "A(n) X is a person / time ...".',
      ku: 'شێوازی "A dean is a person..." بەکاربهێنە.',
      ar: 'استخدم النمط الدقيق: "A dean is a person ...".',
    },
  },
  {
    id: 'sp-quick-2',
    category: 'quick',
    title: {
      en: 'Quick Drill 2: Give Advice to a Stressed Fresher',
      ku: 'ڕاهێنانی خێرا ٢: ئامۆژگاریکردنی قوتابییەکی شڵەژاو',
      ar: 'تدريب سريع ٢: قدّم نصيحة لطالب مستجد متوتر',
    },
    prompt: {
      en: 'A friend says: "University is so hard! I always forget deadlines and sleep late!" Give 3 pieces of advice using Imperatives (Lesson 1.14).',
      ku: 'هاوڕێیەکت دەڵێت: "زانکۆ زۆر قورسە و دوا مۆڵەتەکانم لەبیر دەچێت!" ٣ ئامۆژگاری پێ بدە بە ڕستەی فەرمانی (وانەی ١.١٤).',
      ar: 'يقول صديقك: "الجامعة صعبة وأنسى مواعيد التسليم!" قدم له ٣ نصائح بصيغة الأمر (الدرس ١.١٤).',
    },
    modelAnswer: 'Relax and do not worry! Buy a calendar to remind you of your deadlines. Eat sensibly, sleep well, and never cram the night before an exam.',
    keywords: ['relax', 'worry', 'buy', 'calendar', 'deadlines', 'sensibly'],
    tips: {
      en: 'Use both positive imperatives (Buy, Eat) and negative imperatives (Don’t worry, Never cram).',
      ku: 'هەم فەرمانی ئەرێنی و هەم نەرێنی (Don’t / Never) بەکاربهێنە.',
      ar: 'استخدم الأمر الإيجابي (Buy, Eat) والنهي (Don’t worry, Never cram).',
    },
  },

  // 3. INTERACTIVE ROLEPLAY
  {
    id: 'sp-role-1',
    category: 'roleplay',
    title: {
      en: 'Roleplay 1: Joining a University Club (Drama / IT / Sports)',
      ku: 'ڕۆڵگێڕان ١: بەشداریکردن لە یانەیەکی زانکۆ (شانۆ / IT / وەرزش)',
      ar: 'تمثيل أدوار ١: الانضمام إلى نادٍ جامعي',
    },
    prompt: {
      en: 'You are at the Students’ Union Clubs Fair. Introduce yourself, say which club you want to join (e.g., Drama Club or Volleyball Club), and ask about meeting times and location.',
      ku: 'تۆ لە پێشانگای یانەکانی یەکێتی قوتابیانیت. خۆت بناسێنە، بڵێ دەتەوێت بچیتە کام یانە، و پرسیار دەربارەی کات و شوێنی کۆبوونەوە بکە.',
      ar: 'أنت في معرض الأندية الطلابية. عرّف بنفسك واذكر النادي الذي ترغب بالانضمام إليه واسأل عن موعد ومكان الاجتماعات.',
    },
    modelAnswer: 'Hello! My name is Alan and I am a fresher at Salahaddin University. I enjoy acting and meeting new people, so I want to join the Drama Club. When and where do the meetings take place?',
    keywords: ['name', 'fresher', 'enjoy', 'want to join', 'meetings', 'when', 'where'],
    tips: {
      en: 'Remember: enjoy + V-ing ("I enjoy acting") and want + to + verb ("I want to join").',
      ku: 'لەبیرت بێت: enjoy + ing و want + to + کردار.',
      ar: 'تذكر: enjoy + فعل-ing و want + to + مصدر.',
    },
  },
  {
    id: 'sp-role-2',
    category: 'roleplay',
    title: {
      en: 'Roleplay 2: Meeting Your Academic Tutor (Titles & Questions)',
      ku: 'ڕۆڵگێڕان ٢: چاوپێکەوتن لەگەڵ مامۆستای ڕێنماییکار',
      ar: 'تمثيل أدوار ٢: مقابلة المرشد الأكاديمي',
    },
    prompt: {
      en: 'Greet Dr. Kareem properly using British academic etiquette (title + surname), and ask what the abbreviation "GCSE" or "ISS" means, and whether you "take" or "make" an exam.',
      ku: 'بەپێی ئەتەکێتی ئەکادیمی بەریتانی سڵاو لە د. کەریم بکە و پرسیار لە واتای کورتکراوەیەک و بەکارهێنانی take an exam بکە.',
      ar: 'حيِّ الدكتور كريم وفق الإتيكيت الأكاديمي البريطاني واسأله عن معنى اختصار وعن استخدام take an exam.',
    },
    modelAnswer: 'Good afternoon, Dr Kareem. Pleased to meet you. Could I ask a quick question? What does ISS mean, and do we use the verb take or make with exams?',
    keywords: ['good afternoon', 'pleased to meet you', 'what does', 'mean', 'take', 'exams'],
    tips: {
      en: 'Use Everyday English patterns from Page 19: "What does X mean?" and "Do you take an exam or make an exam?"',
      ku: 'شێوازەکانی لاپەڕە ١٩ بەکاربهێنە: "What does ... mean?"',
      ar: 'استخدم عبارات الإنجليزية اليومية من الصفحة ١٩.',
    },
  },

  // 4. SHORT CONVERSATIONS & MINI-TALKS
  {
    id: 'sp-talk-1',
    category: 'conversation',
    title: {
      en: 'Mini-Talk 1: Education in Kurdistan & My Own Schooling (Lesson 1.7)',
      ku: 'گفتوگۆی کورت ١: سیستەمی خوێندن لە کوردستان و خوێندنی خۆم',
      ar: 'محادثة قصيرة ١: التعليم في كوردستان وتجربتي الدراسية',
    },
    prompt: {
      en: 'Give a 30-second structured talk: Part 1 — General facts about schools in Kurdistan (Present Simple). Part 2 — Your own past schooling (Past Simple).',
      ku: 'وتارێکی ٣٠ چرکەیی ڕێکخراو پێشکەش بکە: بەشی ١ ڕاستییە گشتییەکانی خوێندن لە کوردستان (ڕانەبردووی سادە). بەشی ٢ خوێندنی پێشووی خۆت (ڕابردووی سادە).',
      ar: 'قدّم حديثاً منظماً من ٣٠ ثانية: الجزء ١ حقائق عامة عن التعليم في كوردستان (مضارع بسيط)، الجزء ٢ تجربتك المدرسية السابقة (ماضٍ بسيط).',
    },
    modelAnswer: 'In Kurdistan, children usually start primary school at the age of six. Basic school lasts nine years, and secondary school lasts three years. Students take national exams in grade twelve. Personally, I started school at six. I liked English and Science, and I passed my final exams to enter Salahaddin University.',
    keywords: ['kurdistan', 'primary', 'secondary', 'exams', 'started', 'liked', 'university'],
    tips: {
      en: 'Switch clearly from Present Simple (General Facts) to Past Simple (Personal Experience)!',
      ku: 'بە ڕوونی لە ڕانەبردووی سادەوە بگوێزەوە بۆ ڕابردووی سادە لە بەشی دووەمدا!',
      ar: 'انتقل بوضوح من المضارع البسيط (الحقائق) إلى الماضي البسيط (التجربة الشخصية)!',
    },
  },
  {
    id: 'sp-talk-2',
    category: 'conversation',
    title: {
      en: 'Mini-Talk 2: What Makes a Good Teacher? (Lesson 1.10 Assignment)',
      ku: 'گفتوگۆی کورت ٢: مامۆستای باش کێیە؟ (ئەرکی وانەی ١.١٠)',
      ar: 'محادثة قصيرة ٢: ما صفات المعلم الجيد؟ (تكليف الدرس ١.١٠)',
    },
    prompt: {
      en: 'Give your idea of a good teacher in general (Present Simple), then describe the best teacher you ever had in the past (Past Simple).',
      ku: 'سەرەتا بۆچوونی گشتی خۆت لەسەر مامۆستای باش بڵێ (ڕانەبردوو)، پاشان باسی باشترین مامۆستات لە ڕابردوودا بکە (ڕابردوو).',
      ar: 'اذكر أولاً رأيك العام في المعلم الجيد (مضارع)، ثم صف أفضل معلم درّسك في الماضي (ماضٍ).',
    },
    modelAnswer: 'In my opinion, a good teacher keeps order fairly, treats students with respect, and never makes fun of anyone. Good teachers explain lessons clearly and encourage participation. My best teacher was Mr Barzan in secondary school. He treated us as adults, helped us understand grammar simply, and inspired me to love English.',
    keywords: ['good teacher', 'keeps order', 'respect', 'best teacher', 'treated', 'helped'],
    tips: {
      en: 'Great practice for Faculty of Education Assignment 1 on Page 22!',
      ku: 'باشترین ڕاهێنانە بۆ ئەرکی لاپەڕە ٢٢ی کتێبەکە!',
      ar: 'أفضل تدريب لتكليف الصفحة ٢٢ من الكتاب!',
    },
  },
];
