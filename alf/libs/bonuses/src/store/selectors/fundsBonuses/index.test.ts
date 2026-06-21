import { renderHook } from '@testing-library/react';
import {
  crmFundsBonus,
  normalizedBsBonusesData,
  normalizedBsFundsBonus,
  normalizedCrmFundsBonusesData
} from '../../../mocks';
import { useBonusesStore } from '../../store';
import { useFundsBonuses } from './index';

describe('bonuses/selectors/fundsBonuses', () => {
  it(`useFundsBonuses returns list of merged bs funds bonuses and crm funds bonuses`, () => {
    useBonusesStore.setState({
      bsBonuses: normalizedBsBonusesData,
      crmFundsBonuses: normalizedCrmFundsBonusesData
    });
    const { result } = renderHook(() => useFundsBonuses());

    expect(result.current).toEqual([normalizedBsFundsBonus, crmFundsBonus]);
  });
});
