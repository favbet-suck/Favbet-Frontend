import { renderHook } from '@testing-library/react';
import { useI18n } from '@namespace/i18n';
import {
  normalizedRiskFreeBonus,
  normalizedRiskFreeBonusDetails,
  normalizedRiskFreeBonusesData,
  riskFreeBonus,
  riskFreeBonusDetails
} from '../../../mocks';
import { normalizeRiskFreeBonusDetails } from '../../normalizers';
import { useBonusesStore } from '../../store';
import { useRiskFreeBonus } from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn(),
    f: jest.fn()
  })
}));

jest.mock('../../normalizers', () => ({
  normalizeRiskFreeBonusDetails: jest.fn()
}));

describe('bonuses/selectors/riskFreeBonus', () => {
  beforeEach(() => {
    useBonusesStore.setState({
      riskFreeBonuses: normalizedRiskFreeBonusesData,
      bonusDetails: riskFreeBonusDetails
    });
  });

  it(`useRiskFreeBonus returns normalized risk free bonus
   from the bonuses list in store if there is bonusId in param`, () => {
    (normalizeRiskFreeBonusDetails as jest.Mock).mockReturnValue(
      normalizedRiskFreeBonus
    );

    const expectedBonusId = 6704290;
    const { result } = renderHook(() => useRiskFreeBonus(expectedBonusId));

    expect(result.current).toStrictEqual(normalizedRiskFreeBonus);
    expect(normalizeRiskFreeBonusDetails).toHaveBeenCalledWith({
      bonusData: riskFreeBonus,
      f: useI18n().f,
      t: useI18n().t
    });
  });

  it(`useRiskFreeBonus returns normalized risk free bonus
   from the bonusDetails in store if there is no bonusId in param`, () => {
    (normalizeRiskFreeBonusDetails as jest.Mock).mockReturnValue(
      normalizedRiskFreeBonusDetails
    );

    const { result } = renderHook(() => useRiskFreeBonus());

    expect(result.current).toStrictEqual(normalizedRiskFreeBonusDetails);
    expect(normalizeRiskFreeBonusDetails).toHaveBeenCalledWith({
      bonusData: riskFreeBonusDetails,
      f: useI18n().f,
      t: useI18n().t
    });
  });
});
