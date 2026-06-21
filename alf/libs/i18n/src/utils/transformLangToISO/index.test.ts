import { transformLangToISO } from './index';

describe('transformLangToISO', () => {
  it('should return "GB" for lang "en"', () => {
    expect(transformLangToISO('en')).toEqual('GB');
  });

  it('should return "UA" for lang "uk"', () => {
    expect(transformLangToISO('uk')).toEqual('UA');
  });

  it('should return "RU" for lang "ru" when enableRuFlag is true', () => {
    expect(transformLangToISO('ru', true)).toEqual('RU');
  });

  it('should return "UA" for lang "ru" when enableRuFlag is false', () => {
    expect(transformLangToISO('ru', false)).toEqual('UA');
  });

  it('should return "CN" for lang "ch"', () => {
    expect(transformLangToISO('ch')).toEqual('CN');
  });

  it('should return "CN-T" for lang "cn"', () => {
    expect(transformLangToISO('cn')).toEqual('CN-T');
  });

  it('should return "IN" for lang "hi"', () => {
    expect(transformLangToISO('hi')).toEqual('IN');
  });

  it('should return the uppercase version of unknown lang', () => {
    expect(transformLangToISO('fr')).toEqual('FR');
    expect(transformLangToISO('de')).toEqual('DE');
    expect(transformLangToISO('jp')).toEqual('JP');
  });

  it('should return "UA" for lang "ru" when enableRuFlag is not provided (defaults to false)', () => {
    expect(transformLangToISO('ru')).toEqual('UA');
  });
});
