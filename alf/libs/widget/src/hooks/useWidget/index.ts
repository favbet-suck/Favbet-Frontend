import { useCallback, useEffect } from 'react';
import { betslipActions } from '@namespace/betslip/src/store';
import { useChangeLanguage } from '@namespace/i18n';
import { CLIENT_TYPES, IS_WIDGET, LISTENER_EVENTS } from '../../constants';
import { widgetActions } from '../../store';
import { isBetslipWidgetConfig } from '../../utils/isBetslipWidgetConfig';
import { useListenChangeUrl } from '../useListenChangeUrl';
import { useSetCustomCss } from '../useSetCustomCss';
import { useWidgetResizeObserver } from '../useWidgetResizeObserver';

const { SET_BETSLIP_WIDGET_CONFIG } = widgetActions;
const { SET_STORE_AMOUNT, SET_BETSLIP_OPEN } = betslipActions;

type WidgetMessageData = {
  client: string;
  event: string;
  data: string | number;
};

export const useWidget = (): void => {
  const [setNewLanguage] = useChangeLanguage();
  useWidgetResizeObserver(document.getElementById('root'));
  useListenChangeUrl();
  useSetCustomCss();
  const { location } = window;

  const changeLanguage = useCallback(
    async (newLanguage: string) => {
      await setNewLanguage(newLanguage);
    },
    [setNewLanguage]
  );

  const receiveMessage = useCallback(
    (event: MessageEvent<WidgetMessageData>) => {
      if (event.data.client === CLIENT_TYPES.PARENT_WIDGET) {
        const dataEvent = event.data.event;
        const { data } = event.data;

        if (
          dataEvent === LISTENER_EVENTS.SET_LANG &&
          typeof data === 'string'
        ) {
          changeLanguage(data);
        } else if (
          dataEvent === LISTENER_EVENTS.BETSLIP_WIDGET_CONFIG &&
          isBetslipWidgetConfig(data)
        ) {
          SET_BETSLIP_WIDGET_CONFIG(data);
        } else if (dataEvent === LISTENER_EVENTS.CLICK_ON_BETSLIP_INFO_BOX) {
          SET_BETSLIP_OPEN(true);
        } else if (dataEvent === LISTENER_EVENTS.ENTERED_STAKE) {
          SET_STORE_AMOUNT(Number(data));
        } else {
          console.log(event.data);
        }
      }
      return null;
    },
    [changeLanguage, location]
  );

  useEffect(() => {
    if (IS_WIDGET) {
      window.addEventListener('message', receiveMessage);
      return () => {
        window.removeEventListener('message', receiveMessage);
      };
    }
    return undefined;
  }, [receiveMessage]);
};
