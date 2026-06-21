import { renderHook } from '@testing-library/react';
import {
  bsActiveBonus,
  crmWagerBonus1,
  crmWagerBonus2,
  normalizedBsActiveBonus
} from '../../../mocks';
import { normalizeBonusSystemWager } from '../../normalizers';
import { useBonusesStore } from '../../store';
import { useWagerBonuses } from './index';

jest.mock('../../normalizers', () => ({
  normalizeBonusSystemWager: jest.fn()
}));

describe('useWagerBonuses', () => {
  it(`useWagerBonuses returns list of crmWagerBonuses list if there is no bsWagerBonus`, () => {
    useBonusesStore.setState({
      crmWagerBonuses: [crmWagerBonus1],
      bsWagerBonus: {}
    });
    const { result } = renderHook(() => useWagerBonuses());

    expect(result.current).toStrictEqual([crmWagerBonus1]);
  });

  it(`useWagerBonuses returns list with bsWagerBonus on the top of crmWagerBonuses`, () => {
    (normalizeBonusSystemWager as jest.Mock).mockReturnValue(
      normalizedBsActiveBonus
    );
    useBonusesStore.setState({
      crmWagerBonuses: [crmWagerBonus1],
      bsWagerBonus: bsActiveBonus
    });
    const { result } = renderHook(() => useWagerBonuses());

    expect(normalizeBonusSystemWager).toHaveBeenCalledWith(bsActiveBonus);
    expect(result.current).toStrictEqual([
      normalizedBsActiveBonus,
      crmWagerBonus1
    ]);
  });

  it(`useWagerBonuses should sort bonuses by lastUpdate field(last updated should be on top)`, () => {
    useBonusesStore.setState({
      crmWagerBonuses: [crmWagerBonus1, crmWagerBonus2]
    });
    const { result } = renderHook(() => useWagerBonuses());

    expect(result.current).toStrictEqual([crmWagerBonus2, crmWagerBonus1]);
  });
});
