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
        'Cache-Control': ext === '.html' || ext === '.js' || ext === '.css' ? 'no-cache' : 'public, max-age=86400',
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

async function synthesizeBarzanAudio(text, customStyle = null) {
  const cfg = loadVoiceConfig();
  const cleanText = String(text || '').trim().slice(0, 2200);
  if (!cleanText) throw new Error('Empty text');

  const hash = crypto.createHash('sha256').update(`${cfg.voiceId}|${cleanText}`).digest('hex').slice(0, 24);
  const cachePath = path.join(CACHE_DIR, `${hash}.wav`);
  if (fs.existsSync(cachePath)) {
    return { cachePath, url: `/media-barzan/cache/${hash}.wav`, cached: true };
  }

  const key = process.env.GEMINI_API_KEY || '';
  if (!key) throw new Error('GEMINI_API_KEY not configured on server');
  const base = (process.env.GOOGLE_GEMINI_BASE_URL || 'https://generativelanguage.googleapis.com').replace(/\/$/, '');

  const res = await fetch(`${base}/v1beta/interactions`, {
    method: 'POST',
    headers: {
      'x-goog-api-key': key,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: cfg.model || 'gemini-3.8-flash-tts',
      input: [{
        type: 'user_input',
        content: [{
          type: 'text',
          text: cleanText,
          annotations: [{
            type: 'speech_metadata',
            style: customStyle || cfg.style || 'calm, warm, clear Kurdish university English teacher',
          }],
        }],
      }],
      response_format: { type: 'audio' },
      generation_config: {
        speech_config: [{ voice: cfg.voiceId }],
      },
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`TTS API ${res.status}: ${errText.slice(0, 240)}`);
  }

  const json = await res.json();
  let audioB64 = json?.output_audio?.data || null;
  if (!audioB64 && Array.isArray(json?.steps)) {
    for (let i = json.steps.length - 1; i >= 0; i--) {
      const step = json.steps[i];
      if (step.type === 'model_output' && Array.isArray(step.content)) {
        const audioPart = step.content.find(c => c.type === 'audio' && c.data);
        if (audioPart) {
          audioB64 = audioPart.data;
          break;
        }
      }
    }
  }
  if (!audioB64 && Array.isArray(json?.outputs)) {
    const audioOut = json.outputs.find(o => o.type === 'audio' && o.data);
    if (audioOut) audioB64 = audioOut.data;
  }

  if (!audioB64) {
    throw new Error('No audio returned by Gemini 3.8 Flash TTS');
  }

  fs.writeFileSync(cachePath, Buffer.from(audioB64, 'base64'));
  return { cachePath, url: `/media-barzan/cache/${hash}.wav`, cached: false };
}

const PORT = parseInt(process.env.PORT || '3847', 10);
const server = http.createServer(async (req, res) => {
  const urlObj = new URL(req.url, `http://${req.headers.host || 'localhost'}`);

  if (urlObj.pathname === '/api/health') {
    const cfg = loadVoiceConfig();
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      status: 'ok',
      app: 'RELA / Verba',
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
