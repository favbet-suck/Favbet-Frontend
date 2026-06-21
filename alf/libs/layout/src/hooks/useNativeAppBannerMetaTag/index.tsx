import { isEmpty } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useMatchPath } from '@namespace/router';

export const useNativeAppBannerMetaTag = () => {
  const { isIOS } = useDeviceStore();
  const { appIdCode, nativeAppBannerPages } = useOtherSettings();
  const hasMatch = !isEmpty(
    useMatchPath(nativeAppBannerPages, { isReturnFullMatch: true })
  );

  if (isIOS && appIdCode && hasMatch) {
    return { name: 'apple-itunes-app', content: `app-id=${appIdCode}` };
  }

  return null;
};
