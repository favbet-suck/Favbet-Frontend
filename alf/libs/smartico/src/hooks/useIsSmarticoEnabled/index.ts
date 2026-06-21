import { useMemo } from 'react';
import { useOtherSettings } from '@namespace/cms';
import { getLocalStorageValue, LOCAL_STORAGE_KEYS } from '@namespace/helpers';
import { useNativeAppStore } from '@namespace/native-app';
import { useIsLoggedIn } from '@namespace/user/src/store';

export const useIsSmarticoEnabled = (): {
  isSmarticoActive: boolean;
  isSmarticoEnabledInConfiguration: boolean;
} => {
  const isLoggedIn = useIsLoggedIn();
  const { smarticoWidgetSettings = {} } = useOtherSettings();
  const {
    isSmarticoEnabled,
    isSmarticoEnabledForTesters,
    isSmarticoEnabledUnderLocalStorageFlag
  } = smarticoWidgetSettings;

  const { isNativeApp, nativeAppConfig, isNativeAppConfigLoaded } =
    useNativeAppStore();

  const { smartico: nativeSmarticoConfig } = nativeAppConfig;
  const { enable = false } = nativeSmarticoConfig || {};

  return useMemo(() => {
    const isPrevEnv = window.location.host.includes('prev');
    const isSmarticoEnabledInConfiguration =
      isSmarticoEnabled ||
      (isSmarticoEnabledForTesters && isPrevEnv) ||
      (isSmarticoEnabledUnderLocalStorageFlag &&
        Boolean(getLocalStorageValue(LOCAL_STORAGE_KEYS.TEST_SMARTICO_KEY)));

    return {
      isSmarticoActive:
        isLoggedIn &&
        isSmarticoEnabledInConfiguration &&
        isNativeAppConfigLoaded &&
        (!isNativeApp || enable),
      isSmarticoEnabledInConfiguration
    };
  }, [
    isLoggedIn,
    isSmarticoEnabled,
    isSmarticoEnabledForTesters,
    isSmarticoEnabledUnderLocalStorageFlag,
    isNativeAppConfigLoaded,
    isNativeApp,
    enable
  ]);
};
