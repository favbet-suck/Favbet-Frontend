import { renderHook } from '@testing-library/react';
import { bsActiveBonus } from '../../../mocks';
import { useBonusesStore } from '../../store';
import { useIsBsWagerBonusActive } from './index';

describe('bonuses/selectors/isBsWagerBonusActive', () => {
  it(`useIsBsWagerBonusActive returns true if there is active wager`, () => {
    useBonusesStore.setState({
      bsWagerBonus: bsActiveBonus
    });
    const { result } = renderHook(() => useIsBsWagerBonusActive());

    expect(result.current).toStrictEqual(true);
  });

  it(`useActiveBsWithdrawBonus returns false if there is no active wager`, () => {
    useBonusesStore.setState({
      bsWagerBonus: {}
    });
    const { result } = renderHook(() => useIsBsWagerBonusActive());

    expect(result.current).toStrictEqual(false);
  });
});
