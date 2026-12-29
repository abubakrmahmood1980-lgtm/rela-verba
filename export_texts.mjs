// Exports 100% of EVERY clickable spoken text in RELA for local OmniVoice Barzan cloning (ZERO fallback!)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SMARTBOARD_LESSONS } from './js/data/smartboard.js';
import { SPEAKING_PRACTICE } from './js/data/speaking.js';
import { GRAMMAR_MODULES } from './js/data/grammar.js';
import { LESSONS } from './js/data/lessons.js';
import { VOCABULARY } from './js/data/vocabulary.js';
import { AUDIO_TRACKS } from './js/data/audioTracks.js';
import { ASSESSMENTS } from './js/data/assessments.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const texts = [];
function add(t) {
  const clean = String(t || '').trim();
  if (clean && !texts.includes(clean)) texts.push(clean);
}

// 1. Welcome preview + All 15 Smartboard Slides
add('Dear students of Salahaddin University, welcome to RELA. Today we are going to master Theme One, Education, together.');
Object.values(SMARTBOARD_LESSONS).forEach(sb => sb.slides.forEach(s => add(s.narrationEn)));

// 2. All Speaking Studio & Assessment Model Answers
SPEAKING_PRACTICE.forEach(sp => add(sp.modelAnswer));
ASSESSMENTS.forEach(a => add(a.speaking.modelAnswer));

// 3. All Grammar Pillar Explanations (Syntactic Grammar + 6 Pillars)
GRAMMAR_MODULES.forEach(g => add(g.title.en + '. ' + g.simpleRule.en));

// 4. All 23 Lesson Explanations, 6 Everyday English Dialogues, 20 Minimal Pairs & All 3 Reading Articles
LESSONS.forEach(l => {
  if (l.explanation && l.explanation.en) add(l.explanation.en);
  if (l.dialogues) l.dialogues.forEach(d => add(d.lines.join(' ')));
  if (l.minimalPairs) l.minimalPairs.forEach(([a, b]) => { add(a); add(b); });
  if (l.readingPassage) add(l.readingPassage.heading + '. ' + l.readingPassage.sections.map(s => s.title + ' ' + s.body).join(' '));
});

// 5. All 9 Campus Map Building Descriptions (Lesson 1.2)
[
  'Library: Near the main entrance. Borrow academic books and do quiet secondary research.',
  'Resource Centre: Next to the Library, managed by Ben Hill. Use computers for Internet research.',
  'Administration Block: Opposite the Library. Go here to pay university fees (Mrs Pearce, Bursar).',
  'Welfare Office: Behind the Admin Block. Visit if you have personal, housing, or study problems.',
  'Medical Centre: Behind the Admin Block. See a doctor or nurse whenever you feel ill.',
  'JCR & SCR: Junior Common Room and Senior Common Room for staff and lecturers.',
  'Halls of Residence (A, B, C): North of campus. Student accommodation managed by Mr Bill Heel.',
  'Students’ Union (SU): Special hub for students with food court, clubs, laundrette, and crèche.',
  'ISS (International Student Support): Managed by Mr Tim Mills. Helps international students with visa issues and extra English support.',
].forEach(add);

// 6. All 23 Audio Lab Transcripts ("Barzan Read" button on every track + 4 Teacher's Book restored tracks)
AUDIO_TRACKS.forEach(tr => add(tr.transcript.join(' ')));

// 7. All 147 Theme 1 Vocabulary Words + All 147 Flashcard Example Sentences
VOCABULARY.forEach(v => {
  add(v.word);
  if (v.example) add(v.example);
});

const outPath = path.join(__dirname, 'media-barzan', 'texts_to_clone.json');
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(texts, null, 2), 'utf8');
console.log(`Exported ${texts.length} total texts (100% app coverage) to ${outPath}`);
