import { addLang } from './index';

describe('addLang function', () => {
  it('should add language to a URL that does not contain language', () => {
    const url = '/sports/sport/soccer';
    const lang = 'en';

    const result = addLang(url)(lang);

    expect(result).toBe(`/en${url}`);
  });

  it('should replace existing language in the URL', () => {
    const url = '/fr/sports/sport/soccer';
    const lang = 'en';

    const result = addLang(url)(lang);

    expect(result).toBe('/en/sports/sport/soccer');
  });

  it('should return the same URL if the language is the same', () => {
    const url = '/en/sports/sport/soccer';
    const lang = 'en';

    const result = addLang(url)(lang);

    expect(result).toBe(url);
  });

  it('should not modify the URL if language is not matched', () => {
    const url = '/fr/sports/sport/soccer';
    const lang = 'fr';

    const result = addLang(url)(lang);

    expect(result).toBe(url);
  });

  it('should handle URLs that already include a language prefix', () => {
    const url = '/es/sports/sport/soccer';
    const lang = 'de';

    const result = addLang(url)(lang);

    expect(result).toBe('/de/sports/sport/soccer');
  });

  it('should add language at the start of the URL if it is a root URL', () => {
    const url = '/';
    const lang = 'en';

    const result = addLang(url)(lang);

    expect(result).toBe('/en/');
  });

  it('should correctly replace language when matched', () => {
    const url = '/fr/sports/sport/soccer';
    const lang = 'de';

    const result = addLang(url)(lang);

    expect(result).toBe('/de/sports/sport/soccer');
  });

  it('should not modify URL without a matching language pattern', () => {
    const url = '/sports/sport/soccer';
    const lang = 'en';

    const result = addLang(url)(lang);

    expect(result).toBe(`/en${url}`);
  });
});
