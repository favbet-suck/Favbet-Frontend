import { useMemo } from 'react';
import { BONUS_SLIDER_BONUS_TYPES } from '@namespace/bonuses';
import { useI18n } from '@namespace/i18n';
import { useConvertToWalletCryptoByRate } from '../../../../hooks/useConvertToWalletCryptoByRate';

export const useDepositBonusCardContent = ({
  bonus,
  selectedDepositCurrency
}) => {
  const { t } = useI18n();
  const {
    type,
    bonusSum,
    bonusName,
    bonusModelId,
    freespinName,
    campaignId,
    campaignName,
    wagerMultiplier,
    triggerSettings = {},
    incomeDepositMin,
    bonusMaxSum,
    currency
  } = bonus;

  const { currencies } = triggerSettings;
  const { minDeposit, maxDeposit } = currencies?.[0] || {};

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
        return t(bonusName);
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
        return `web.personaloffice.deposit.bonus.deposit.range`;
      case BONUS_SLIDER_BONUS_TYPES.CASHBACK:
        return 'web.personaloffice.bonuses.min.deposit';
      case BONUS_SLIDER_BONUS_TYPES.FUNDS: {
        return 'web.personaloffice.bonuses.bonus.amount';
      }
      case BONUS_SLIDER_BONUS_TYPES.FREE_SPIN: {
        return 'web.personaloffice.deposit.bonus.deposit.range';
      }
      default:
        return '';
    }
  }, [type]);

  const bonusDescriptionTitle2 = useMemo(() => {
    switch (type) {
      case BONUS_SLIDER_BONUS_TYPES.BONUS_SYSTEM:
        return 'web.personaloffice.deposit.bonuses.wager';
      case BONUS_SLIDER_BONUS_TYPES.CASHBACK:
        return 'web.personaloffice.deposit.bonus.maxcashback';
      // CHECK IF IT IS NEEDED
      // case BONUS_SLIDER_BONUS_TYPES.FREE_SPIN: {
      //   return (
      //     outputMaxTotal && 'web.personaloffice.bonuses.bonus.wagering.amount'
      //   );
      // }
      default:
        return '';
    }
  }, [type]);

  const { getConvertedValue } = useConvertToWalletCryptoByRate(
    selectedDepositCurrency
  );

  const bonusDescriptionValue1 = useMemo(() => {
    switch (type) {
      case BONUS_SLIDER_BONUS_TYPES.BONUS_SYSTEM:
        return `${minDeposit} - ${maxDeposit}`;
      case BONUS_SLIDER_BONUS_TYPES.CASHBACK:
        return incomeDepositMin;
      case BONUS_SLIDER_BONUS_TYPES.FUNDS: {
        return bonusSum;
      }
      case BONUS_SLIDER_BONUS_TYPES.FREE_SPIN: {
        return getConvertedValue(incomeDepositMin);
      }
      default:
        return '';
    }
  }, [
    bonusSum,
    incomeDepositMin,
    maxDeposit,
    minDeposit,
    type,
    getConvertedValue
  ]);

  const bonusDescriptionValue2 = useMemo(() => {
    switch (type) {
      case BONUS_SLIDER_BONUS_TYPES.BONUS_SYSTEM:
        return `x${wagerMultiplier}`;
      case BONUS_SLIDER_BONUS_TYPES.CASHBACK:
        return `${bonusMaxSum}`;
      // CHECK IF IT IS NEEDED
      // case BONUS_SLIDER_BONUS_TYPES.FREE_SPIN: {
      //   return outputMaxTotal && `${outputMaxTotal}`;
      // }
      default:
        return '';
    }
  }, [bonusMaxSum, type, wagerMultiplier]);

  return {
    currency,
    bonusTitle,
    bonusDescriptionTitle1,
    bonusDescriptionTitle2,
    bonusDescriptionValue1,
    bonusDescriptionValue2
  };
};
