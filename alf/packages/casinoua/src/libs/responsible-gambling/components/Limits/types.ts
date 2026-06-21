export interface UserLimitPeriod {
  amount: number | string;
  period: number | string;
}

export interface NewLimitData {
  id?: string;
  type?: string;
  isEnabled?: boolean;
  period?: string | number;
  amount?: number | string;
  reason?: string;
  advertising?: boolean;
  activeSince?: string | number;
  active_since?: string | number;
  activeTill?: string | number;
}

export interface UpdatedLimit {
  id: number;
  type: string;
  period: number | string;
  activeTill: string | number;
  activeSince: string | number;
  amount: string | number;
}

export type IFutureLimit = {
  activeSince?: string;
  activeTill: string;
  period?: number | string;
  amount?: number | string;
};

export type ICurrentLimit = {
  period: number | string;
  amount: number | string;
  activeTill: string;
  activeSince: string;
  id: number | string;
};

export type IFutureLimitDefaultValues = {
  period: number | string;
  amount: number | string;
};
