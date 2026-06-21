module.exports = {
  ci: {
    collect: {
      settings: {
        chromeFlags:
          '--disable-gpu --no-sandbox --disable-dev-shm-usage --ignore-certificate-errors --headless --no-first-run --urlReplacementPatterns',
        additive: 'true',
        preset: 'desktop'
      },
      url: [
        'https://www.favbet.com/ru/login/?desktop',
        'https://www.favbet.com/ru/short-register/?desktop',
        'https://www.favbet.com/ru/sports/sport/soccer/?desktop',
        'https://www.favbet.com/ru/live/all/?desktop',
        'https://www.favbet.com/ru/e-sports/all/?desktop',
        'https://www.favbet.com/ru/casino/?desktop',
        'https://www.favbet.com/ru/live-casino/?desktop',
        'https://casino.ua/?desktop',
        'https://casino.ua/live-casino?desktop'
      ],
      numberOfRuns: 3
    }
  }
};
