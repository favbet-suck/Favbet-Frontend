import UAParser from 'ua-parser-js';
import { isPWA } from '@namespace/helpers';
import { FORM_FACTORS_MAP } from '../../constants';

export type DeviceInfoOptions = {
  access_type: string;
  browser_name: string;
  device_type: string;
  os_name: string;
  os_version: string;
};

export const getDeviceInfoOptions = (userAgent?: string): DeviceInfoOptions => {
  const parser = new UAParser(userAgent || navigator.userAgent);

  const { browser, device, os } = parser.getResult();

  return {
    access_type: isPWA() ? 'pwa' : 'browser',
    browser_name: (browser.name || '').toLowerCase(),
    // UAParser returns undefined for device.type on desktop/laptop devices
    // When undefined, treat as desktop, otherwise use the detected type
    device_type: device.type || FORM_FACTORS_MAP.DESKTOP.toLowerCase(),
    os_name: (os.name || '').toLowerCase(),
    os_version: os.version || ''
  };
};
