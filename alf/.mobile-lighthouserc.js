module.exports = {
  ci: {
    collect: {
      settings: {
        chromeFlags:
          '--disable-gpu --no-sandbox --disable-dev-shm-usage --ignore-certificate-errors --headless --no-first-run --urlReplacementPatterns',
        additive: 'true'
      },
      url: [
        'https://www.favbet.com/ru/login/?mobile',
        'https://www.favbet.com/ru/short-register/?mobile',
        'https://www.favbet.com/ru/sports/sport/soccer/?mobile',
        'https://www.favbet.com/ru/live/all/?mobile',
        'https://www.favbet.com/ru/e-sports/all/?mobile',
        'https://www.favbet.com/ru/casino/?mobile',
        'https://www.favbet.com/ru/live-casino/?mobile',
        'https://casino.ua/?mobile',
        'https://casino.ua/live-casino?mobile'
      ],
      numberOfRuns: 3
    }
  }
};
