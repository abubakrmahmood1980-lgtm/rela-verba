// RELA / Verba — Offline-First Service Worker (iOS Safari + Android Chrome PWA)
const CACHE_NAME = 'rela-verba-v1';

const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/styles.css',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  './js/app.js',
  './js/i18n.js',
  './js/speech.js',
  './js/components/logo.js',
  './js/components/dashboard.js',
  './js/components/coursebook.js',
  './js/components/smartboardPlayer.js',
  './js/components/videoCinema.js',
  './js/components/audioLab.js',
  './js/components/grammarHub.js',
  './js/components/vocabularyHub.js',
  './js/components/speakingStudio.js',
  './js/components/flashcards.js',
  './js/components/extraPracticeView.js',
  './js/components/assessmentCenter.js',
  './js/data/vocabulary.js',
  './js/data/audioTracks.js',
  './js/data/lessons.js',
  './js/data/smartboard.js',
  './js/data/grammar.js',
  './js/data/speaking.js',
  './js/data/extraPractice.js',
  './js/data/assessments.js',
  './media-barzan/manifest.json',
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // Let Range requests (video/audio scrubbing) pass cleanly to network first
  if (req.headers.get('range')) return;

  event.respondWith(
    caches.match(req).then(cached => {
      if (cached) return cached;
      return fetch(req).then(res => {
        if (res && res.status === 200 && res.type === 'basic') {
          const clone = res.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(req, clone)).catch(() => {});
        }
        return res;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
