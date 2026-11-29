// عند تعديل أي ملف من ملفات البوابة غيّر رقم الإصدار ليصل التحديث للأجهزة
const CACHE = 'dhakhira-v10';
const SHELL = ['./', './index.html', './manifest.webmanifest', './library.json', './LotusLotfi-Regular.ttf', './LotusLotfi-Bold.ttf', './stack-192.png', './stack-512.png', './stack-180.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return; // مشاريعك الخارجية لا تُخزَّن هنا
  e.respondWith(
    fetch(r).then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put(r, copy)); return res; })
      .catch(() => caches.match(r).then(m => m || caches.match('./index.html')))
  );
});
