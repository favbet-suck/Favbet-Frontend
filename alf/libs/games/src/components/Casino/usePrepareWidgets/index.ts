import { useMemo } from 'react';
import { SECTION_TYPES, WIDGET_TYPES } from '../../../constants';
import type { Widget } from '../../../types/widgets';

type DataForWidgets = {
  preparedJackpots?: Array<{ id: string | number }>;
};

type PreparedJackpotCarousel = {
  type: typeof SECTION_TYPES.JACKPOT_CAROUSEL;
  id: string;
  preparedJackpots?: Array<{ id: string | number }>;
  numberOfCategoriesBefore: number;
};

type PreparedWidget = Widget | PreparedJackpotCarousel;

const widgetFormatter = (
  widget: Widget,
  dataForWidgets: DataForWidgets = {}
): PreparedWidget => {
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

export const usePrepareWidgets = (
  widgetsList: Widget[] = [],
  dataForWidgets: DataForWidgets = {}
): PreparedWidget[] => {
  return useMemo(
    () => widgetsList.map((widget) => widgetFormatter(widget, dataForWidgets)),
    [widgetsList, dataForWidgets]
  );
};
