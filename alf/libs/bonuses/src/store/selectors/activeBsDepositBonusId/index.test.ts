import { renderHook } from '@testing-library/react';
import { bsActiveDepositBonus } from '../../../mocks';
import { useBonusesStore } from '../../store';
import { useActiveBsDepositBonusId } from './index';

describe('bonuses/selectors/activeBsDepositBonusId', () => {
  it(`useActiveBsDepositBonusId returns id of active deposit 
   bonus if isSelectedDeposit field is true`, () => {
    useBonusesStore.setState({
      bsDepositBonuses: [bsActiveDepositBonus]
    });
    const { result } = renderHook(() => useActiveBsDepositBonusId());

    expect(result.current).toEqual(12);
  });

  it(`useActiveBsDepositBonusId returns null if isSelectedDeposit 
   of bonus field is false`, () => {
    useBonusesStore.setState({
      bsDepositBonuses: [
        {
          ...bsActiveDepositBonus,
          isSelectedDeposit: false
        }
      ]
    });
    const { result } = renderHook(() => useActiveBsDepositBonusId());

    expect(result.current).toEqual(null);
  });
});
