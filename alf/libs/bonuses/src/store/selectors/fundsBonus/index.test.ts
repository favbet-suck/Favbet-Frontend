import { renderHook } from '@testing-library/react';
import { useI18n } from '@namespace/i18n';
import { useUserStore } from '@namespace/user/src/store';
import {
  crmFundsBonus,
  crmFundsBonusDetails,
  normalizedCrmFundsBonus,
  normalizedCrmFundsBonusDetails,
  normalizedCrmFundsBonusesData,
  userData,
  userStoreData
} from '../../../mocks';
import { normalizeFundsBonusDetails } from '../../normalizers';
import { useBonusesStore } from '../../store';
import { useFundsBonus } from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn(),
    f: jest.fn()
  })
}));

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest
    .fn()
    .mockReturnValue({ bonuses: { isShowServices: true } })
}));

jest.mock('../../normalizers', () => ({
  normalizeFundsBonusDetails: jest.fn()
}));

describe('bonuses/selectors/fundsBonus', () => {
  beforeEach(() => {
    useUserStore.setState(userStoreData);

    useBonusesStore.setState({
      crmFundsBonuses: normalizedCrmFundsBonusesData,
      bonusDetails: crmFundsBonusDetails
    });
  });

  it(`useFundsBonus returns normalized funds bonus
   from the bonuses list in store if there is bonusId in param`, () => {
    (normalizeFundsBonusDetails as jest.Mock).mockReturnValue(
      normalizedCrmFundsBonus
    );
    const expectedBonusId = 8778755;
    const { result } = renderHook(() => useFundsBonus(expectedBonusId));

    expect(result.current).toStrictEqual(normalizedCrmFundsBonus);
    expect(normalizeFundsBonusDetails).toHaveBeenCalledWith({
      bonusData: crmFundsBonus,
      userData,
      f: useI18n().f,
      t: useI18n().t,
      isShowServices: true
    });
  });

  it(`useFundsBonus returns normalized funds bonus
   from the bonusDetails in store if there is no bonusId in param`, () => {
    (normalizeFundsBonusDetails as jest.Mock).mockReturnValue(
      normalizedCrmFundsBonusDetails
    );

    const { result } = renderHook(() => useFundsBonus());

    expect(result.current).toStrictEqual(normalizedCrmFundsBonusDetails);
    expect(normalizeFundsBonusDetails).toHaveBeenCalledWith({
      bonusData: crmFundsBonusDetails,
      userData,
      f: useI18n().f,
      t: useI18n().t,
      isShowServices: true
    });
  });
});
