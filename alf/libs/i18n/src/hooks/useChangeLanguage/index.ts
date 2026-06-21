import { useCallback } from 'react';
import { useCookieManagementEnabled } from '@namespace/cms/src/hooks/useCookieManagementEnabled';
import { useOtherSettings } from '@namespace/cms/src/storeSettings';
import { useGetPlatform } from '@namespace/device';
import { i18nActions } from '../../store';

const { SET_LANG_TRANSLATIONS } = i18nActions;

export const useChangeLanguage = () => {
  const otherSettings = useOtherSettings();
  const cookieManagementEnabled = useCookieManagementEnabled();
  const platform = useGetPlatform();
  const { isLoadFallbackTranslations } = otherSettings;

  const setNewLanguage = useCallback(
    async (lang: string) => {
      // language in url is synced in useSyncLangUrlStore hook!
      await SET_LANG_TRANSLATIONS({
        lang,
        cookieManagementEnabled,
        isLoadFallbackTranslations,
        platform
      });
    },
    [cookieManagementEnabled, isLoadFallbackTranslations]
  );

  return [setNewLanguage];
};
