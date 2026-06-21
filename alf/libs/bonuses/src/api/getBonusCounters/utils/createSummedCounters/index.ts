import {
  ACCOUNTING_BONUS_TYPES,
  BONUS_STATE_TYPES,
  BONUS_SYSTEM_BONUS_TYPE,
  OTHER_BONUS_TYPES
} from '../../../../constants';

const digitsSum = (values: number[]) =>
  values.reduce<number>((acc, i) => acc + (i || 0), 0);

export const createSummedCounters = (
  counters: Record<string, number>,
  types: string[]
) => {
  const accountingAndOtherBonusesCount = digitsSum([
    counters[BONUS_STATE_TYPES[ACCOUNTING_BONUS_TYPES.ALL]],
    counters[BONUS_STATE_TYPES[OTHER_BONUS_TYPES.JACKPOT_WINS]],
    counters[BONUS_STATE_TYPES[BONUS_SYSTEM_BONUS_TYPE]]
  ]);

  const fundsBonusesCount = digitsSum([
    counters[BONUS_STATE_TYPES[ACCOUNTING_BONUS_TYPES.REAL_MONEY]],
    counters[BONUS_STATE_TYPES[BONUS_SYSTEM_BONUS_TYPE]]
  ]);

  const allTypesBonusesAndJackpotsCount = digitsSum([
    counters[BONUS_STATE_TYPES[OTHER_BONUS_TYPES.ALL_TYPES_BONUSES]],
    counters[BONUS_STATE_TYPES[OTHER_BONUS_TYPES.JACKPOT_WINS]]
  ]);

  return {
    ...counters,
    ...(types.includes(BONUS_SYSTEM_BONUS_TYPE) && {
      [BONUS_STATE_TYPES[ACCOUNTING_BONUS_TYPES.REAL_MONEY]]: fundsBonusesCount
    }),
    [BONUS_STATE_TYPES[OTHER_BONUS_TYPES.ACCOUNTING_AND_OTHER_BONUSES]]:
      accountingAndOtherBonusesCount,
    ...(types.includes(OTHER_BONUS_TYPES.ALL_TYPES_BONUSES) && {
      [BONUS_STATE_TYPES[OTHER_BONUS_TYPES.ALL_TYPES_BONUSES_AND_JACKPOTS]]:
        allTypesBonusesAndJackpotsCount,
      [BONUS_STATE_TYPES[OTHER_BONUS_TYPES.ALL_TYPES_BONUSES]]:
        counters[BONUS_STATE_TYPES[OTHER_BONUS_TYPES.ALL_TYPES_BONUSES]]
    })
  };
};
