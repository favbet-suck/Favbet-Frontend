import { BET_RESULT_STATUS, BITMASK } from '../../constants';

type TranslateFn = (key: string) => string;

type BetsMaskResult = {
  riskFree?: boolean;
  cardResult?: string;
  cardResultText?: string;
};

export const checkBetsMask = (
  value: number,
  cardResult: string | undefined,
  translate: TranslateFn,
  riskFree?: boolean
): BetsMaskResult => {
  if (
    // eslint-disable-next-line
    (value & BITMASK[BET_RESULT_STATUS.CASHOUT]) ===
    BITMASK[BET_RESULT_STATUS.CASHOUT]
  ) {
    return {
      cardResult: BET_RESULT_STATUS.CASHOUT,
      cardResultText: translate(
        `bets.betsSport.status.${BET_RESULT_STATUS.CASHOUT}`
      )
    };
  }
  if (
    // eslint-disable-next-line
    (value & BITMASK[BET_RESULT_STATUS.RISK_FREE]) ===
    BITMASK[BET_RESULT_STATUS.RISK_FREE]
  ) {
    return {
      riskFree: true
    };
  }

  return {
    riskFree,
    cardResult,
    cardResultText: translate(`bets.betsSport.status.${cardResult}`)
  };
};
