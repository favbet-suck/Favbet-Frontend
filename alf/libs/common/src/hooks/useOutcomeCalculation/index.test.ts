import { renderHook } from '@testing-library/react';
import { useCoefTypeStore } from '@namespace/user/src/storeCoefType';
import { useOutcomeCalculation } from './index';
import { calcCoef } from './utils';

const odd = '2.50';
const oddNum = 2.5;

jest.mock('./utils', () => ({
  calcCoef: jest.fn().mockReturnValue('2.50')
}));

describe('Outcome Calculation', () => {
  it('Check Decimal type for str coef', () => {
    useCoefTypeStore.setState({ coefType: 'decimal' });
    const { result } = renderHook(() => useOutcomeCalculation());
    result.current(odd);
    expect(calcCoef).toHaveBeenCalledWith('decimal', odd);
  });

  it('Check Decimal type for number coef', () => {
    useCoefTypeStore.setState({ coefType: 'decimal' });
    const { result } = renderHook(() => useOutcomeCalculation());
    result.current(oddNum);
    expect(calcCoef).toHaveBeenCalledWith('decimal', odd);
  });

  it('Check American type for str coef', () => {
    useCoefTypeStore.setState({ coefType: 'american' });
    const { result } = renderHook(() => useOutcomeCalculation());
    result.current(odd);
    expect(calcCoef).toHaveBeenCalledWith('american', odd);
  });

  it('Check American type for number coef', () => {
    useCoefTypeStore.setState({ coefType: 'american' });
    const { result } = renderHook(() => useOutcomeCalculation());
    result.current(oddNum);
    expect(calcCoef).toHaveBeenCalledWith('american', odd);
  });

  it('Check HonKong type for str coef', () => {
    useCoefTypeStore.setState({ coefType: 'honkong' });
    const { result } = renderHook(() => useOutcomeCalculation());
    result.current(odd);
    expect(calcCoef).toHaveBeenCalledWith('honkong', odd);
  });

  it('Check HonKong type for number coef', () => {
    useCoefTypeStore.setState({ coefType: 'honkong' });
    const { result } = renderHook(() => useOutcomeCalculation());
    result.current(oddNum);
    expect(calcCoef).toHaveBeenCalledWith('honkong', odd);
  });

  it('Check Fraction type for str coef', () => {
    useCoefTypeStore.setState({ coefType: 'fraction' });
    const { result } = renderHook(() => useOutcomeCalculation());
    result.current(odd);
    expect(calcCoef).toHaveBeenCalledWith('fraction', odd);
  });

  it('Check Fraction type for number coef', () => {
    useCoefTypeStore.setState({ coefType: 'fraction' });
    const { result } = renderHook(() => useOutcomeCalculation());
    result.current(oddNum);
    expect(calcCoef).toHaveBeenCalledWith('fraction', odd);
  });
});
