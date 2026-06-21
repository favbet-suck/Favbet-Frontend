import { useEffect } from 'react';
import { COOKIES_KEYS, getCookie } from '@namespace/helpers';
import { useColorScheme } from '@namespace/themes';
import { IS_WIDGET } from '@namespace/widget';
import { NATIVE_DEVICE_TYPE } from '../../constants';
import { nativeAppActions } from '../../store/actions';
import { useNativeAppsLinks } from '../useNativeAppsLinks';
import usePrompt from '../usePrompt';

interface NativeAppData {
  header?: boolean;
  footer?: boolean;
  popup?: boolean;
  pageBack?: boolean;
  type?: string;
  theme: 'dark' | 'light' | 'auto';
}

export const useNativeApp = () => {
  const { SET_IS_NATIVE_APP, SET_NATIVE_APP_CONFIG, SET_IS_NATIVE_APP_LOADED } =
    nativeAppActions;
  const { setColorScheme } = useColorScheme();

  useEffect(() => {
    if (!IS_WIDGET) {
      const nativeAppData = getCookie(COOKIES_KEYS.NATIVE_APP) as string | null;
      SET_IS_NATIVE_APP(Boolean(nativeAppData));

      try {
        const data: NativeAppData | null = nativeAppData
          ? JSON.parse(nativeAppData)
          : null;

        if (data) {
          const { header, footer, popup, pageBack, ...rest } = data;
          SET_NATIVE_APP_CONFIG({
            headerVisibility: header ?? false,
            footerVisibility: footer ?? false,
            popupVisibility: popup ?? false,
            pageBackVisibility: pageBack ?? false,
            isIos: data.type === NATIVE_DEVICE_TYPE.IOS,
            isAndroid: data.type === NATIVE_DEVICE_TYPE.ANDROID,
            ...rest
          });

          if (data.theme) {
            setTimeout(() => setColorScheme(data.theme), 1);
          }
        }
      } catch (e) {
        console.error(e);
      }
      SET_IS_NATIVE_APP_LOADED();
    }
  }, []);

  useNativeAppsLinks();
  usePrompt();
};
