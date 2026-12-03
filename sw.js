const CACHE_NAME = 'biblia-exegetica-v1';
const ARQUIVOS_INICIAIS = [
  './',
  './index.html'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ARQUIVOS_INICIAIS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  const url = event.request.url;

  // Deixa a API do Gemini (Exegeta) ir direto para a internet sem salvar em cache
  if (url.includes('googleapis.com')) {
    return;
  }

  // Salva o aplicativo, Bíblias e Dicionários na memória do celular para uso offline
  event.respondWith(
    caches.open(CACHE_NAME).then((cache) => {
      return fetch(event.request)
        .then((respostaRede) => {
          if (event.request.method === 'GET' && respostaRede.status === 200) {
            cache.put(event.request, respostaRede.clone());
          }
          return respostaRede;
        })
        .catch(() => cache.match(event.request));
    })
  );
});
