export const collectRestData = (
  url: string,
  response: unknown,
  api2Method?: string
) => {
  const collectDataFromUrls = [
    '/bets/timezone',
    '/service/lineout/frontend_api/teaser',
    '/service/lineout//frontend_api/top/1',
    '/service/lineout/live/count',
    '/bets/timezone/set',
    '/service/lineout/frontend_api/head_groups',
    '/service/lineout/frontend_api/presets/v4_3',
    '/service/lineout/frontend_api2'
  ];

  const trimmedUrl =
    url.at(-1) === '/' ? url.substring(0, url.length - 1) : url;

  if (!localStorage.collectedRestData) {
    localStorage.collectedRestData = JSON.stringify({
      '/service/lineout/frontend_api2': {}
    });
  }

  if (collectDataFromUrls.includes(trimmedUrl)) {
    const collectedRestData = JSON.parse(localStorage.collectedRestData);

    if (trimmedUrl !== '/service/lineout/frontend_api2') {
      collectedRestData[trimmedUrl] = response;
    } else {
      collectedRestData[trimmedUrl][api2Method!] = response;
    }
    localStorage.collectedRestData = JSON.stringify(collectedRestData);
  }
};

export const collectedSocketData = {
  '/bullet': [] as unknown[],
  '/socket': [] as unknown[]
};

let isIntervalStarted: boolean | undefined;

export const collectSocketData = <T>(url: string, data: T) => {
  const splittedUrl = url.split('/');
  const trimmedUrl = `/${splittedUrl.at(-1)}`;

  collectedSocketData[trimmedUrl as keyof typeof collectedSocketData].push(
    data
  );

  if (!isIntervalStarted) {
    isIntervalStarted = true;

    setInterval(() => {
      localStorage.collectedData = JSON.stringify(collectedSocketData);
    }, 20000);
  }
};
