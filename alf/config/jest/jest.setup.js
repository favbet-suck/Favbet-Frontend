// Polyfill structuredClone in jsdom Environment
import 'core-js/features/structured-clone';

process.env.REACT_APP_ENV = 'web';
process.env.BET_SLIP_SIGN_SECRET_KEY = 'secret_key';
process.env.IS_USE_ALT_ENDPOINTS = 'false';

require('jest-localstorage-mock');
require('jest-fetch-mock').enableMocks();
require('./utils/socketMock');
require('./utils/renderHookWithProps');
require('./utils/mockComponent');
require('./utils/mockMatchMedia');

const crypto = require('crypto');
const { TextEncoder, TextDecoder } = require('util');

const MockDate = require('mockdate');

Object.assign(global, { TextDecoder, TextEncoder });

MockDate.set(new Date('2000-01-01T00:00:00+00:00'));

if (!globalThis.crypto) {
  globalThis.crypto = crypto;
}

jest.mock('swiper/css', () => {});

console.warn = () => {};
console.error = () => {};

document.scrollingElement = document.documentElement;
