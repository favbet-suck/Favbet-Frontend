import { translate } from '.';

const showKeysForContentManager = 'true';
const key = 'random key';
const translation = 'some value';
const translations = { 'random key': 'some value' };

describe('i18n/translate', () => {
  it('should return translation with given key', () => {
    const t = translate(translations);
    expect(t(key)).toEqual(translation);
  });

  it('should return key because of showKeysForContentManager=true', () => {
    const t = translate(translations, showKeysForContentManager);
    expect(t(key)).toEqual(key);
  });

  it('should return key because no value for the key and no defaultTranslation', () => {
    const t = translate(translations);
    expect(t('missing.translation')).toEqual('missing.translation');
  });

  it('should return defaultTranslation because no value for the key', () => {
    const t = translate(translations);
    expect(t('missing.translation', 'defaultTranslation')).toEqual(
      'defaultTranslation'
    );
  });

  it('should replace prlacehorlders', () => {
    const t = translate({ 'random key': 'does {0} make {1} sense {2}{3}' });
    expect(t(key, ['this', 'any', 'at all', '?'])).toEqual(
      'does this make any sense at all?'
    );
  });

  it('should work as case insensitive', () => {
    const t = translate(translations);
    expect(t('raNdom Key')).toEqual(translation);
  });
});
