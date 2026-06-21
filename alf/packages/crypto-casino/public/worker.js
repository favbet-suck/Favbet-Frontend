importScripts('https://static.app.delivery/sdks/web/optimove-worker.js');

const BACKUP_SITES = [
  'https://casinoclaps.blog',
  'https://casino-claps.co',
  'https://casinoclaps.co',
  'https://casino-claps.com',
  'https://casinoclaps.info',
  'https://casino-claps.io',
  'https://casinoclaps.io',
  'https://casino-claps.net',
  'https://casinoclaps.net',
  'https://casino-claps.online',
  'https://casinoclaps.online',
  'https://casino-claps.org',
  'https://casinoclaps.org',
  'https://casinoclaps.pro',
  'https://casino-claps.site',
  'https://casinoclaps.site',
  'https://clapcasinos.com',
  'https://claps-app.com',
  'https://claps-casino.blog',
  'https://claps-casino.co',
  'https://clapscasino.co',
  'https://claps-casino.gg',
  'https://clapscasino.gg',
  'https://clapscasino.info',
  'https://claps-casino.io',
  'https://clapscasino.io',
  'https://claps-casino.net',
  'https://clapscasino.net',
  'https://claps-casino.online',
  'https://clapscasino.online',
  'https://claps-casino.org',
  'https://clapscasino.org',
  'https://claps-casino.pro',
  'https://clapscasino.pro',
  'https://claps-casino.site',
  'https://clapscasino.site',
  'https://claps-casino.tech',
  'https://clapscasino.tech',
  'https://claps-casino.top',
  'https://claps.cloud',
  'https://claps.com',
  'https://claps.fyi',
  'https://claps.gg',
  'https://claps-slots.com',
  'https://claps.space',
  'https://claps.top'
];

async function checkBackupSites(currentURL, backupSitesList) {
  const urlsWithoutCurrentOrigin = backupSitesList.filter(
    (backupSiteUrl) => backupSiteUrl !== currentURL.origin
  );

  for (const url of urlsWithoutCurrentOrigin) {
    try {
      const response = await fetch(url);

      if (response.status === 200) {
        return new Response(null, {
          status: 302,
          headers: {
            Location: `${url}${currentURL.pathname}${currentURL.search}`
          }
        });
      }
    } catch (e) {}
  }

  return new Response(null, { status: 500 });
}

// sw.js
self.addEventListener('install', () => {
  // Perform install steps if needed, or leave empty
});

// self.addEventListener('fetch', (event) => {
//   const url = new URL(event.request.url);
//   const isNavigateRequest = event.request.mode === 'navigate';
//   const isLocalhost = url.hostname === 'localhost';
//   const isRequestToHandleRedirect =
//     self.navigator.onLine && isNavigateRequest && !isLocalhost;

//   event.respondWith(
//     fetch(event.request)
//       .then((response) => {
//         const isFromCloudflare = Boolean(response.headers?.get('cf-mitigated'));
//         if (
//           isRequestToHandleRedirect &&
//           !isFromCloudflare &&
//           Number(response.status) >= 400 &&
//           Number(response.status) < 600
//         ) {
//           return checkBackupSites(url, BACKUP_SITES);
//         }

//         return response;
//       })
//       .catch((reason) => {
//         if (isRequestToHandleRedirect) {
//           return checkBackupSites(url, BACKUP_SITES);
//         }

//         return reason;
//       })
//   );
// });
