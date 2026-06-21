import fetchMock from 'jest-fetch-mock';
import { Translations } from '../types/translations';
import { getCmsTranslations } from './getCmsTranslations';

const GET_TRANSLATIONS_MOCK: Partial<Translations> = {
  '404page.pageNotFound': 'Page not found',
  Home: 'Home'
};

describe('i18n/api/getCmsTranslations', () => {
  it('getCmsTranslations should fetch translations', async () => {
    fetchMock.mockResponse(JSON.stringify(GET_TRANSLATIONS_MOCK));

    const res = await getCmsTranslations('en');
    expect(res).toEqual(GET_TRANSLATIONS_MOCK);
  });
});
