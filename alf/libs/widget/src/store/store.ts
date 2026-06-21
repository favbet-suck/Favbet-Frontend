import { isEmpty } from 'lodash-es';
import { getCookie } from '@namespace/helpers';
import { createHookStore, STORE_NAMES } from '@namespace/helpers-store';
import { IS_WIDGET } from '../constants';
import { WidgetState } from './types';

const getWidgetInitParams = (): Partial<WidgetState> => {
  let params: Partial<WidgetState> = {};

  if (!IS_WIDGET) {
    return params;
  }

  try {
    const urlParams = new URLSearchParams(window.location.search);
    const widgetParam = urlParams.get('widget');
    if (widgetParam) {
      params = JSON.parse(widgetParam) as Partial<WidgetState>;
    }
    if (isEmpty(params)) {
      const ssid = getCookie('PHPSESSID', null);
      if (ssid) {
        params = { ssid };
      }
    }
  } catch (e) {
    console.warn(e);
  }

  return params;
};

export const initialState: WidgetState = {
  ...getWidgetInitParams(),
  betslipWidgetConfig: {
    distanceToBottomInIframe: 0,
    betslipMaxHeight: null
  },
  contentHeight: 0
};

export const useWidgetStore = createHookStore(STORE_NAMES.WIDGET, initialState);
