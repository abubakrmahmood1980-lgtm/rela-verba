import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const WORKSPACE_ROOT = path.resolve(__dirname, '..');
const BARZAN_DIR = path.join(__dirname, 'media-barzan');
const CACHE_DIR = path.join(BARZAN_DIR, 'cache');
const VOICE_CONFIG_PATH = path.join(__dirname, 'barzan-voice.json');

fs.mkdirSync(CACHE_DIR, { recursive: true });

function loadVoiceConfig() {
  try {
    return JSON.parse(fs.readFileSync(VOICE_CONFIG_PATH, 'utf8'));
  } catch {
    return {
      voiceId: 'voice_5z0wkahvh193',
      displayName: 'Barzan Kurdish-English Lecturer (RELA Verba)',
      type: 'prompted',
      model: 'gemini-3.8-flash-tts',
      style: 'calm, warm, clear Kurdish university English teacher speaking clearly to first-year students',
    };
  }
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.ogg': 'audio/ogg',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.vtt': 'text/vtt; charset=utf-8',
  '.ico': 'image/x-icon',
};

function safeResolve(baseDir, relPath) {
  const cleanRel = decodeURIComponent(relPath).replace(/^\/+/, '');
  const fullPath = path.resolve(baseDir, cleanRel);
  if (!fullPath.startsWith(path.resolve(baseDir))) return null;
  return fullPath;
}

function resolveRequestFile(urlPath) {
  if (urlPath.startsWith('/media/')) {
    const localMedia = safeResolve(__dirname, urlPath);
    if (localMedia && fs.existsSync(localMedia)) return localMedia;
  }
  if (urlPath.startsWith('/media/audio/')) {
    return safeResolve(WORKSPACE_ROOT, urlPath.slice('/media/audio/'.length));
  }
  if (urlPath.startsWith('/media/images/')) {
    return safeResolve(path.join(WORKSPACE_ROOT, 'GE_Theme1_InDesign', 'Links'), urlPath.slice('/media/images/'.length));
  }
  if (urlPath.startsWith('/media/video/')) {
    return safeResolve(WORKSPACE_ROOT, urlPath.slice('/media/video/'.length));
  }
  if (urlPath.startsWith('/media-barzan/')) {
    return safeResolve(BARZAN_DIR, urlPath.slice('/media-barzan/'.length));
  }
  if (urlPath === '/' || urlPath === '') {
    return path.join(__dirname, 'index.html');
  }
  return safeResolve(__dirname, urlPath);
}

