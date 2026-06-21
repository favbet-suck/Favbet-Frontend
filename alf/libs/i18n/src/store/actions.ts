import { sortBy } from 'lodash-es';
import { Settings } from 'luxon';
import { makeActions } from '@namespace/helpers-store';
import { getTimeZones, setTimezone } from '../api';
import { TimeZone } from '../types/timezone';
import { convertTranslationsToLowerCase } from '../utils/convertTranslationsToLowerCase';
import { getInitialTranslations } from '../utils/getInitialTranslations';
import { getTranslations } from '../utils/getTranslations';
import { setLang } from '../utils/setLang';
import {
  getStoredTranslations,
  setStoredTranslations
} from '../utils/storedLanguageTranslation';
import { useI18nStore } from './store';

type ActionsCreatorParams = {
  setState: typeof useI18nStore.setState;
  getState: typeof useI18nStore.getState;
};

type SetLangArgs = {
  lang: string;
  cookieManagementEnabled: boolean;
  isLoadFallbackTranslations?: boolean;
  platform: string;
};

export const actionsCreator = ({
  getState,
  setState
}: ActionsCreatorParams) => ({
  SET_INITIAL_LANG_TRANSLATIONS: async ({
    lang,
    cookieManagementEnabled,
    isLoadFallbackTranslations = false,
    platform
  }: SetLangArgs) => {
    try {
      Settings.defaultLocale = lang;
      setLang(lang, cookieManagementEnabled);

      if (getState().isTranslationsInitialized) {
        return;
      }

      const storedTranslations = getStoredTranslations(lang);
      if (storedTranslations) {
        setState({
          language: lang,
          translations: storedTranslations,
          isTranslationsInitialized: true
        });
      }

      const translations = await getInitialTranslations(
        lang,
        isLoadFallbackTranslations,
        platform
      );

      const normalizedTranslations =
        convertTranslationsToLowerCase(translations);

      setState({
        language: lang,
        translations: normalizedTranslations,
        isTranslationsInitialized: true
      });

      setStoredTranslations(lang, normalizedTranslations);
    } catch (error) {
      console.error('Initial translation load failed', error);
    }
  },

  SET_LANG_TRANSLATIONS: async ({
    lang,
    cookieManagementEnabled,
    isLoadFallbackTranslations = true,
    platform
  }: SetLangArgs) => {
    try {
      Settings.defaultLocale = lang;
      setLang(lang, cookieManagementEnabled);
      const translations = await getTranslations(
        lang,
        isLoadFallbackTranslations,
        platform
      );

      if (translations != null) {
        const normalizedTranslations =
          convertTranslationsToLowerCase(translations);

        setState({
          language: lang,
          translations: normalizedTranslations
        });

        setStoredTranslations(lang, normalizedTranslations);
      } else {
        setState({ language: lang });
      }
    } catch (error) {
      console.error('Translation load failed', error);
    }
  },

  CHANGE_TIMEZONE: async (timezone: string) => {
    try {
      await setTimezone(timezone);
      setState({ timezone });
    } catch (e) {
      console.warn(e);
    }
  },

  FETCH_TIMEZONES: async () => {
    const timeZones = await getTimeZones();
    setState({
      timeZones: sortBy<TimeZone>(timeZones, 'timezoneDiff')
    });
  }
});

export const i18nActions = makeActions(actionsCreator, useI18nStore);
