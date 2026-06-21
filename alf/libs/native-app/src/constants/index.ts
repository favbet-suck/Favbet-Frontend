import { BROWSER_TYPES } from '@namespace/helpers';

export const NATIVE_DEVICE_TYPE = {
  IOS: 'ios',
  ANDROID: 'android'
} as const;

export const NATIVE_POST_MESSAGE_TYPE = {
  ROUTE: 'route'
} as const;

export const VIDEO_SRC_MAP = {
  iOS: {
    [BROWSER_TYPES.Chrome]: '/videos/pwa/instructions-ios-chrome.mp4',
    default: '/videos/pwa/instructions-ios.mp4'
  },
  Android: '/videos/pwa/instructions-android.mp4'
} as const;
