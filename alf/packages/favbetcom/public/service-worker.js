/* eslint-disable */

// console.log('service-worker.logic');

// self.addEventListener('install', function(event) {
//   self.skipWaiting();
//   const offlineRequest = new Request('/fallback.html?v=2');
//   event.waitUntil(
//     fetch(offlineRequest).then(function(response) {
//       return caches.open('/fallback.html').then(function(cache) {
//         return cache.put(offlineRequest, response);
//       });
//     })
//   );
// });

// self.addEventListener('fetch', function(event) {
//   const { request } = event;
//   if (request.method === 'GET') {
//     event.respondWith(
//       fetch(request).catch(function(error) {
//         console.error(
//           `[onfetch] Failed. Serving cached offline fallback ${error}`
//         );
//         return caches.open('/fallback.html').then(function(cache) {
//           return cache.match('/fallback.html');
//         });
//       })
//     );
//   }
// });
