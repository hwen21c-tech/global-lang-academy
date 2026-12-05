/* 글로벌 언어유치원 — 서비스워커 (네트워크 직통판 v15, 2026-12-05)
   규칙 — 스튜디오 v2·1초 체커와 같은 방식
   · 화면(HTML)은 캐시에서 먼저 주지 않는다. navigate / .html 은 `fetch(req, { cache: 'no-store' })` 로
     네트워크에서 바로 받고, 오프라인일 때만 마지막으로 받아 둔 화면(비상 폴백)을 준다.
   · install 단계에서 .html 을 미리 캐시하지 않는다(옛 화면이 설치 시점에 굳는 것을 막는다).
   · js·css 는 네트워크 직통(no-store) → 실패 시 캐시. 배포 직후 옛 스크립트가 섞이지 않게.
   · 이미지·아이콘·manifest 는 캐시 우선(거의 안 바뀐다 · 데이터를 아낀다).
   · /api/* · /data/* 는 가로채지 않는다. 캐시 버전이 올라가면 activate 에서 이 앱의 옛 캐시만 지운다. */
const CACHE = 'gla-v15';
const PREFIX = 'gla-';
/* install 에서 미리 담는 것 — 화면(HTML)은 넣지 않는다. */
const ASSETS = [
  './css/app.css?v=1205o',
  './js/data.js?v=1205o',
  './js/stories.js?v=1205o',
  './js/scene.js?v=1205o',
  './js/pron.js?v=1205o',
  './js/core.js?v=1205o',
  './js/songs.js?v=1205o',
  './js/views.js?v=1205o',
  './js/class.js?v=1205o',
  './js/app.js?v=1205o',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

function offlinePage(){
  return new Response(
    '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>오프라인</title><body style="margin:0;font-family:system-ui,-apple-system,\'Malgun Gothic\',sans-serif;' +
    'background:#fffaf2;color:#3b2f22;display:flex;align-items:center;justify-content:center;min-height:100vh;text-align:center">' +
    '<div style="padding:24px;line-height:1.7"><div style="font-size:40px">🌍</div>' +
    '<h1 style="font-size:17px;margin:10px 0 6px">오프라인 상태예요</h1>' +
    '<p style="font-size:13px;color:#8a7a66;margin:0">인터넷에 연결한 뒤 다시 열어 주세요.</p>' +
    '</div></body>',
    { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } }
  );
}

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await Promise.all(ASSETS.map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.indexOf(PREFIX) === 0 && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;

  let url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== self.location.origin) return;      // 외부 CDN·API 는 그대로 통과
  if (/(^|\/)api\//.test(url.pathname)) return;         // API 는 절대 가로채지 않는다
  if (/(^|\/)data\//.test(url.pathname)) return;        // 데이터 JSON 도 그대로 통과

  /* 화면 — 무조건 네트워크 직통(no-store), 오프라인일 때만 비상 폴백 */
  if (req.mode === 'navigate' || /\/index\.html$/.test(url.pathname) || url.pathname.slice(-1) === '/') {
    e.respondWith((async () => {
      try {
        const fresh = await fetch(req, { cache: 'no-store' });
        if (fresh && fresh.ok) {
          const copy = fresh.clone();
          caches.open(CACHE).then(c => c.put('./index.html', copy).catch(() => {}));
        }
        return fresh;
      } catch (_) {
        const hit = (await caches.match('./index.html')) || (await caches.match(req));
        return hit || offlinePage();
      }
    })());
    return;
  }

  /* 스크립트·스타일 — 네트워크 직통(no-store) → 실패 시 캐시 */
  if (/\.(?:js|mjs|css)$/.test(url.pathname)) {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const fresh = await fetch(req, { cache: 'no-store' });
        if (fresh && fresh.ok) cache.put(req, fresh.clone()).catch(() => {});
        return fresh;
      } catch (_) {
        const cached = (await cache.match(req)) || (await cache.match(req, { ignoreSearch: true }));
        return cached || Response.error();
      }
    })());
    return;
  }

  /* 아이콘·manifest 등 — 캐시 우선 */
  e.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res && res.ok && res.type === 'basic') {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy).catch(() => {}));
      }
      return res;
    }))
  );
});
