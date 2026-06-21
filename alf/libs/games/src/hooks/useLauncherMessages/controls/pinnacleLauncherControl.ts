const pinnacleProdOrigin = '.tender88.com';

export const pinnacleLauncherControl = (event: MessageEvent) => {
  if (event.origin && event.origin.toLowerCase().endsWith(pinnacleProdOrigin)) {
    const postData = event?.data;

    if (postData?.action === 'OPEN_WINDOW' && postData?.url) {
      try {
        const url = new URL(postData.url);
        if (url.protocol === 'https:' || url.protocol === 'http:') {
          window.open(postData.url);
        }
      } catch (error) {
        console.error(error);
      }
    }
  }
};
