import { renderHook } from '@testing-library/react';
import { useI18n } from '@namespace/i18n';
import { BONUS_SLIDER_BONUS_TYPES, PWS_BONUS_TYPE } from '../../constants';
import { bsFundsBonus, crmFundsBonus, freeSpinBonus } from '../../mocks';
import { useDepositBonusCardContent } from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn()
}));

describe('useDepositBonusCardContent', () => {
  const mockT = jest.fn((key, arg) => (arg ? `${key} ${arg}` : key));
  const userCurrency = 'USD';

  beforeEach(() => {
    jest.clearAllMocks();

    (useI18n as jest.Mock).mockReturnValue({
      t: mockT,
      c: {
        formatCurrencySymbol: (currency: string) => currency
      }
    });
  });

  it('should return correct values for BS bonus', () => {
    const bsBonus = {
      ...bsFundsBonus,
      isBsBonus: true,
      type: BONUS_SLIDER_BONUS_TYPES.BONUS_SYSTEM,
      bonusModelId: 123,
      imageColorAccent: 'accent20',
      fullBonusTitle: 'bonus'
    };

    const { result } = renderHook(() =>
      useDepositBonusCardContent({
        bonus: bsBonus,
        userCurrency
      })
    );

    expect(result.current).toEqual({
      bonusTitle: `content.bonus.template.name.bs.${bsBonus.campaignId} ${bsBonus.campaignName}`,
      bonusDescriptionTitle1: 'web.personaloffice.deposit.bonus.deposit.range',
      bonusDescriptionTitle2: 'web.personaloffice.deposit.bonuses.wager',
      bonusDescriptionValue1: '100 - 1000',
      bonusDescriptionValue2: 'x10'
    });

    expect(mockT).toHaveBeenCalledWith(
      `content.bonus.template.name.bs.${bsBonus.campaignId}`,
      bsBonus.campaignName
    );
  });

  it('should return correct values for BS bonus with PWS_BONUS_TYPE', () => {
    const bsBonus = {
      ...bsFundsBonus,
      isBsBonus: true,
      bonusType: PWS_BONUS_TYPE,
      type: BONUS_SLIDER_BONUS_TYPES.BONUS_SYSTEM,
      bonusModelId: 123,
      imageColorAccent: 'accent20',
      fullBonusTitle: 'bonus'
    };

    const { result } = renderHook(() =>
      useDepositBonusCardContent({
        bonus: bsBonus,
        userCurrency
      })
    );

    expect(result.current).toEqual({
      bonusTitle: `content.bonus.template.name.bs.${bsBonus.campaignId} ${bsBonus.campaignName}`,
      bonusDescriptionTitle1: 'web.personaloffice.bonuses.min.deposit',
      bonusDescriptionTitle2: 'web.personaloffice.deposit.bonuses.wager',
      bonusDescriptionValue1: '100',
      bonusDescriptionValue2: 'x10'
    });
  });

  it('should return correct values for CRM Funds bonus', () => {
    const normalizedCrmFundsBonus = {
      ...crmFundsBonus,
      status: 'potential' as const,
      type: BONUS_SLIDER_BONUS_TYPES.FUNDS,
      imageColorAccent: 'accent60',
      fullBonusTitle: 'bonus'
    };

    const { result } = renderHook(() =>
      useDepositBonusCardContent({
        bonus: normalizedCrmFundsBonus,
        userCurrency
      })
    );

    expect(result.current).toEqual({
      bonusTitle: `content.bonus.template.name.${crmFundsBonus.bonusModelId} ${crmFundsBonus.bonusName}`,
      bonusDescriptionTitle1: 'web.personaloffice.bonuses.bonus.amount',
      bonusDescriptionTitle2: '',
      bonusDescriptionValue1: '50',
      bonusDescriptionValue2: ''
    });

    expect(mockT).toHaveBeenCalledWith(
      `content.bonus.template.name.${crmFundsBonus.bonusModelId}`,
      crmFundsBonus.bonusName
    );
  });

  it('should return correct values for CRM Free Spins bonus', () => {
    const normalizedCrmFreeSpinBonus = {
      ...freeSpinBonus,
      type: BONUS_SLIDER_BONUS_TYPES.FREE_SPIN,
      imageColorAccent: 'accent30',
      fullBonusTitle: 'bonus'
    };

    const { result } = renderHook(() =>
      useDepositBonusCardContent({
        bonus: normalizedCrmFreeSpinBonus,
        userCurrency
      })
    );

    expect(result.current).toEqual({
      bonusTitle: `content.bonus.template.name.${freeSpinBonus.bonusModelId} ${freeSpinBonus.freespinName}`,
      bonusDescriptionTitle1: 'web.personaloffice.deposit.bonus.deposit.range',
      bonusDescriptionTitle2:
        'web.personaloffice.bonuses.bonus.wagering.amount',
      bonusDescriptionValue1: '1 - 500',
      bonusDescriptionValue2: '25'
    });

    expect(mockT).toHaveBeenCalledWith(
      `content.bonus.template.name.${freeSpinBonus.bonusModelId}`,
      freeSpinBonus.freespinName
    );
  });

  it('should return correct values for Cashback bonus', () => {
    const normalizedCrmFundsBonus = {
      ...crmFundsBonus,
      status: 'potential' as const,
      type: BONUS_SLIDER_BONUS_TYPES.CASHBACK,
      imageColorAccent: 'accent60',
      fullBonusTitle: 'bonus'
    };

    const { result } = renderHook(() =>
      useDepositBonusCardContent({
        bonus: normalizedCrmFundsBonus,
        userCurrency
      })
    );

    expect(result.current).toEqual({
      bonusTitle: `content.bonus.template.name.${crmFundsBonus.bonusModelId} ${crmFundsBonus.bonusName}`,
      bonusDescriptionTitle1:
        'web.personaloffice.deposit.bonus.deposit.mindeposit',
      bonusDescriptionTitle2: 'web.personaloffice.deposit.bonus.maxcashback',
      bonusDescriptionValue1: '10',
      bonusDescriptionValue2: '120.00'
    });
  });

  describe('isShowCurrency parameter', () => {
    it('should include currency in BS bonus values when isShowCurrency is true', () => {
      const bsBonus = {
        ...bsFundsBonus,
        isBsBonus: true,
        type: BONUS_SLIDER_BONUS_TYPES.BONUS_SYSTEM,
        bonusModelId: 123,
        imageColorAccent: 'accent20',
        fullBonusTitle: 'bonus'
      };

      const { result } = renderHook(() =>
        useDepositBonusCardContent({
          bonus: bsBonus,
          userCurrency,
          isShowCurrency: true
        })
      );

      expect(result.current).toEqual({
        bonusTitle: `content.bonus.template.name.bs.${bsBonus.campaignId} ${bsBonus.campaignName}`,
        bonusDescriptionTitle1:
          'web.personaloffice.deposit.bonus.deposit.range',
        bonusDescriptionTitle2: 'web.personaloffice.deposit.bonuses.wager',
        bonusDescriptionValue1: '100 USD - 1000 USD',
        bonusDescriptionValue2: 'x10'
      });
    });

    it('should include currency in BS bonus with PWS_BONUS_TYPE when isShowCurrency is true', () => {
      const bsBonus = {
        ...bsFundsBonus,
        isBsBonus: true,
        bonusType: PWS_BONUS_TYPE,
        type: BONUS_SLIDER_BONUS_TYPES.BONUS_SYSTEM,
        bonusModelId: 123,
        imageColorAccent: 'accent20',
        fullBonusTitle: 'bonus'
      };

      const { result } = renderHook(() =>
        useDepositBonusCardContent({
          bonus: bsBonus,
          userCurrency,
          isShowCurrency: true
        })
      );

      expect(result.current).toEqual({
        bonusTitle: `content.bonus.template.name.bs.${bsBonus.campaignId} ${bsBonus.campaignName}`,
        bonusDescriptionTitle1: 'web.personaloffice.bonuses.min.deposit',
        bonusDescriptionTitle2: 'web.personaloffice.deposit.bonuses.wager',
        bonusDescriptionValue1: '100 USD',
        bonusDescriptionValue2: 'x10'
      });
    });

    it('should include currency in CRM Funds bonus values when isShowCurrency is true', () => {
      const normalizedCrmFundsBonus = {
        ...crmFundsBonus,
        type: BONUS_SLIDER_BONUS_TYPES.FUNDS,
        imageColorAccent: 'accent60',
        fullBonusTitle: 'bonus'
      };

      const { result } = renderHook(() =>
        useDepositBonusCardContent({
          bonus: normalizedCrmFundsBonus,
          userCurrency,
          isShowCurrency: true
        })
      );

      expect(result.current).toEqual({
        bonusTitle: `content.bonus.template.name.${crmFundsBonus.bonusModelId} ${crmFundsBonus.bonusName}`,
        bonusDescriptionTitle1: 'web.personaloffice.bonuses.bonus.amount',
        bonusDescriptionTitle2: '',
        bonusDescriptionValue1: '50 USD',
        bonusDescriptionValue2: ''
      });
    });

    it('should include currency in CRM Free Spins bonus values when isShowCurrency is true', () => {
      const normalizedCrmFreeSpinBonus = {
        ...freeSpinBonus,
        type: BONUS_SLIDER_BONUS_TYPES.FREE_SPIN,
        imageColorAccent: 'accent30',
        fullBonusTitle: 'bonus'
      };

      const { result } = renderHook(() =>
        useDepositBonusCardContent({
          bonus: normalizedCrmFreeSpinBonus,
          userCurrency,
          isShowCurrency: true
        })
      );

      expect(result.current).toEqual({
        bonusTitle: `content.bonus.template.name.${freeSpinBonus.bonusModelId} ${freeSpinBonus.freespinName}`,
        bonusDescriptionTitle1:
          'web.personaloffice.deposit.bonus.deposit.range',
        bonusDescriptionTitle2:
          'web.personaloffice.bonuses.bonus.wagering.amount',
        bonusDescriptionValue1: '1 USD - 500 USD',
        bonusDescriptionValue2: '25 USD'
      });
    });

    it('should include currency in Cashback bonus values when isShowCurrency is true', () => {
      const normalizedCrmFundsBonus = {
        ...crmFundsBonus,
        type: BONUS_SLIDER_BONUS_TYPES.CASHBACK,
        imageColorAccent: 'accent60',
        fullBonusTitle: 'bonus'
      };

      const { result } = renderHook(() =>
        useDepositBonusCardContent({
          bonus: normalizedCrmFundsBonus,
          userCurrency,
          isShowCurrency: true
        })
      );

      expect(result.current).toEqual({
        bonusTitle: `content.bonus.template.name.${crmFundsBonus.bonusModelId} ${crmFundsBonus.bonusName}`,
        bonusDescriptionTitle1:
          'web.personaloffice.deposit.bonus.deposit.mindeposit',
        bonusDescriptionTitle2: 'web.personaloffice.deposit.bonus.maxcashback',
        bonusDescriptionValue1: '10 USD',
        bonusDescriptionValue2: '120.00 USD'
      });
    });
  });
});
