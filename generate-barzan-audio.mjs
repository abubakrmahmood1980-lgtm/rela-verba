// Pre-generates REAL offline Barzan Studio Voice (.wav) files using Gemini 3.8 Flash-Lite TTS
// Saves manifest.json continuously so the app plays 100% offline in Barzan's voice!

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { SMARTBOARD_LESSONS } from './js/data/smartboard.js';
import { SPEAKING_PRACTICE } from './js/data/speaking.js';
import { GRAMMAR_MODULES } from './js/data/grammar.js';
import { LESSONS } from './js/data/lessons.js';
import { VOCABULARY } from './js/data/vocabulary.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const base = (process.env.GOOGLE_GEMINI_BASE_URL || 'https://generativelanguage.googleapis.com').replace(/\/$/, '');
const key = process.env.GEMINI_API_KEY;
if (!key) {
  console.error('GEMINI_API_KEY is required.');
  process.exit(1);
}

const cfg = JSON.parse(fs.readFileSync(path.join(__dirname, 'barzan-voice.json'), 'utf8'));
const cacheDir = path.join(__dirname, 'media-barzan', 'cache');
const manifestPath = path.join(__dirname, 'media-barzan', 'manifest.json');
fs.mkdirSync(cacheDir, { recursive: true });

let manifest = {};
if (fs.existsSync(manifestPath)) {
  try { manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8')); } catch {}
}

const items = [];
function addItem(text, style = null) {
  const clean = String(text || '').trim().slice(0, 2200);
  if (!clean) return;
  if (!items.some(it => it.text === clean)) {
    items.push({ text: clean, style: style || cfg.style });
  }
}

// Priority 1: Welcome Preview & ALL 15 Smartboard Lecture Slides
addItem('Dear students of Salahaddin University, welcome to RELA Verba. Today we are going to master Theme One, Education, together.');
Object.values(SMARTBOARD_LESSONS).forEach(sb => {
  sb.slides.forEach(s => addItem(s.narrationEn));
});

// Priority 2: All 8 Speaking Studio Model Answers
SPEAKING_PRACTICE.forEach(sp => addItem(sp.modelAnswer));

// Priority 3: All 6 Grammar Rule Explanations
GRAMMAR_MODULES.forEach(g => addItem(g.title.en + '. ' + g.simpleRule.en));

// Priority 4: All 6 Everyday English Dialogues & Both Full Reading Articles
LESSONS.forEach(l => {
  if (l.dialogues) l.dialogues.forEach(d => addItem(d.lines.join(' ')));
  if (l.readingPassage) {
    addItem(l.readingPassage.heading + '. ' + l.readingPassage.sections.map(s => s.title + ' ' + s.body).join(' '));
  }
});

// Optional: Lesson Explanations + Vocabulary
if (process.argv.includes('--lessons')) {
  LESSONS.forEach(l => addItem(l.explanation.en));
}
if (process.argv.includes('--vocab')) {
  const wordStyle = 'clear, crisp pronunciation of an English vocabulary word by a calm Kurdish university lecturer';
  VOCABULARY.forEach(v => addItem(v.word, wordStyle));
}

console.log(`Generating ${items.length} offline Barzan Voice WAV clips (${cfg.model} / ${cfg.voiceId})...`);
let done = 0, skipped = 0, failed = 0;

async function synthOne(item) {
  const hash = crypto.createHash('sha256').update(`${cfg.voiceId}|${item.text}`).digest('hex').slice(0, 24);
  const outPath = path.join(cacheDir, `${hash}.wav`);
  const url = `/media-barzan/cache/${hash}.wav`;

  if (fs.existsSync(outPath) && fs.statSync(outPath).size > 1000) {
    manifest[item.text] = url;
    skipped++;
    return;
  }

  for (let attempt = 1; attempt <= 3; attempt++) {
    const res = await fetch(`${base}/v1beta/interactions`, {
      method: 'POST',
      headers: { 'x-goog-api-key': key, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: cfg.model || 'gemini-3.8-flash-lite-tts',
        input: [{
          type: 'user_input',
          content: [{
            type: 'text',
            text: item.text,
            annotations: [{ type: 'speech_metadata', style: item.style }],
          }],
        }],
        response_format: { type: 'audio' },
        generation_config: { speech_config: [{ voice: cfg.voiceId }] },
      }),
    });

    if (res.status === 429) {
      const txt = await res.text();
      const match = txt.match(/retry in (\d+)/i);
      const waitMs = match ? (parseInt(match[1], 10) + 2) * 1000 : 12000;
      console.log(`Rate-limited, waiting ${Math.round(waitMs / 1000)}s...`);
      await new Promise(r => setTimeout(r, waitMs));
      continue;
    }

    if (!res.ok) {
      if (attempt === 3) {
        failed++;
        console.log('FAIL', res.status, item.text.slice(0, 45));
      }
      await new Promise(r => setTimeout(r, 1500));
      continue;
    }

    const json = await res.json();
    let b64 = json?.output_audio?.data || null;
    if (!b64 && Array.isArray(json?.steps)) {
      for (let i = json.steps.length - 1; i >= 0; i--) {
        const st = json.steps[i];
        if (st.type === 'model_output' && Array.isArray(st.content)) {
          const a = st.content.find(c => c.type === 'audio' && c.data);
          if (a) { b64 = a.data; break; }
        }
      }
    }
    if (!b64 && Array.isArray(json?.outputs)) {
      const a = json.outputs.find(o => o.type === 'audio' && o.data);
      if (a) b64 = a.data;
    }

    if (b64) {
      fs.writeFileSync(outPath, Buffer.from(b64, 'base64'));
      manifest[item.text] = url;
      fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
      done++;
      return;
    }
  }
  failed++;
}

for (let i = 0; i < items.length; i++) {
  try { await synthOne(items[i]); } catch (e) { failed++; console.log('ERR:', e.message); }
  if ((i + 1) % 5 === 0 || i === items.length - 1) {
    console.log(`Progress: ${i + 1}/${items.length} (Generated: ${done}, Cached: ${skipped}, Failed: ${failed})`);
  }
}

fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
console.log(`COMPLETE! Offline Barzan studio audio clips in manifest: ${Object.keys(manifest).length}`);
