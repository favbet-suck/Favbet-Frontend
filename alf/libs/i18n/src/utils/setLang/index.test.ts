import { setHtmlLang } from './index';

describe('i18n/utils', () => {
  beforeEach(() => {
    Object.defineProperty(window, 'location', {
      writable: true,
      value: {
        search: '?lang=en'
      }
    });
  });

  it('setHtmlLang should set lang in documentElement', async () => {
    await setHtmlLang('en');
    expect(document.documentElement.lang).toEqual('en');
  });
});
