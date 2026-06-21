import { renderHook } from '@testing-library/react';
import {
  crmFundsBonus,
  normalizedBsBonusesData,
  normalizedBsFundsBonus,
  normalizedCrmFundsBonusesData
} from '../../../mocks';
import { useBonusesStore } from '../../store';
import { useFundsBonusesHistory } from './index';

describe('bonuses/selectors/fundsBonusesHistory', () => {
  it(`useFundsBonuses returns list of merged bs funds bonuses and crm funds bonuses`, () => {
    useBonusesStore.setState({
      bsBonusesHistory: normalizedBsBonusesData,
      crmFundsBonusesHistory: normalizedCrmFundsBonusesData
    });
    const { result } = renderHook(() => useFundsBonusesHistory());

    expect(result.current).toEqual([normalizedBsFundsBonus, crmFundsBonus]);
  });
});
