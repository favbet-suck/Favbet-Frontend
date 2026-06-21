import type { FormFactor } from '@namespace/device/src/types';
import { validateSettingsSchema } from '@namespace/helpers';
import { makeActions } from '@namespace/helpers-store';
import { SITE_SETTINGS_OVERRIDE_PARAM_NAME } from '../constants';
import { SiteSettingsSchema } from './schema/siteSettings';
import {
  mergePrepareNewSettings,
  normalizeSettings,
  parseRawSettings,
  prepareDefaultSettings
} from './normalizer';
import { useSettingsStore } from './store';
import type { SiteSettings, SiteSettingsRaw } from './types';

export const actionsCreator = ({ setState }: typeof useSettingsStore) => ({
  SET_SETTINGS: ({
    fallbackSettings,
    pageType,
    settings,
    isDevEnvironment
  }: {
    fallbackSettings: SiteSettingsRaw;
    pageType: FormFactor;
    settings?: SiteSettingsRaw | null;
    isDevEnvironment: boolean;
  }) => {
    const parsedDefaultSettings = parseRawSettings(fallbackSettings, pageType);

    let nextSettings: SiteSettings;

    if (settings == null) {
      nextSettings = prepareDefaultSettings(parsedDefaultSettings);
    } else {
      const parsedSettings = parseRawSettings(settings, pageType);
      nextSettings = mergePrepareNewSettings(
        parsedDefaultSettings,
        parsedSettings
      );
    }

    // override site settings from URL param
    const overrideSettingsString = new URLSearchParams(
      window.location.search
    ).get(SITE_SETTINGS_OVERRIDE_PARAM_NAME);

    if (isDevEnvironment && overrideSettingsString) {
      try {
        const overrideSettings = JSON.parse(overrideSettingsString);

        nextSettings = mergePrepareNewSettings(nextSettings, overrideSettings);
      } catch {
        console.error(
          'Error parsing override settings',
          overrideSettingsString
        );
      }
    }

    const normalizedSettings = normalizeSettings(nextSettings);
    const validatedSettings = validateSettingsSchema(
      SiteSettingsSchema,
      normalizedSettings
    );

    setState({
      ...validatedSettings.data,
      isSiteSettingsLoaded: true
    });
  }
});

export const settingsActions = makeActions(actionsCreator, useSettingsStore);
