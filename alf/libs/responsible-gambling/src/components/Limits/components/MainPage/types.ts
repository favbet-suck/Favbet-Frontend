export interface IFutureLimit {
  activeSince?: string;
  activeTill: string;
  period?: number | string;
  amount?: number | string;
}
export interface ICurrentLimit {
  period: number | string;
  amount: number | string;
  availableAmount: number | string;
  activeTill: string;
  activeSince: string;
  id: number | string;
  periodEndDt: string | number;
}
export interface IFutureLimitDefaultValues {
  period: number | string;
  amount: number | string;
}
