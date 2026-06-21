import { BET_RESULT_STATUS, BET_TYPES } from '../../constants';
import { formatBets } from './index';

jest.mock('@namespace/i18n', () => ({
  DATE_FORMATS_TYPES: {}
}));

describe('libs/bets/formatBets', () => {
  it('passing required data only', () => {
    const mockTanslateFnResult = 'translate-test-result';
    const mockFormatDateFnResult = 'formatdate-test-result';
    const mockTanslateFn: (key: string) => string = () => mockTanslateFnResult;
    const mockFormatDateFn: (date: number, format: string) => string = () =>
      mockFormatDateFnResult;

    const data = [
      {
        cardId: 1,
        cardDt: 1,
        cardcontainerCcType: BET_TYPES.SINGLE,
        cardResult: BET_RESULT_STATUS.CASHOUT,
        cardSumIn: undefined,
        cardSumOut: '11.00',
        cardCurrency: undefined,
        secondChanceCandidate: true,
        listOfVariants: undefined,
        flags: 1,
        extra: {
          taxSumOut: 0
        }
      }
    ];
    const result = formatBets(data, mockTanslateFn, mockFormatDateFn);
    const expected = [
      {
        cardId: 1,
        cardDt: 1,
        cardcontainerCcType: BET_TYPES.SINGLE,
        cardResult: BET_RESULT_STATUS.CASHOUT,
        cardCurrency: undefined,
        secondChanceCandidate: true,
        flags: 1,
        listOfVariants: undefined,
        cardSumIn: '\u2014',
        cardSumOut: '11.00 undefined',
        cardType: mockTanslateFnResult,
        cardDate: mockFormatDateFnResult,
        cardResultText: mockTanslateFnResult,
        riskFree: undefined,
        payout: '11.00',
        extra: {
          taxSumOut: 0
        }
      }
    ];

    expect(result).toStrictEqual(expected);
  });
});
