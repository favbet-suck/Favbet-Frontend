import {
  COOKIES_KEYS,
  detectBrowser,
  getCookie,
  isPWA
} from '@namespace/helpers';

type WinFlutter = Window & { flutter_inappwebview?: unknown };

type AccessType = 'PWA' | 'App' | 'Browser';
type DeviceType = 'iOS' | 'Android' | 'Desktop' | 'Other';
type OSName = 'iOS' | 'Android' | 'macOS' | 'Windows' | 'Linux' | 'Other';

const getAccessType = (): AccessType => {
  if (isPWA()) {
    return 'PWA';
  }

  if (typeof (window as WinFlutter).flutter_inappwebview !== 'undefined') {
    // discussed with a.vashulenko@favbet.tech, flutter_inappwebview is a workaround for flutter webview
    return 'App';
  }

  return 'Browser';
};

const isIOSiPadDesktopUA = (nav: Navigator) =>
  // iPadOS 13+ masks under Mac, but has touch
  nav.platform === 'MacIntel' && nav.maxTouchPoints > 1;

const detectOS = (
  nav: Navigator
): { osName: OSName; osVersion: string; deviceType: DeviceType } => {
  const ua = nav.userAgent || '';

  if (/iPad|iPhone|iPod/i.test(ua) || isIOSiPadDesktopUA(nav)) {
    const m = ua.match(/OS (\d+)[._](\d+)(?:[._](\d+))?/i);
    const ver = m ? [m[1], m[2], m[3]].filter(Boolean).join('.') : 'unknown';

    return { osName: 'iOS', osVersion: ver, deviceType: 'iOS' };
  }

  if (/Android/i.test(ua)) {
    const m = ua.match(/Android (\d+(?:\.\d+)?)/i);
    const ver = m?.[1] ?? 'unknown';

    return { osName: 'Android', osVersion: ver, deviceType: 'Android' };
  }

  if (/Windows NT/i.test(ua)) {
    const m = ua.match(/Windows NT (\d+(?:\.\d+)?)/i);
    const nt = m?.[1] ?? '10.0';
    const major = nt.split('.')[0];

    return { osName: 'Windows', osVersion: major, deviceType: 'Desktop' };
  }

  if (/Mac OS X/i.test(ua)) {
    const m = ua.match(/Mac OS X (\d+[_\.]\d+[_\.]?\d*)/i);
    const ver = m ? m[1].replace(/_/g, '.') : 'unknown';

    return { osName: 'macOS', osVersion: ver, deviceType: 'Desktop' };
  }

  if (/Linux/i.test(ua)) {
    return { osName: 'Linux', osVersion: 'unknown', deviceType: 'Desktop' };
  }

  return { osName: 'Other', osVersion: 'unknown', deviceType: 'Other' };
};

export const collectDeviceInfo = () => {
  const accessType = getAccessType();
  const { osName, osVersion, deviceType } = detectOS(navigator);
  const browserName = accessType === 'App' ? 'Other' : detectBrowser();

  return {
    deviceType: deviceType.toLocaleLowerCase(),
    access_type: accessType.toLocaleLowerCase(),
    session_id:
      getCookie<string | 'unknown'>(
        COOKIES_KEYS.PHPSESSID,
        'unknown'
      )?.toLocaleLowerCase() || 'unknown',
    browser_name: browserName.toLocaleLowerCase(),
    os_name: osName.toLocaleLowerCase(),
    os_version: osVersion,
    timestamp: Date.now(),
    user_agent: navigator.userAgent || 'unknown',
    source_app:
      !window.PROJECT_NAME || window.PROJECT_NAME === 'undefined'
        ? 'unknown'
        : window.PROJECT_NAME
  };
};
