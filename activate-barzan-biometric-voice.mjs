// RELA — One-Command Biometric Barzan Voice Replication Activator
// Uses: Barzan Sound/Barzan 3.mp4 (source_audio) + Barzan Sound/Barzan Permission.mp4 (consent_audio)
// Requirement: GEMINI_API_KEY belonging to a Google AI Studio Paid Tier 1+ project.
// Usage: set GEMINI_API_KEY=YOUR_PAID_TIER_KEY && node rela-verba/activate-barzan-biometric-voice.mjs

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const base = (process.env.GOOGLE_GEMINI_BASE_URL || 'https://generativelanguage.googleapis.com').replace(/\/$/, '');
const key = process.env.GEMINI_API_KEY;

if (!key) {
  console.error('Error: Please set GEMINI_API_KEY (Paid Tier 1+) before running this script.');
  process.exit(1);
}

const sourcePath = path.join(root, 'Barzan Sound', 'Barzan 3.mp4');
const consentPath = path.join(root, 'Barzan Sound', 'Barzan Permission.mp4');

if (!fs.existsSync(sourcePath) || !fs.existsSync(consentPath)) {
  console.error('Error: Missing Barzan 3.mp4 or Barzan Permission.mp4 in Barzan Sound folder.');
  process.exit(1);
}

console.log('Submitting Barzan 3.mp4 + Barzan Permission.mp4 to Google Gemini Voice Replication API...');
const res = await fetch(`${base}/v1beta/voices`, {
  method: 'POST',
  headers: { 'x-goog-api-key': key, 'Content-Type': 'application/json' },
  body: JSON.stringify({
    store: true,
    voice: {
      model: 'gemini-3.8-flash-tts',
      type: 'replicated',
      display_name: 'Barzan Real Biometric Voice (RELA)',
      replicated: {
        source_audio: { mime_type: 'audio/mp4', data: fs.readFileSync(sourcePath).toString('base64') },
        consent_audio: { mime_type: 'audio/mp4', data: fs.readFileSync(consentPath).toString('base64') },
      },
    },
  }),
});

const json = await res.json();
if (!res.ok || !json.id) {
  console.error(`Voice Replication failed (${res.status}):`, JSON.stringify(json, null, 2));
  process.exit(1);
}

console.log('SUCCESS! Created Biometric Replicated Voice ID:', json.id);
const voiceCfg = {
  voiceId: json.id,
  displayName: 'Barzan Real Biometric Voice (RELA)',
  type: 'replicated',
  model: 'gemini-3.8-flash-tts',
  style: 'calm, warm, clear university English lecturer speaking to first-year students',
};
fs.writeFileSync(path.join(__dirname, 'barzan-voice.json'), JSON.stringify(voiceCfg, null, 2));

console.log('Clearing old cached audio and regenerating ALL offline clips with Barzan biometric voice...');
const cacheDir = path.join(__dirname, 'media-barzan', 'cache');
if (fs.existsSync(cacheDir)) {
  for (const f of fs.readdirSync(cacheDir)) fs.unlinkSync(path.join(cacheDir, f));
}
fs.writeFileSync(path.join(__dirname, 'media-barzan', 'manifest.json'), '{}');
execFileSync('node', [path.join(__dirname, 'generate-barzan-audio.mjs'), '--lessons', '--vocab'], { stdio: 'inherit' });
console.log('ALL DONE! RELA is now powered 100% by Barzan’s biometric replicated voice!');
