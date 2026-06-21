import { renderHook } from '@testing-library/react';
import { useGetCurrencySymbol } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { useUserStore } from '@namespace/user/src/store';
import {
  freeSpinBonus,
  freeSpinBonusDetails,
  normalizedFreeSpinBonus,
  normalizedFreeSpinBonusDetails,
  normalizedFreeSpinBonusesData,
  userData,
  userStoreData
} from '../../../mocks';
import { normalizeFreeSpinBonusDetails } from '../../normalizers';
import { useBonusesStore } from '../../store';
import { useFreeSpinBonus } from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn(),
    f: jest.fn()
  })
}));

jest.mock('@namespace/common', () => ({
  useGetCurrencySymbol: jest.fn()
}));

jest.mock('../../normalizers', () => ({
  normalizeFreeSpinBonusDetails: jest.fn()
}));

const getCurrencySymbol = jest.fn();

describe('bonuses/selectors/freeSpinBonus', () => {
  beforeEach(() => {
    useUserStore.setState(userStoreData);

    useBonusesStore.setState({
      freeSpinBonuses: normalizedFreeSpinBonusesData,
      bonusDetails: freeSpinBonusDetails
    });

    useGetCurrencySymbol.mockReturnValue(getCurrencySymbol);
  });

  it(`useFreeSpinBonus returns normalized freeSpin bonus
   from the bonuses list in store if there is bonusId in param`, () => {
    (normalizeFreeSpinBonusDetails as jest.Mock).mockReturnValue(
      normalizedFreeSpinBonus
    );
    const expectedBonusId = 10476238;
    const { result } = renderHook(() => useFreeSpinBonus(expectedBonusId));

    expect(result.current).toStrictEqual(normalizedFreeSpinBonus);
    expect(normalizeFreeSpinBonusDetails).toHaveBeenCalledWith({
      bonusData: freeSpinBonus,
      userData,
      f: useI18n().f,
      t: useI18n().t,
      getCurrencySymbol
    });
  });

  it(`useFreeSpinBonus returns normalized freeSpin bonus
   from the bonusDetails in store if there is no bonusId in param`, () => {
    (normalizeFreeSpinBonusDetails as jest.Mock).mockReturnValue(
      normalizedFreeSpinBonusDetails
    );

    const { result } = renderHook(() => useFreeSpinBonus());

    expect(result.current).toStrictEqual(normalizedFreeSpinBonusDetails);
    expect(normalizeFreeSpinBonusDetails).toHaveBeenCalledWith({
      bonusData: freeSpinBonusDetails,
      userData,
      f: useI18n().f,
      t: useI18n().t,
      getCurrencySymbol
    });
  });
});
