const BACKUP_SITES = ['eg1.prod.bid'];

async function checkBackupSites(backupSitesList) {
  for (const url of backupSitesList) {
    try {
      const response = await fetch(url);

      if (response.status === 200) {
        return Response.redirect(url, 302);
      }
    } catch (e) {}
  }
}

// sw.js
self.addEventListener('install', () => {
  // Perform install steps if needed, or leave empty
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  event.respondWith(
    fetch(event.request).catch(() => {
      const isNavigateRequest = event.request.mode === 'navigate';
      const isLocalhost = url.hostname === 'localhost';

      if (self.navigator.onLine && isNavigateRequest && !isLocalhost) {
        const urlsWithoutCurrentOrigin = BACKUP_SITES.filter(
          (backupSiteUrl) => backupSiteUrl !== url.origin
        );

        return checkBackupSites(urlsWithoutCurrentOrigin);
      }
    })
  );
});