function serveFile(req, res, filePath) {
  if (!filePath) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    res.end('Forbidden');
    return;
  }
  fs.stat(filePath, (err, stat) => {
    if (err || !stat.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('Not Found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const range = req.headers.range;

    if (range) {
      const parts = range.replace(/bytes=/, '').split('-');
      const start = parseInt(parts[0], 10);
      const end = parts[1] ? parseInt(parts[1], 10) : stat.size - 1;
      if (isNaN(start) || isNaN(end) || start >= stat.size || end >= stat.size) {
        res.writeHead(416, { 'Content-Range': `bytes */${stat.size}` });
        res.end();
        return;
      }
      const chunkSize = end - start + 1;
      res.writeHead(206, {
        'Content-Range': `bytes ${start}-${end}/${stat.size}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': chunkSize,
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=3600',
      });
      fs.createReadStream(filePath, { start, end }).pipe(res);
    } else {
      res.writeHead(200, {
        'Content-Length': stat.size,
        'Content-Type': contentType,
        'Accept-Ranges': 'bytes',
        'Cache-Control': (ext === '.html' || ext === '.js' || ext === '.css' || ext === '.json' || ext === '.webmanifest' || ext === '.vtt') ? 'no-store, no-cache, must-revalidate' : 'public, max-age=86400',
      });
      fs.createReadStream(filePath).pipe(res);
    }
  });
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk;
      if (body.length > 25 * 1024 * 1024) reject(new Error('Body too large'));
    });
    req.on('end', () => {
      try { resolve(JSON.parse(body || '{}')); }
      catch (e) { reject(e); }
    });
    req.on('error', reject);
  });
}

const REF_AUDIO_PATH = path.join(WORKSPACE_ROOT, 'Barzan Sound', 'Barzan 3.mp4');
const REF_TRANSCRIPT = "Dear students, today we are talking about something which is really interesting. It is about a story that happened long time ago, but it's based on truth. I would like you to listen to me carefully because this is something that will remain with you all the time and it could be a great memory in your life.";
const FREE_VOICE_KEY = 'barzan-free-zero-shot-v1';
let qwenUploadedPath = null;
let chatterboxUploadedPath = null;

function extractGradioAudioUrl(sseText) {
  const lines = sseText.split('\n');
  for (let i = lines.length - 1; i >= 0; i--) {
    const line = lines[i].trim();
    if (!line.startsWith('data:')) continue;
    try {
      const parsed = JSON.parse(line.slice(5).trim());
      const findUrl = obj => {
        if (!obj) return null;
        if (typeof obj === 'string' && obj.startsWith('http')) return obj;
        if (Array.isArray(obj)) {
          for (const x of obj) { const u = findUrl(x); if (u) return u; }
        } else if (typeof obj === 'object') {
          if (typeof obj.url === 'string' && obj.url.startsWith('http')) return obj.url;
          for (const v of Object.values(obj)) { const u = findUrl(v); if (u) return u; }
        }
        return null;
      };
      const u = findUrl(parsed);
      if (u) return u;
    } catch {}
  }
  return null;
}

async function uploadRefToGradio(spaceUrl) {
  const form = new FormData();
  form.append('files', new Blob([fs.readFileSync(REF_AUDIO_PATH)], { type: 'audio/mp4' }), 'barzan_ref.mp4');
  const res = await fetch(`${spaceUrl}/gradio_api/upload`, { method: 'POST', body: form });
  if (!res.ok) throw new Error('Upload failed: ' + res.status);
  return (await res.json())[0];
}

async function synthesizeBarzanAudio(text) {
  const cleanText = String(text || '').trim().slice(0, 1800);
  if (!cleanText) throw new Error('Empty text');

  // Check offline manifest first
  const manifestPath = path.join(BARZAN_DIR, 'manifest.json');
  if (fs.existsSync(manifestPath)) {
    try {
      const m = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
      if (m[cleanText]) return { url: m[cleanText], cached: true };
    } catch {}
  }

  const hash = crypto.createHash('sha256').update(`${FREE_VOICE_KEY}|${cleanText}`).digest('hex').slice(0, 24);
  const cachePath = path.join(CACHE_DIR, `${hash}.wav`);
  const relUrl = `./media-barzan/cache/${hash}.wav`;
  if (fs.existsSync(cachePath) && fs.statSync(cachePath).size > 2000) {
    return { cachePath, url: relUrl, cached: true };
  }

  if (!fs.existsSync(REF_AUDIO_PATH)) throw new Error('Barzan reference audio missing');

  // Primary FREE zero-shot voice cloning: Qwen3-TTS 1.7B
  let wavBuf = null;
  try {
    const SPACE = 'https://qwen-qwen3-tts.hf.space';
    if (!qwenUploadedPath) qwenUploadedPath = await uploadRefToGradio(SPACE);
    const callRes = await fetch(`${SPACE}/gradio_api/call/generate_voice_clone`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        data: [
          { path: qwenUploadedPath, meta: { _type: 'gradio.FileData' } },
          REF_TRANSCRIPT,
          cleanText,
          'English',
          false,
          '1.7B',
        ],
      }),
    });
    const callJson = await callRes.json();
    if (callJson.event_id) {
      const sseText = await (await fetch(`${SPACE}/gradio_api/call/generate_voice_clone/${callJson.event_id}`)).text();
      const audioUrl = extractGradioAudioUrl(sseText);
      if (audioUrl) wavBuf = Buffer.from(await (await fetch(audioUrl)).arrayBuffer());
    }
  } catch {}

  // Fallback FREE zero-shot voice cloning: ResembleAI Chatterbox
  if (!wavBuf) {
    const SPACE = 'https://resembleai-chatterbox.hf.space';
    if (!chatterboxUploadedPath) chatterboxUploadedPath = await uploadRefToGradio(SPACE);
    const callRes = await fetch(`${SPACE}/gradio_api/call/generate_tts_audio`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        data: [cleanText, { path: chatterboxUploadedPath, meta: { _type: 'gradio.FileData' } }, 0.45, 0.75, 42, 0.5, true],
      }),
    });
    const callJson = await callRes.json();
    if (callJson.event_id) {
      const sseText = await (await fetch(`${SPACE}/gradio_api/call/generate_tts_audio/${callJson.event_id}`)).text();
      const audioUrl = extractGradioAudioUrl(sseText);
      if (audioUrl) wavBuf = Buffer.from(await (await fetch(audioUrl)).arrayBuffer());
    }
  }

  if (!wavBuf || wavBuf.length < 2000) throw new Error('Free voice cloning unavailable offline');
  fs.writeFileSync(cachePath, wavBuf);

  try {
    const m = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, 'utf8')) : {};
    m[cleanText] = relUrl;
    fs.writeFileSync(manifestPath, JSON.stringify(m, null, 2));
  } catch {}

  return { cachePath, url: relUrl, cached: false };
}

const PORT = parseInt(process.env.PORT || '3847', 10);
const server = http.createServer(async (req, res) => {
  const urlObj = new URL(req.url, `http://${req.headers.host || 'localhost'}`);

  if (urlObj.pathname === '/api/health') {
    const cfg = loadVoiceConfig();
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      status: 'ok',
      app: 'RELA',
      university: 'Salahaddin University-Erbil',
      barzanVoice: { voiceId: cfg.voiceId, displayName: cfg.displayName, type: cfg.type, ready: Boolean(process.env.GEMINI_API_KEY) },
    }));
    return;
  }

  if (urlObj.pathname === '/api/barzan-voice' && req.method === 'GET') {
    const cfg = loadVoiceConfig();
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      voiceId: cfg.voiceId,
      displayName: cfg.displayName,
      type: cfg.type,
      model: cfg.model,
      liveSynthesis: Boolean(process.env.GEMINI_API_KEY),
    }));
    return;
  }

  if (urlObj.pathname === '/api/barzan-tts' && req.method === 'POST') {
    try {
      const { text, style } = await readJsonBody(req);
      const result = await synthesizeBarzanAudio(text, style);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: true, url: result.url, cached: result.cached }));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: false, error: err.message }));
    }
    return;
  }

  const filePath = resolveRequestFile(urlObj.pathname);
  serveFile(req, res, filePath);
});

server.listen(PORT, '127.0.0.1', () => {
  const cfg = loadVoiceConfig();
  console.log(`\n  =====================================================`);
  console.log(`   RELA / Verba — Salahaddin University-Erbil`);
  console.log(`   Barzan Studio Voice Active: ${cfg.voiceId} (${cfg.model})`);
  console.log(`   Open in browser: http://127.0.0.1:${PORT}`);
  console.log(`  =====================================================\n`);
});
