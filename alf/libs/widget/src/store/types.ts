export type BetslipWidgetConfig = {
  distanceToBottomInIframe: number;
  betslipMaxHeight: number | null;
};

export type WidgetState = {
  ssid?: string;
  parentUrl?: string;
  parentHostname?: string;
  token?: string;
  isBetHistoryPage?: boolean;
  linkToCustomStyles?: string;
  widgetInnerHeight?: number;
  betslipWidgetConfig: BetslipWidgetConfig;
  contentHeight: number;
};
