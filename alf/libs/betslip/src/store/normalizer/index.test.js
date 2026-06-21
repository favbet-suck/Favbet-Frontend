import { initialBetslipState } from '../constants';
import { betslipData, betslipDataNormalized } from '../mock';
import normalize from '.';

describe('betslip/normalize', () => {
  it('should normalize bet add', () => {
    const result = normalize(
      { ...initialBetslipState, ...betslipDataNormalized.pushSecond },
      betslipData.pushThird
    );
    expect(result).toEqual(betslipDataNormalized.pushThird);
  });

  it('should normalize change of type', () => {
    const result = normalize(
      { ...initialBetslipState, ...betslipDataNormalized.pushThird },
      betslipData.selectComplexSystemType
    );
    expect(result).toEqual(betslipDataNormalized.selectComplexSystemType);
  });

  it('should normalize selection of variants', () => {
    const result = normalize(
      {
        ...initialBetslipState,
        ...betslipDataNormalized.selectComplexSystemType
      },
      betslipData.selectVariants
    );
    expect(result).toEqual(betslipDataNormalized.selectVariants);
  });
});
