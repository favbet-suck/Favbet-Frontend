import { BetslipWidgetConfig } from '../../store';

export const isBetslipWidgetConfig = (
  data: unknown
): data is BetslipWidgetConfig =>
  typeof data === 'object' &&
  data !== null &&
  'distanceToBottomInIframe' in data &&
  'betslipMaxHeight' in data;
