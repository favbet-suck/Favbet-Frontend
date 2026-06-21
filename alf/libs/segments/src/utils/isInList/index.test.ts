import isInList from './index';

const keyLang = 'languages';
const languages = ['en', 'hr'];

const segmentWithLangList = {
  techFields: {
    segmentName: 'test',
    languages,
    showForLanguages: 'listOfLanguages'
  }
};

const segmentWithLangExcept = {
  techFields: {
    segmentName: 'test',
    languages,
    showForLanguages: 'allLanguagesExcept'
  }
};

const keyCountry = 'countries';
const countries = ['ua', 'by'];

const segmentWithCountryList = {
  techFields: {
    segmentName: 'test',
    countries,
    showForCountries: 'listOfCountries'
  }
};

const segmentWithCountryExcept = {
  techFields: {
    segmentName: 'test',
    countries,
    showForCountries: 'allCountriesExcept'
  }
};

describe('segments/utils/isInList', () => {
  // Languages
  it('isInList should return bool relying on showMap=listOfLanguages must be equal false', () => {
    const res = isInList(languages, 'en', keyLang, segmentWithLangList);
    expect(res).toEqual(false);
  });

  it('isInList should return bool relying on showMap=listOfLanguages bad value, must be equal true', () => {
    const res = isInList(languages, 'ro', keyLang, segmentWithLangList);
    expect(res).toEqual(true);
  });

  it('isInList should return bool relying on showMap=allLanguagesExcept bad value, must be equal false', () => {
    const res = isInList(languages, 'ro', keyLang, segmentWithLangExcept);
    expect(res).toEqual(false);
  });

  it('isInList should return bool relying on showMap=allLanguagesExcept must be equal true', () => {
    const res = isInList(languages, 'en', keyLang, segmentWithLangExcept);
    expect(res).toEqual(true);
  });

  // Countries
  it('isInList should return bool relying on showMap=listOfCountries must be equal false', () => {
    const res = isInList(countries, 'ua', keyCountry, segmentWithCountryList);
    expect(res).toEqual(false);
  });

  it('isInList should return bool relying on showMap=listOfCountries bad value, must be equal true', () => {
    const res = isInList(countries, 'ro', keyCountry, segmentWithCountryList);
    expect(res).toEqual(true);
  });

  it('isInList should return bool relying on showMap=allCountriesExcept bad value, must be equal false', () => {
    const res = isInList(countries, 'ro', keyCountry, segmentWithCountryExcept);
    expect(res).toEqual(false);
  });

  it('isInList should return bool relying on showMap=allCountriesExcept must be equal true', () => {
    const res = isInList(countries, 'ua', keyCountry, segmentWithCountryExcept);
    expect(res).toEqual(true);
  });

  it('isInList should return bool relying on showMap=undefined must be equal false', () => {
    const res = isInList(countries, 'ua', keyCountry, {
      // @ts-expect-error testing with invalid args
      techFields: { segmentName: 'test', countries }
    });
    expect(res).toEqual(false);
  });
});
