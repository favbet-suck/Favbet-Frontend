import { type BaseStore, makeActions } from '@namespace/helpers-store';
import { useWidgetStore } from './store';
import { BetslipWidgetConfig, WidgetState } from './types';

export const widgetActionsCreator = ({ setState }: BaseStore<WidgetState>) => {
  return {
    SET_SSID: (payload: string) => {
      setState({ ssid: payload });
    },
    SET_BETSLIP_WIDGET_CONFIG: (payload: BetslipWidgetConfig) => {
      setState({ betslipWidgetConfig: payload });
    },
    SET_CONTENT_HEIGHT: (payload: number) => {
      setState({ contentHeight: payload });
    }
  };
};

export const widgetActions = makeActions(widgetActionsCreator, useWidgetStore);
