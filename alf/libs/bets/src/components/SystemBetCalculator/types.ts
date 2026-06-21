export type EventOdd = {
  index: number;
  key: number;
  coef: number | string;
  winning: boolean;
  valid?: boolean;
};

export type EventOddsChange = {
  index: number;
  coef?: number | string;
  winning?: boolean;
};

export type SystemSizeAndStake = {
  systemX: number;
  systemY: number;
  amount: number | string;
};

export type SystemMatrixRowItem = {
  coef?: number | string;
  winning?: boolean;
  key?: number | string;
  index?: number;
};

export type SystemMatrixEntry = {
  row: Array<SystemMatrixRowItem | 0>;
  coefficient: number;
  winAmount: number;
};
