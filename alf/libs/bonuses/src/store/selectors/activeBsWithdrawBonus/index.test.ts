import { renderHook } from '@testing-library/react';
import { bsActiveWithdrawBonus } from '../../../mocks';
import { useBonusesStore } from '../../store';
import { useActiveBsWithdrawBonus } from './index';

describe('bonuses/selectors/activeBsWithdrawBonus', () => {
  it(`useActiveBsWithdrawBonus returns first active bonus from bsWithdrawBonuses list`, () => {
    useBonusesStore.setState({
      bsWithdrawBonuses: [bsActiveWithdrawBonus]
    });
    const { result } = renderHook(() => useActiveBsWithdrawBonus());

    expect(result.current).toStrictEqual(bsActiveWithdrawBonus);
  });
});
