const BACKUP_SITES = [
  'https://allw1nua.com',
  'https://allw1nua.net',
  'https://allw1nua.org'
];

async function checkBackupSites(currentURL, backupSitesList) {
  const urlsWithoutCurrentOrigin = backupSitesList.filter(
    (backupSiteUrl) => backupSiteUrl !== currentURL.origin
  );

  for (const url of urlsWithoutCurrentOrigin) {
    try {
      const response = await fetch(url + '/valid.json', {
        method: 'GET',
        cache: 'no-store'
      });
      const data = await response.json();

      if (data && data?.result === true) {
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

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  const isNavigateRequest = event.request.mode === 'navigate';
  const isLocalhost = url.hostname === 'localhost';
  const isRequestToHandleRedirect =
    self.navigator.onLine && isNavigateRequest && !isLocalhost;

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        const isFromCloudflare = Boolean(response.headers?.get('cf-mitigated'));
        if (
          isRequestToHandleRedirect &&
          !isFromCloudflare &&
          Number(response.status) >= 400 &&
          Number(response.status) < 600
        ) {
          return checkBackupSites(url, BACKUP_SITES);
        }

        return response;
      })
      .catch((reason) => {
        if (isRequestToHandleRedirect) {
          return checkBackupSites(url, BACKUP_SITES);
        }

        return reason;
      })
  );
});
