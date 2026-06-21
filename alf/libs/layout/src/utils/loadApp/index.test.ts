import { createRoot, hydrateRoot } from 'react-dom/client';
import { loadApp } from './index';

jest.mock('react-dom/client', () => ({
  createRoot: jest.fn(() => ({
    render: jest.fn()
  })),
  hydrateRoot: jest.fn()
}));

jest.mock('@loadable/component', () => ({
  loadableReady: jest.fn((cb) => cb())
}));

jest.mock('@namespace/helpers-store', () => ({
  stores: {
    someStore: {
      initialize: jest.fn(),
      setInitialState: jest.fn(),
      isSsrInitializer: false
    }
  }
}));

describe('loadApp', () => {
  const AppWrapper = jest.fn(() => null);

  beforeEach(() => {
    jest.clearAllMocks();

    window.IS_SSR = false;
    window.pagesBatch = { configs: { promos: {} } };
    window.initialStoresState = { PromotionsStore: { key: 'value' } };
    window.translations = {};
  });

  it('calls createRoot and renders app in non-SSR mode', () => {
    document.body.innerHTML = '<div id="root"></div>';
    loadApp(AppWrapper);
    expect(createRoot).toHaveBeenCalled();
  });

  it('calls hydrateRoot with SSR data loaded', () => {
    document.body.innerHTML = '<div id="root"></div>';
    window.IS_SSR = true;
    window.ssrDataLoaded = true;
    loadApp(AppWrapper);
    expect(hydrateRoot).toHaveBeenCalled();
  });

  it('falls back to createRoot when SSR script has error', () => {
    document.body.innerHTML =
      '<div id="root"></div><script id="ssr-page-data"></script>';
    const script = document.getElementById('ssr-page-data');
    if (script) {
      Object.defineProperty(script, 'onload', {
        // eslint-disable-next-line no-setter-return
        set: (cb) => cb(),
        configurable: true
      });
      Object.defineProperty(script, 'onerror', {
        // eslint-disable-next-line no-setter-return
        set: (cb) => cb(),
        configurable: true
      });
    }

    window.IS_SSR = true;
    window.ssrDataLoaded = false;
    loadApp(AppWrapper);
    expect(createRoot).toHaveBeenCalled();
  });
});
