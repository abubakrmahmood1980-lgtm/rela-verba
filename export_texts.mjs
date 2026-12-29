// Exports every RELA spoken text (Smartboards, Speaking models, Grammar, Dialogues, Reading, All 147 Vocab) to JSON for local GPU Barzan cloning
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

// 1. Preview + All 15 Smartboard Slides
add('Dear students of Salahaddin University, welcome to RELA. Today we are going to master Theme One, Education, together.');
Object.values(SMARTBOARD_LESSONS).forEach(sb => sb.slides.forEach(s => add(s.narrationEn)));

// 2. All 8 Speaking Model Answers
SPEAKING_PRACTICE.forEach(sp => add(sp.modelAnswer));

// 3. All 6 Grammar Rule Explanations
GRAMMAR_MODULES.forEach(g => add(g.title.en + '. ' + g.simpleRule.en));

// 4. All 6 Everyday English Dialogues + Campus Map Items + Both Reading Articles
LESSONS.forEach(l => {
  if (l.dialogues) l.dialogues.forEach(d => add(d.lines.join(' ')));
  if (l.readingPassage) add(l.readingPassage.heading + '. ' + l.readingPassage.sections.map(s => s.title + ' ' + s.body).join(' '));
});

// 5. Teacher's Book Restored Audio Tracks (1.9, 1.21, 1.24, 1.25) + Assessment Speaking Models in Barzan's Voice
AUDIO_TRACKS.filter(tr => tr.barzanCloned).forEach(tr => add(tr.transcript.join(' ')));
ASSESSMENTS.forEach(a => add(a.speaking.modelAnswer));

// 6. All 147 Theme 1 Vocabulary Words
VOCABULARY.forEach(v => add(v.word));

const outPath = path.join(__dirname, 'media-barzan', 'texts_to_clone.json');
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(texts, null, 2), 'utf8');
console.log(`Exported ${texts.length} texts to ${outPath}`);
