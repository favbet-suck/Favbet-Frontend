import { useMemo } from 'react';
import { useI18n } from '@namespace/i18n';
import { BONUS_SLIDER_BONUS_TYPES, PWS_BONUS_TYPE } from '../../constants';
import {
  BsBonusType,
  CrmFreeSpinBonusType,
  CrmFundsBonusType
} from '../../types';

type NormalizedBsBonus = Omit<BsBonusType, 'type'> & {
  bonusModelId: number;
  isBsBonus: boolean;
  type: string;
  imageColorAccent: string;
  fullBonusTitle: string;
};

type NormalizationCrmBonusFields = {
  type: string;
  imageColorAccent: string;
  fullBonusTitle: string;
};

type NormalizedCrmFundsBonus = CrmFundsBonusType & NormalizationCrmBonusFields;
type NormalizedCrmFreeSpinBonus = CrmFreeSpinBonusType &
  NormalizationCrmBonusFields;

type BonusType =
  | NormalizedCrmFundsBonus
  | NormalizedCrmFreeSpinBonus
  | NormalizedBsBonus;

type DefaultBonusType = {
  bonusName: string;
  type: 'default';
};

export const useDepositBonusCardContent = ({
  bonus,
  userCurrency,
  isShowCurrency = false
}: {
  bonus: BonusType;
  userCurrency: string;
  isShowCurrency?: boolean;
}) => {
  const { t, c } = useI18n();
  const { typeCheckingBonusType, type, bonusModelId } = bonus;

  const isBsBonus = typeCheckingBonusType === 'bs';
  const isCrmFreeSpinBonus = typeCheckingBonusType === 'crm_free_spins';
  const isCrmFundsBonus = typeCheckingBonusType === 'crm_funds';

  const { incomeDepositMin, incomeDepositMax, outputMaxTotal } = !isBsBonus
    ? bonus
    : {};
  const {
    triggerSettings,
    bonusType,
    wagerMultiplier,
    campaignName,
    campaignId
  } = isBsBonus ? bonus : {};
  const { bonusSum, bonusMaxSum, bonusName } = isCrmFundsBonus ? bonus : {};
  const { freespinName } = isCrmFreeSpinBonus ? bonus : {};

  const { currencies } = triggerSettings || {};
  const { minDeposit, maxDeposit } =
    currencies?.find(
      ({ currency: itemCurrency }) => itemCurrency === userCurrency
    ) || {};

  const formattedCurrency = isShowCurrency ? ` ${userCurrency}` : '';

  const bonusTitle = useMemo(() => {
    switch (type) {
      case BONUS_SLIDER_BONUS_TYPES.BONUS_SYSTEM:
        return t(`content.bonus.template.name.bs.${campaignId}`, campaignName);
      case BONUS_SLIDER_BONUS_TYPES.CASHBACK:
      case BONUS_SLIDER_BONUS_TYPES.FUNDS: {
        return t(`content.bonus.template.name.${bonusModelId}`, bonusName);
      }
      case BONUS_SLIDER_BONUS_TYPES.FREE_SPIN: {
        return t(`content.bonus.template.name.${bonusModelId}`, freespinName);
      }
      case BONUS_SLIDER_BONUS_TYPES.DEFAULT:
        return t((bonus as DefaultBonusType).bonusName || '');
      default:
        return '';
    }
  }, [
    bonusModelId,
    bonusName,
    campaignId,
    campaignName,
    freespinName,
    t,
    type
  ]);

  const bonusDescriptionTitle1 = useMemo(() => {
    switch (type) {
      case BONUS_SLIDER_BONUS_TYPES.BONUS_SYSTEM:
        return bonusType === PWS_BONUS_TYPE
          ? 'web.personaloffice.bonuses.min.deposit'
          : 'web.personaloffice.deposit.bonus.deposit.range';
      case BONUS_SLIDER_BONUS_TYPES.CASHBACK:
        return 'web.personaloffice.deposit.bonus.deposit.mindeposit';
      case BONUS_SLIDER_BONUS_TYPES.FUNDS: {
        return 'web.personaloffice.bonuses.bonus.amount';
      }
      case BONUS_SLIDER_BONUS_TYPES.FREE_SPIN: {
        return 'web.personaloffice.deposit.bonus.deposit.range';
      }
      default:
        return '';
    }
  }, [bonusType, type]);

  const bonusDescriptionTitle2 = useMemo(() => {
    switch (type) {
      case BONUS_SLIDER_BONUS_TYPES.BONUS_SYSTEM:
        return 'web.personaloffice.deposit.bonuses.wager';
      case BONUS_SLIDER_BONUS_TYPES.CASHBACK:
        return 'web.personaloffice.deposit.bonus.maxcashback';
      case BONUS_SLIDER_BONUS_TYPES.FREE_SPIN: {
        return outputMaxTotal
          ? 'web.personaloffice.bonuses.bonus.wagering.amount'
          : '';
      }
      default:
        return '';
    }
  }, [outputMaxTotal, type]);

  const bonusDescriptionValue1 = useMemo(() => {
    const currencySymbol =
      isShowCurrency && userCurrency
        ? c.formatCurrencySymbol(userCurrency)
        : '';
    const currencySuffix = currencySymbol ? ` ${currencySymbol}` : '';

    switch (type) {
      case BONUS_SLIDER_BONUS_TYPES.BONUS_SYSTEM:
        return bonusType === PWS_BONUS_TYPE
          ? `${minDeposit}${currencySuffix}`
          : `${minDeposit}${currencySuffix} - ${maxDeposit}${currencySuffix}`;
      case BONUS_SLIDER_BONUS_TYPES.CASHBACK:
        return `${incomeDepositMin}${currencySuffix}`;
      case BONUS_SLIDER_BONUS_TYPES.FUNDS: {
        return `${bonusSum}${currencySuffix}`;
      }
      case BONUS_SLIDER_BONUS_TYPES.FREE_SPIN: {
        return `${incomeDepositMin}${currencySuffix} - ${incomeDepositMax}${currencySuffix}`;
      }
      default:
        return '';
    }
  }, [
    bonusSum,
    bonusType,
    c,
    incomeDepositMax,
    incomeDepositMin,
    isShowCurrency,
    maxDeposit,
    minDeposit,
    type,
    userCurrency
  ]);

  const bonusDescriptionValue2 = useMemo(() => {
    switch (type) {
      case BONUS_SLIDER_BONUS_TYPES.BONUS_SYSTEM:
        return `x${wagerMultiplier}`;
      case BONUS_SLIDER_BONUS_TYPES.CASHBACK:
        return `${bonusMaxSum}${formattedCurrency}`;
      case BONUS_SLIDER_BONUS_TYPES.FREE_SPIN: {
        return outputMaxTotal && `${outputMaxTotal}${formattedCurrency}`;
      }
      default:
        return '';
    }
  }, [bonusMaxSum, outputMaxTotal, type, wagerMultiplier]);

  return {
    bonusTitle,
    bonusDescriptionTitle1,
    bonusDescriptionTitle2,
    bonusDescriptionValue1,
    bonusDescriptionValue2
  };
};
