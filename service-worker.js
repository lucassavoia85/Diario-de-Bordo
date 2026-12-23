const CACHE_NOME = 'diario-bordo-v1';
const ARQUIVOS_CACHE = [
    '/',
    '/index.html',
    '/style.css',
    '/script.js',
    '/manifest.json',
    './icons/icon-192x192.png',
    './icons/icon-512x512.png',
];

self.addEventListener('install', (event) => {
    event.awaitUntil(
        caches.open(CACHE_NOME).then((cache) => cache.addAll(ARQUIVOS_CACHE))
    )
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((nomes) =>
        Promise.all(
            nomes
            .filter((nome) => nome !== CACHE_NOME)
            .map((nome) => caches.delete(nome))
        )
    )
);
self.clients.claim();

});

self.addEventListener('fetch', (event) => {
    if (event.request.method !== 'GET') {
        return;
    }
    event.respondWith(
        caches.match(event.request).then((respostaCache) => {
            if (respostaCache) {
                return respostaCache;
            }
            return fetch(event.request);
        })
    );
});