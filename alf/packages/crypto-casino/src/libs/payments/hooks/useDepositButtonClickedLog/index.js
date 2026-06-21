import { useCallback } from 'react';
import { isEmpty, isNumber } from 'lodash-es';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { convertToEURByRates } from '../../utils';

export const useDepositButtonClickedLog = ({
  method,
  paymentType,
  currency,
  currencyToDeposit,
  ratesByEUR,
  depositAmount,
  activeBonus,
  autoSelectedBonus,
  countOfSuccessfulDeposits,
  country
}) => {
  const logDepositButtonClick = useCallback(() => {
    if (
      !method ||
      !currency ||
      !paymentType ||
      isEmpty(ratesByEUR) ||
      !isNumber(countOfSuccessfulDeposits) ||
      !depositAmount
    ) {
      return;
    }

    const amountInEUR = convertToEURByRates(
      depositAmount,
      ratesByEUR,
      currency
    );

    // Determine bonus selection state
    const hasActiveBonus = !!activeBonus;
    const hasAutoSelectedBonus = !!autoSelectedBonus;
    const bonusSelected = hasActiveBonus ? 'yes' : 'no';

    // Determine bonus_system_type and bonus_id
    let bonusSystemType = null;
    let bonusId = null;
    let bonusType = null;

    if (hasActiveBonus && hasAutoSelectedBonus) {
      // Both selected - use BO (activeBonus)
      bonusSystemType = 'BO';
      bonusId = activeBonus.bonusId;
      bonusType = 'casino';
    } else if (hasActiveBonus) {
      // Only activeBonus (BO)
      bonusSystemType = 'BO';
      bonusId = activeBonus.bonusId;
      bonusType = activeBonus.data.bonusType;
    } else if (hasAutoSelectedBonus) {
      // Only autoSelectedBonus (CRM)
      bonusSystemType = 'CRM';
      bonusId = autoSelectedBonus.bonusId;
      bonusType = autoSelectedBonus.data.bonusType;
    }

    logAction(LOG_ACTIONS.DEPOSIT_BUTTON_CLICKED, {
      payment_method: method,
      payment_type: paymentType,
      deposit_amount: Number(depositAmount),
      deposit_currency: currencyToDeposit || currency,
      amount_in_eur: amountInEUR,
      deposit_count: Number(countOfSuccessfulDeposits) ? 'STD' : 'FTD',
      country,
      bonus_selected: bonusSelected,
      bonus_system_type: bonusSystemType,
      bonus_id: bonusId,
      bonus_type: bonusType,
      ...(currencyToDeposit ? { convertation_currency: currency } : {})
    });
  }, [
    method,
    paymentType,
    currency,
    ratesByEUR,
    depositAmount,
    countOfSuccessfulDeposits,
    activeBonus,
    autoSelectedBonus,
    country,
    currencyToDeposit
  ]);

  return { logDepositButtonClick };
};
