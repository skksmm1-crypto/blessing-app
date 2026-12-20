// 설치 조건용. 저장(캐시)은 하지 않는다: 새로 배포한 화면이 늘 바로 보이게.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
