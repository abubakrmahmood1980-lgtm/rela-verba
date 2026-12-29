// RELA — Standalone Simple Grammar Hub (Teacher's Book Syntactic Grammar + All 6 Theme 1 Pillars)
// Simple trilingual rules, comparison tables, common mistakes, and 3-level graded exercises

export const GRAMMAR_MODULES = [
  {
    id: 'g-syntax-core',
    lessonRef: 'TB pp. 11–13',
    title: {
      en: '0. Syntactic Grammar Foundation: Sentence Roles & Patterns (Teacher’s Book)',
      ku: '٠. بنەمای ڕستەسازی ئەکادیمی: ئەرکی وشەکان و شێوازەکانی ڕستە (کتێبی مامۆستا)',
      ar: '٠. أساس النحو الأكاديمي: أدوار الجملة وأنماطها الستة (كتاب المدرس)',
    },
    simpleRule: {
      en: 'Official Salahaddin University Teacher’s Book Insight: 80–90% of academic English uses the Present Simple! Every English sentence is built from 5 syntactic roles: Subject (S), Verb (V), Object (O — receives the action), Complement (C — comes after "be" and refers to the SAME person/thing as the Subject), and Adverbial (A — time/place/manner). Master the 6 core patterns: SV, SVC, SVA, SVO, SVOO, and SVOC.',
      ku: 'نهێنی کتێبی مامۆستای زانکۆی سەلاحەدین: ٨٠ تا ٩٠٪ی ئینگلیزی ئەکادیمی لە کاتی Present Simple دایە! هەر ڕستەیەکی ئینگلیزی لە ٥ پێکهاتە دروست دەبێت: بکەر (S)، کردار (V)، بەرکار (O)، تەواوکەر (C — دوای کرداری be دێت و هەمان شتی بکەرە!)، و ئاوەڵکار (A — کات/شوێن). جیاوازی Object و Complement زۆر گرنگە!',
      ar: 'معلومة أساسية من كتاب المدرس بجامعة صلاح الدين: ٨٠–٩٠٪ من الإنجليزية الأكاديمية تستخدم المضارع البسيط! وتتكون الجملة من ٥ أدوار: الفاعل (S)، الفعل (V)، المفعول به (O)، المكمّل (C — يأتي بعد be ويشير لنفس الفاعل)، والظرف (A). أتقن الأنماط الستة الأساسية: SV, SVC, SVA, SVO, SVOO, SVOC.',
    },
    headers: ['Pattern', 'Formula', 'University Example', 'Why Object (O) ≠ Complement (C)'],
    rows: [
      ['SV', 'Subject + Verb', 'The semester begins.', 'Intransitive verb — needs no object.'],
      ['SVC', 'Subject + be + Complement', 'Mr Beech is the Dean.', '"the Dean" = Mr Beech (SAME person → Complement!).'],
      ['SVA', 'Subject + Verb + Adverbial', 'Students study in the library.', '"in the library" tells WHERE (Adverbial of place).'],
      ['SVO', 'Subject + Verb + Object', 'Students take national exams.', '"national exams" ≠ Students (receives action → Object!).'],
      ['SVOO', 'Subject + Verb + O1 + O2', 'Teachers give students feedback.', 'Two objects: indirect (students) + direct (feedback).'],
      ['SVOC', 'Subject + Verb + Obj + Comp', 'They call first-year students freshers.', '"freshers" describes the object "first-year students".'],
    ],
    commonMistake: {
      en: 'Teacher’s Book Key Rule: In "She is a lecturer", "a lecturer" is a COMPLEMENT (C), NOT an object, because "she" and "a lecturer" are the same person! In "She teaches lecturers", "lecturers" is an OBJECT (O).',
      ku: 'یاسای کتێبی مامۆستا: لە ڕستەی "She is a lecturer"، وشەی "a lecturer" تەواوکەرە (Complement) نەک بەرکار (Object)، چونکە هەردووکیان هەمان کەسن! بەڵام لە "She teaches students"، وشەی students بەرکارە (Object).',
      ar: 'قاعدة كتاب المدرس: في "She is a lecturer"، كلمة "a lecturer" مكمّل (Complement) وليست مفعولاً به لأنها تشير للفاعل نفسه؛ أما في "She teaches students" فـ students مفعول به (Object).',
    },
    exercises: [
      { level: 1, q: 'Roughly what percentage of academic English text uses the Present Simple tense (Teacher’s Book)?', options: ['10–20%', '40–50%', '80–90%', '100%'], answer: 2 },
      { level: 1, q: 'In "The library is near the main entrance", what syntactic role is "near the main entrance"?', options: ['Object (O)', 'Adverbial (A — place)', 'Verb (V)', 'Subject (S)'], answer: 1 },
      { level: 2, q: 'In "Pat Pinner is Head of Year 1", what role is "Head of Year 1"?', options: ['Complement (C) — same person as Subject', 'Object (O)', 'Adverbial (A)', 'Main Verb (V)'], answer: 0 },
      { level: 2, q: 'Which sentence follows the SVO (Subject + Verb + Object) pattern?', options: ['A dean is responsible.', 'The academic year starts in October.', 'Students write essays.', 'She is a fresher.'], answer: 2 },
      { level: 3, q: 'Identify the sentence pattern of: "Lecturers give freshers clear advice."', options: ['SVC', 'SVA', 'SVOO', 'SV'], answer: 2 },
    ],
  },
  {
    id: 'g-defining',
    lessonRef: '1.4',
    title: {
      en: '1. Grammar of Definitions (Nouns & Actions)',
      ku: '١. ڕێزمانی پێناسەکردن (ناو و کردارەکان)',
      ar: '١. قواعد التعريف (الأسماء والأفعال)',
    },
    simpleRule: {
      en: 'To define a NOUN, use: [Subject] + is + [general word: a person / a place / a machine / a list] + [extra details]. To define an ACTION, use: [Action] + is / means + [verb-ing] + [details].',
      ku: 'بۆ پێناسەکردنی ناوێک: [ناو] + is + [وشەی گشتی: a person / a place / a machine / a list] + [زانیاری زیاتر]. بۆ پێناسەکردنی کردارێک: [کردار] + is / means + [کردار + ing] + [زانیاری زیاتر].',
      ar: 'لتعريف اسم: [الاسم] + is + [كلمة عامة: a person / a place / a machine / a list] + [تفاصيل]. ولتعريف فعل: [الفعل] + is / means + [فعل + ing] + [تفاصيل].',
    },
    headers: ['Type', 'Subject', 'Verb', 'Core Pattern', 'Extra Information'],
    rows: [
      ['Noun (Place)', 'A food court', 'is', 'a place', 'with many different restaurants.'],
      ['Noun (Person)', 'A dean', 'is', 'a person', 'in charge of a faculty.'],
      ['Noun (Machine)', 'A projector', 'is', 'a machine', 'for showing PowerPoint slides.'],
      ['Action (Gerund)', 'Research', 'means', 'finding', 'information in books or online.'],
      ['Action (Gerund)', 'Socializing', 'is', 'meeting', 'people in your free time.'],
    ],
    commonMistake: {
      en: 'Wrong: "A dean is in charge a faculty." → Correct: "A dean is a person in charge of a faculty."',
      ku: 'هەڵە: "Research means find information." ← دروست: "Research means finding information." (دوای means کردار بە -ing دێت).',
      ar: 'خطأ: "Research means find information." ← صحيح: "Research means finding information." (بعد means يأتي الفعل بصيغة -ing).',
    },
    exercises: [
      { level: 1, q: 'A librarian is a _____ in charge of a library.', options: ['place', 'person', 'machine', 'list'], answer: 1 },
      { level: 1, q: 'A schedule is a _____ of days and times.', options: ['list', 'person', 'text', 'machine'], answer: 0 },
      { level: 2, q: 'Revising means _____ over something you studied before.', options: ['go', 'goes', 'going', 'went'], answer: 2 },
      { level: 2, q: 'Graduating is _____ your degree and leaving university.', options: ['get', 'getting', 'got', 'to getting'], answer: 1 },
      { level: 3, q: 'Choose the 100% grammatically accurate definition:', options: ['Access means get in.', 'A vending machine is machine with food.', 'An article is a text in a journal or on the Internet.', 'Parting is say goodbye.'], answer: 2 },
    ],
  },
  {
    id: 'g-present-simple',
    lessonRef: '1.9',
    title: {
      en: '2. Present Simple: General Facts (be & other verbs)',
      ku: '٢. ڕانەبردووی سادە: ڕاستییە گشتییەکان (be و کردارەکانی تر)',
      ar: '٢. المضارع البسيط: الحقائق العامة (be والأفعال الأخرى)',
    },
    simpleRule: {
      en: 'Use Present Simple for general facts that are true now (e.g., education systems). Separate the verb BE (am/is/are) from OTHER VERBS (use do/does for negatives and questions, and add -s/-es for he/she/it).',
      ku: 'ڕانەبردووی سادە بۆ ڕاستی گشتی بەکاردێت (وەک سیستەمی خوێندن). کرداری be (am/is/are) جیاوازە لە کردارەکانی تر؛ بۆ کردارەکانی تر لەگەڵ he/she/it پیتی -s زیاد دەکەین و بۆ نەرێ don’t / doesn’t بەکاردەهێنین.',
      ar: 'نستخدم المضارع البسيط للحقائق العامة. نفرّق بين فعل الكينونة be (am/is/are) وباقي الأفعال التي نضيف لها -s مع المفرد الغائب وننفيها بـ don’t / doesn’t.',
    },
    headers: ['Verb Group', 'Affirmative (+)', 'Negative (-)', 'Question (?)'],
    rows: [
      ['Verb BE (singular)', 'School is compulsory up to 16.', 'School isn’t compulsory after 16.', 'Is education compulsory?'],
      ['Verb BE (plural)', 'A levels are exams at 18.', 'Classes aren’t small.', 'Are A levels difficult?'],
      ['Other Verbs (I/you/we/they)', 'Children start school at five.', 'Children don’t take exams at nursery.', 'Do pupils leave at 16?'],
      ['Other Verbs (he/she/it)', 'Secondary school lasts five years.', 'Primary doesn’t mean second.', 'Does primary mean first?'],
    ],
    commonMistake: {
      en: 'Wrong: "Primary doesn’t means second." → Correct: "Primary doesn’t mean second." (Base verb after doesn’t!)',
      ku: 'هەڵە: "Children aren’t take exams." ← دروست: "Children don’t take exams." (لەگەڵ کرداری سەرەکی aren’t بەکارناهێنین!).',
      ar: 'خطأ: "Children aren’t take exams." ← صحيح: "Children don’t take exams." (لا نستخدم aren’t مع الفعل الرئيسي المجرد!).',
    },
    exercises: [
      { level: 1, q: 'Primary school _____ six years in Britain.', options: ['last', 'lasts', 'lasting', 'is last'], answer: 1 },
      { level: 1, q: 'Education _____ compulsory up to the age of 16.', options: ['are', 'is', 'do', 'does'], answer: 1 },
      { level: 2, q: 'Children _____ exams at nursery school.', options: ['aren’t take', 'doesn’t take', 'don’t take', 'no take'], answer: 2 },
      { level: 2, q: '_____ "secondary" mean second?', options: ['Is', 'Do', 'Are', 'Does'], answer: 3 },
      { level: 3, q: 'Choose the correct sentence about Kurdistan:', options: ['Many students goes to Salahaddin University.', 'Students doesn’t take exams in kindergarten.', 'Many teenagers go on to university after grade 12.', 'University are very exciting.'], answer: 2 },
    ],
  },
  {
    id: 'g-past-simple',
    lessonRef: '1.9',
    title: {
      en: '3. Past Simple: Personal History & Finished Events',
      ku: '٣. ڕابردووی سادە: مێژووی کەسی و ڕووداوە تەواوبووەکان',
      ar: '٣. الماضي البسيط: التجارب الشخصية والأحداث المنتهية',
    },
    simpleRule: {
      en: 'Use Past Simple to talk about your own finished education in the past. Verb BE becomes was / were (negatives: wasn’t / weren’t). Other verbs use V2 (regular -ed or irregular like went/took), and negatives use didn’t + BASE verb.',
      ku: 'ڕابردووی سادە بۆ باسکردنی خوێندنی پێشووت بەکاردێت. کرداری be دەبێتە was / were. کردارەکانی تر -ed وەردەگرن یان ناڕێکن (went, took, had)، و لە نەرێدا didn’t + کرداری سادە (بێ -ed) بەکاردێت.',
      ar: 'نستخدم الماضي البسيط للحديث عن تعليمك السابق. فعل be يصبح was/were، وباقي الأفعال تأخذ التصريف الثاني، وعند النفي نستخدم didn’t + الفعل المجرد.',
    },
    headers: ['Verb Group', 'Affirmative (+)', 'Negative (-)', 'Example Irregulars'],
    rows: [
      ['Verb BE (I/he/she/it)', 'I was good at primary school.', 'I wasn’t very good at Drama.', 'be → was / were'],
      ['Verb BE (you/we/they)', 'The exams were difficult.', 'The classes weren’t large.', 'go → went'],
      ['Other Verbs (regular)', 'I started school at five.', 'I didn’t finish in 2020.', 'take → took'],
      ['Other Verbs (irregular)', 'I took ten GCSEs.', 'I didn’t leave school at 16.', 'have → had • get → got'],
    ],
    commonMistake: {
      en: 'Wrong: "I didn’t went to nursery school." → Correct: "I didn’t go to nursery school."',
      ku: 'هەڵە: "I didn’t took the exam." ← دروست: "I didn’t take the exam." (دوای didn’t کردار دەگەڕێتەوە دۆخی سادە!).',
      ar: 'خطأ: "I didn’t went to nursery." ← صحيح: "I didn’t go to nursery." (بعد didn’t يعود الفعل للمصدر المجرد!).',
    },
    exercises: [
      { level: 1, q: 'I _____ primary school when I was six years old.', options: ['start', 'started', 'starting', 'was start'], answer: 1 },
      { level: 1, q: 'My favourite teacher _____ very kind and helpful.', options: ['were', 'are', 'was', 'did'], answer: 2 },
      { level: 2, q: 'I _____ to nursery school when I was three.', options: ['didn’t went', 'wasn’t go', 'didn’t go', 'don’t went'], answer: 2 },
      { level: 2, q: 'She _____ high marks in her final secondary exams.', options: ['obtain', 'obtained', 'obtaining', 'was obtain'], answer: 1 },
      { level: 3, q: 'Which sentence correctly uses Past Simple for personal experience?', options: ['I didn’t left school at 16.', 'The exams was very hard.', 'I was a prefect and I took nine exams.', 'We did went on a field trip.'], answer: 2 },
    ],
  },
  {
    id: 'g-present-vs-past',
    lessonRef: '1.8 / 1.9',
    title: {
      en: '4. Comparison: Present Simple vs Past Simple',
      ku: '٤. بەراوردکردن: ڕانەبردووی سادە بەرامبەر ڕابردووی سادە',
      ar: '٤. المقارنة: المضارع البسيط مقابل الماضي البسيط',
    },
    simpleRule: {
      en: 'Choose the tense by asking: Is this a GENERAL FACT true today (Present Simple), or a FINISHED PERSONAL/HISTORICAL EVENT (Past Simple)?',
      ku: 'کاتەکە بەپێی مەبەست هەڵبژێرە: ئەگەر ڕاستییەکی گشتی ئێستایە ← ڕانەبردووی سادە. ئەگەر ڕووداوێکی تەواوبووی ڕابردووە ← ڕابردووی سادە.',
      ar: 'اختر الزمن بسؤال نفسك: هل هي حقيقة عامة صحيحة الآن (مضارع بسيط)، أم حدث منتهٍ في الماضي (ماضٍ بسيط)؟',
    },
    headers: ['Feature', 'Present Simple (General Facts)', 'Past Simple (Past Events)'],
    rows: [
      ['Purpose in Talk', 'Describing an education system in general', 'Describing your own school history'],
      ['Time Words', 'Now, Nowadays, Currently, At the moment', 'In the past, At one time, Last year, Then, Yesterday'],
      ['Positive Example', 'Most schools in Britain have Drama classes.', 'I took Drama for GCSE and put on a play.'],
      ['Negative Example', 'Pupils don’t pay fees at state schools.', 'I didn’t take the 11+ exam.'],
    ],
    commonMistake: {
      en: 'Wrong: "In the past, your parents manage your life." → Correct: "In the past, your parents managed your life."',
      ku: 'هەڵە: "Nowadays, computers detected plagiarism." ← دروست: "Nowadays, computers detect plagiarism." (سەیری دەستەواژەی کات بکە!).',
      ar: 'خطأ: "In the past, parents manage your life." ← صحيح: "In the past, parents managed your life."',
    },
    exercises: [
      { level: 1, q: 'Nowadays, most students _____ the Internet for research.', options: ['used', 'use', 'using', 'were use'], answer: 1 },
      { level: 1, q: 'In the 20th century, lecturers _____ plagiarism manually.', options: ['check', 'checks', 'checked', 'are checking'], answer: 2 },
      { level: 2, q: 'In my childhood, I _____ in Erbil, and now I _____ at Salahaddin University.', options: ['live / studied', 'lived / study', 'lived / studied', 'live / study'], answer: 1 },
      { level: 2, q: 'Which time phrase signals the PRESENT?', options: ['At one time,', 'At that time,', 'Currently,', 'Then,'], answer: 2 },
      { level: 3, q: 'Select the sentence that mixes General Fact (Present) and Past Experience correctly:', options: ['Britain had four schools and I go to primary.', 'Britain has four kinds of school, and I attended three of them.', 'Britain have four schools, and I attend them.', 'Britain is having four schools, and I was go there.'], answer: 1 },
    ],
  },
  {
    id: 'g-imperatives',
    lessonRef: '1.14',
    title: {
      en: '5. Imperatives for Advice & Instructions + Time Phrases',
      ku: '٥. ڕستەی فەرمانی (Imperatives) بۆ ئامۆژگاری و ڕێنمایی',
      ar: '٥. صيغة الأمر للنصائح والتعليمات + عبارات الزمن',
    },
    simpleRule: {
      en: 'Imperatives have NO subject. Start directly with the base verb for positive advice/instructions (Buy a calendar). Start with Don’t or Never for negative advice (Don’t worry! Never plagiarize!). Add Always/Never to make advice stronger.',
      ku: 'ڕستەی فەرمانی بکەری نییە. بۆ ئامۆژگاری ئەرێنی ڕاستەوخۆ بە کرداری سادە دەستپێبکە (Buy a calendar). بۆ نەرێ بە Don’t یان Never دەستپێبکە (Never give your password). Always و Never واتاکەی بەهێزتر دەکەن.',
      ar: 'صيغة الأمر بدون فاعل. للأمر الإيجابي نبدأ بالفعل المجرد (Buy a calendar)، وللنهي نبدأ بـ Don’t أو Never (Never plagiarize). وتُقوّي Always و Never النصيحة.',
    },
    headers: ['Form', 'Structure', 'Advice Example', 'Instruction Example'],
    rows: [
      ['Positive', 'Base Verb + ...', 'Eat sensibly. / Revise for tests.', 'Switch on the projector.'],
      ['Strong Positive', 'Always + Base Verb', 'Always do your best.', 'Always record the full URL.'],
      ['Negative', 'Don’t + Base Verb', 'Don’t worry! / Don’t be worried.', 'Don’t write in this space.'],
      ['Strong Negative', 'Never + Base Verb', 'Never use their possessions.', 'Never cut and paste from websites.'],
    ],
    commonMistake: {
      en: 'Wrong: "Don’t worried!" or "No click that link." → Correct: "Don’t be worried!" / "Don’t click that link."',
      ku: 'هەڵە: "Don’t worried!" ← دروست: "Don’t worry!" یان "Don’t be worried!" (دوای Don’t دەبێت کرداری سادە بێت).',
      ar: 'خطأ: "Don’t worried!" ← صحيح: "Don’t worry!" أو "Don’t be worried!" (بعد Don’t يجب استخدام فعل مجرد).',
    },
    exercises: [
      { level: 1, q: '_____ a calendar to remember your assignment deadlines.', options: ['Buying', 'To buy', 'Buy', 'You buying'], answer: 2 },
      { level: 1, q: '_____ open suspicious email attachments.', options: ['No', 'Not', 'Don’t', 'Doesn’t'], answer: 2 },
      { level: 2, q: '_____ give your university password to anyone!', options: ['Never', 'Ever', 'Doesn’t', 'Not'], answer: 0 },
      { level: 2, q: 'Choose the correct negative imperative with an adjective:', options: ['Don’t worried.', 'Don’t be worried.', 'Not be worried.', 'Never worried.'], answer: 1 },
      { level: 3, q: 'Which sentence is an INSTRUCTION from a campus leaflet?', options: ['You went to the library yesterday.', 'Switch on the device and go to PowerPoint.', 'The projector is expensive.', 'She always switches on the laptop.'], answer: 1 },
    ],
  },
  {
    id: 'g-present-cont',
    lessonRef: '1.19',
    title: {
      en: '6. Writing About Self: Present Simple vs Present Continuous & Verb Patterns',
      ku: '٦. نووسین لەسەر خۆت: ڕانەبردووی سادە، بەردەوام و شێوازی کردارەکان',
      ar: '٦. الكتابة عن النفس: المضارع البسيط والمستمر وأنماط الأفعال',
    },
    simpleRule: {
      en: 'Use Present Simple for general facts (I live in Erbil) and likes/wants/hopes. Pattern rule: like / love / enjoy + Verb-ing; want / hope + TO + base verb. Use Present Continuous (am/is/are + Verb-ing) for temporary actions happening during this period of your life (I am studying Engineering).',
      ku: 'بۆ ڕاستی گشتی ڕانەبردووی سادە بەکاربهێنە. یاسای زێڕین: دوای like / love / enjoy کردار بە -ing دێت؛ دوای want / hope وشەی to + کرداری سادە دێت. بۆ کاری ئەم قۆناغەی ئێستات ڕانەبردووی بەردەوام (I am studying...) بەکاربهێنە.',
      ar: 'المضارع البسيط للحقائق العامة، والمضارع المستمر (am/is/are + V-ing) للأعمال الجارية في هذه المرحلة. وتذكر القاعدة الذهبية: like/love/enjoy + V-ing، بينما want/hope + to + المصدر.',
    },
    headers: ['Function', 'Grammar Pattern', 'Correct Example'],
    rows: [
      ['General Facts', 'Present Simple (am / live / have)', 'I am 18. I live in Erbil. I have a certificate.'],
      ['Likes & Enjoyment', 'like / love / enjoy + V-ing (or noun)', 'I enjoy studying science. I like working with children.'],
      ['Wants & Hopes', 'want / hope + to + base verb', 'I want to study Medicine. I hope to become a doctor.'],
      ['Actions Around Now', 'Present Continuous (am + V-ing)', 'I am studying at Salahaddin University. I am working part-time.'],
    ],
    commonMistake: {
      en: 'Wrong: "I am like studying science" / "I hope becoming a doctor" → Correct: "I like studying science" / "I hope to become a doctor."',
      ku: 'هەڵە: "I enjoy to learn maths" و "I want doing a course" ← دروست: "I enjoy learning maths" و "I want to do a course".',
      ar: 'خطأ: "I enjoy to learn maths" و "I want doing a course" ← صحيح: "I enjoy learning maths" و "I want to do a course".',
    },
    exercises: [
      { level: 1, q: 'At the moment, I _____ English at Salahaddin University.', options: ['study', 'am studying', 'studied', 'studying'], answer: 1 },
      { level: 1, q: 'I enjoy _____ mathematics and solving problems.', options: ['to learn', 'learn', 'learning', 'learned'], answer: 2 },
      { level: 2, q: 'I hope _____ a civil engineer after graduation.', options: ['becoming', 'become', 'to become', 'to becoming'], answer: 2 },
      { level: 2, q: 'Fix the mistake: "I am like studying science."', options: ['I like study science.', 'I like studying science.', 'I am liking study science.', 'I likes studying science.'], answer: 1 },
      { level: 3, q: 'Which Personal Statement paragraph uses tenses & verb patterns with ZERO errors?', options: ['I am live in Erbil and I want becoming a teacher.', 'I live in Erbil. At the moment, I am studying Education, and I hope to become a lecturer.', 'I living in Erbil. I enjoy to teach young children.', 'I am like reading and I am live on campus.'], answer: 1 },
    ],
  },
];
