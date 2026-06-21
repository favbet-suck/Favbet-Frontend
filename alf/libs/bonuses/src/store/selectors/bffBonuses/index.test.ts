import { renderHook } from '@testing-library/react';
import {
  crmFundsBonus,
  normalizedAllTypesBonusesData,
  normalizedAllTypesBonusesHistoryData,
  normalizedBsFundsBonus,
  riskFreeBonus
} from '../../../mocks';
import { useBonusesStore } from '../../store';
import { useBffBonusesData } from './index';

describe('bonuses/selectors/bffBonuses', () => {
  it(`useBffBonusesData returns list of merged bffBonuses and bffBonusesHistory fields`, () => {
    useBonusesStore.setState({
      bffBonuses: normalizedAllTypesBonusesData,
      bffBonusesHistory: normalizedAllTypesBonusesHistoryData
    });
    const { result } = renderHook(() => useBffBonusesData());

    expect(result.current).toEqual({
      12: normalizedBsFundsBonus,
      8778755: crmFundsBonus,
      6704290: riskFreeBonus
    });
  });
});
