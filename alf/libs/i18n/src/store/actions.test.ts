import { Settings } from 'luxon';
import * as api from '../api';
import * as translationUtils from '../utils/convertTranslationsToLowerCase';
import * as getInitialTranslationsUtil from '../utils/getInitialTranslations';
import * as getTranslationsUtil from '../utils/getTranslations';
import * as setLangUtil from '../utils/setLang';
import * as storedTranslationUtils from '../utils/storedLanguageTranslation';
import { actionsCreator } from './actions';

jest.mock('../api');
jest.mock('../utils/convertTranslationsToLowerCase');
jest.mock('../utils/getInitialTranslations');
jest.mock('../utils/getTranslations');
jest.mock('../utils/setLang');
jest.mock('../utils/storedLanguageTranslation');

describe('i18nActions', () => {
  let setState: jest.Mock;
  let getState: jest.Mock;
  let actions: ReturnType<typeof actionsCreator>;

  beforeEach(() => {
    setState = jest.fn();
    getState = jest.fn(() => ({
      isTranslationsInitialized: false
    }));

    actions = actionsCreator({ setState, getState });
  });

  describe('SET_INITIAL_LANG_TRANSLATIONS', () => {
    beforeEach(() => {
      (
        getInitialTranslationsUtil.getInitialTranslations as jest.Mock
      ).mockResolvedValue({ hello: 'world' });
      (
        translationUtils.convertTranslationsToLowerCase as jest.Mock
      ).mockReturnValue({ hello: 'world' });
      (
        storedTranslationUtils.getStoredTranslations as jest.Mock
      ).mockReturnValue(null);
    });

    it('should set default locale', async () => {
      await actions.SET_INITIAL_LANG_TRANSLATIONS({
        lang: 'en',
        cookieManagementEnabled: true,
        platform: 'desktop'
      });

      expect(Settings.defaultLocale).toBe('en');
    });

    it('should call setLang with correct parameters', async () => {
      await actions.SET_INITIAL_LANG_TRANSLATIONS({
        lang: 'en',
        cookieManagementEnabled: true,
        platform: 'desktop'
      });

      expect(setLangUtil.setLang).toHaveBeenCalledWith('en', true);
    });

    it('should update state with translations', async () => {
      await actions.SET_INITIAL_LANG_TRANSLATIONS({
        lang: 'en',
        cookieManagementEnabled: true,
        platform: 'desktop'
      });

      expect(setState).toHaveBeenCalledWith({
        language: 'en',
        translations: { hello: 'world' },
        isTranslationsInitialized: true
      });
    });

    it('should store translations', async () => {
      await actions.SET_INITIAL_LANG_TRANSLATIONS({
        lang: 'en',
        cookieManagementEnabled: true,
        platform: 'desktop'
      });

      expect(storedTranslationUtils.setStoredTranslations).toHaveBeenCalledWith(
        'en',
        { hello: 'world' }
      );
    });

    it('should use stored translations if available', async () => {
      (
        storedTranslationUtils.getStoredTranslations as jest.Mock
      ).mockReturnValue({ stored: 'yes' });

      await actions.SET_INITIAL_LANG_TRANSLATIONS({
        lang: 'fr',
        cookieManagementEnabled: false,
        platform: 'desktop'
      });

      expect(setState).toHaveBeenCalledWith({
        language: 'fr',
        translations: { stored: 'yes' },
        isTranslationsInitialized: true
      });
    });
  });

  describe('SET_LANG_TRANSLATIONS', () => {
    beforeEach(() => {
      (getTranslationsUtil.getTranslations as jest.Mock).mockResolvedValue({
        key: 'val'
      });
      (
        translationUtils.convertTranslationsToLowerCase as jest.Mock
      ).mockReturnValue({ key: 'val' });
    });

    it('should call setLang with new language', async () => {
      await actions.SET_LANG_TRANSLATIONS({
        lang: 'de',
        cookieManagementEnabled: true,
        platform: 'desktop'
      });

      expect(setLangUtil.setLang).toHaveBeenCalledWith('de', true);
    });

    it('should update state with new translations', async () => {
      await actions.SET_LANG_TRANSLATIONS({
        lang: 'de',
        cookieManagementEnabled: true,
        platform: 'desktop'
      });

      expect(setState).toHaveBeenCalledWith({
        language: 'de',
        translations: { key: 'val' }
      });
    });

    it('should store new translations', async () => {
      await actions.SET_LANG_TRANSLATIONS({
        lang: 'de',
        cookieManagementEnabled: true,
        platform: 'desktop'
      });

      expect(storedTranslationUtils.setStoredTranslations).toHaveBeenCalledWith(
        'de',
        { key: 'val' }
      );
    });

    it('should handle null translations gracefully', async () => {
      (getTranslationsUtil.getTranslations as jest.Mock).mockResolvedValue(
        null
      );

      await actions.SET_LANG_TRANSLATIONS({
        lang: 'es',
        cookieManagementEnabled: true,
        platform: 'desktop'
      });

      expect(setState).toHaveBeenCalledWith({ language: 'es' });
    });
  });

  describe('CHANGE_TIMEZONE', () => {
    it('should call setTimezone API', async () => {
      (api.setTimezone as jest.Mock).mockResolvedValue(undefined);

      await actions.CHANGE_TIMEZONE('Europe/Paris');

      expect(api.setTimezone).toHaveBeenCalledWith('Europe/Paris');
    });

    it('should update state with new timezone', async () => {
      (api.setTimezone as jest.Mock).mockResolvedValue(undefined);

      await actions.CHANGE_TIMEZONE('Europe/Paris');

      expect(setState).toHaveBeenCalledWith({ timezone: 'Europe/Paris' });
    });

    it('should handle timezone API errors gracefully', async () => {
      (api.setTimezone as jest.Mock).mockRejectedValue(new Error('API failed'));

      await expect(
        actions.CHANGE_TIMEZONE('Asia/Tokyo')
      ).resolves.not.toThrow();
      expect(setState).not.toHaveBeenCalledWith({ timezone: 'Asia/Tokyo' });
    });
  });

  describe('FETCH_TIMEZONES', () => {
    it('should update state with sorted timezones', async () => {
      const mockTimezones = [
        { timezone: 'UTC', timezoneDiff: 0 },
        { timezone: 'Europe/Kyiv', timezoneDiff: 2 }
      ];
      (api.getTimeZones as jest.Mock).mockResolvedValue(mockTimezones);

      await actions.FETCH_TIMEZONES();

      expect(setState).toHaveBeenCalledWith({
        timeZones: [
          { timezone: 'UTC', timezoneDiff: 0 },
          { timezone: 'Europe/Kyiv', timezoneDiff: 2 }
        ]
      });
    });
  });
});
