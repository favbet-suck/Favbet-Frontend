import autocannon, { Options } from 'autocannon';

const testConfig: Options = {
  url: 'http://localhost:3000',
  connections: 5,
  duration: 100,
  requests: [
    {
      method: 'GET',
      path: '/en/sports/sport/soccer'
    },
    {
      method: 'GET',
      path: '/ru/sports/sport/soccer'
    },
    {
      method: 'GET',
      path: '/tr/sports/sport/soccer'
    },
    {
      method: 'GET',
      path: '/en/register'
    },
    {
      method: 'GET',
      path: '/ru/register'
    },
    {
      method: 'GET',
      path: '/tr/register'
    },
    {
      method: 'GET',
      path: '/en/casino'
    },
    {
      method: 'GET',
      path: '/ru/casino'
    },
    {
      method: 'GET',
      path: '/tr/casino'
    },
    {
      method: 'GET',
      path: '/en/live/all'
    },
    {
      method: 'GET',
      path: '/ru/live/all'
    },
    {
      method: 'GET',
      path: '/tr/live/all'
    }
  ]
};

autocannon(testConfig, console.log);
