// 旧Web版アプリ（2026-12-28 に削除）の後片付け。
// 昔この部品を入れたブラウザが新しい版を取りに来たとき、ためてあった古い画面を消して、自分も消える。
// ★このファイルは消さない（消すと、古い部品が残ったままの端末で片付けが動かない）
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) await caches.delete(k);
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url);
})()));
