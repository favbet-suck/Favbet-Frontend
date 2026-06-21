import { DateTime } from 'luxon';
import { assoc, lensProp, mergeLeft, over, pipe, when } from 'ramda';
import { createHookStore, STORE_NAMES } from '@namespace/helpers-store';
import { DATE_FORMATS_TYPES, LANG_CURRENCY_SIGNS } from '../constants';
import { DateFormats } from '../types/dateFormats';
import { LangCurrencySigns } from '../types/langCurrencySigns';
import { TimeZone } from '../types/timezone';
import { Translations } from '../types/translations';
import { initAndGetIsShowTranslationKeys } from '../utils/initAndGetIsShowTranslationKeys';

type I18nStore = {
  language: string;
  timezone: string;
  dateFormats: DateFormats;
  currencyFormats: LangCurrencySigns;
  showKeysForContentManager: string;
  timeZones: TimeZone[];
  translations: Partial<Translations>;
  isTranslationsInitialized: boolean;
};

export const initialState: I18nStore = {
  language: 'en',
  timezone: DateTime.local().zoneName,
  dateFormats: DATE_FORMATS_TYPES,
  currencyFormats: LANG_CURRENCY_SIGNS,
  showKeysForContentManager: initAndGetIsShowTranslationKeys(),
  timeZones: [],
  translations: {},
  isTranslationsInitialized: false
};

type InitArgs = {
  DATE_FORMATS?: DateFormats;
  CURRENCY_FORMATS?: LangCurrencySigns;
};

const init = ({ DATE_FORMATS, CURRENCY_FORMATS }: InitArgs = {}) =>
  pipe(
    when(
      () => DATE_FORMATS != null,
      over<I18nStore, DateFormats>(
        lensProp('dateFormats'),
        mergeLeft(DATE_FORMATS ?? {})
      )
    ),
    when(
      () => CURRENCY_FORMATS != null,
      assoc('currencyFormats', CURRENCY_FORMATS)
    )
  );

export const useI18nStore = createHookStore<I18nStore>(
  STORE_NAMES.I18N,
  initialState,
  undefined,
  init
);
