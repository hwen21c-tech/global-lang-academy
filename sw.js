/* 글로벌 언어유치원 — 앱 껍데기 오프라인 캐시 (network-first: 새 배포가 바로 반영) */
const CACHE = 'gla-v10';
const ASSETS = [
  './',
  './index.html',
  './css/app.css?v=1129h',
  './js/data.js?v=1129h',
  './js/stories.js?v=1129h',
  './js/scene.js?v=1129h',
  './js/core.js?v=1129h',
  './js/songs.js?v=1129h',
  './js/views.js?v=1129h',
  './js/class.js?v=1129h',
  './js/app.js?v=1129h',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).catch(() => {}).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  if (new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(req).then(res => {
      if (res && res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
      }
      return res;
    }).catch(() => caches.match(req).then(hit => hit || caches.match('./index.html')))
  );
});
