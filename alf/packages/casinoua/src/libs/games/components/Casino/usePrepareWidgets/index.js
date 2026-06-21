import { useMemo } from 'react';
import { WIDGET_TYPES } from '@namespace/games';
import { SECTION_TYPES } from '../../../constants';

const widgetFormatter = (widget, dataForWidgets = {}) => {
  const { preparedJackpots } = dataForWidgets;

  if (widget.type === WIDGET_TYPES.JACKPOT_CAROUSEL) {
    return {
      ...widget,
      type: SECTION_TYPES.JACKPOT_CAROUSEL,
      id: SECTION_TYPES.JACKPOT_CAROUSEL,
      preparedJackpots
    };
  }

  return widget;
};

export const usePrepareWidgets = (widgetsList = [], dataForWidgets = {}) => {
  return useMemo(
    () => widgetsList.map((widget) => widgetFormatter(widget, dataForWidgets)),
    [widgetsList, dataForWidgets]
  );
};
