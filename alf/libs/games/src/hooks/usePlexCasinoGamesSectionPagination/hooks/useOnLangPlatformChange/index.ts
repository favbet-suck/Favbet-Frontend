import { useGetPlatform } from '@namespace/device';
import { useDidUpdateEffect } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';

export const useOnLangPlatformChange = (callback: () => void) => {
  const platform = useGetPlatform();
  const { language } = useI18n();

  useDidUpdateEffect(() => {
    callback();
  }, [platform, language]);
};
