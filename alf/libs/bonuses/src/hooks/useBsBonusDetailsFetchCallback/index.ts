import { useCallback, useState } from 'react';
import { useOtherSettings } from '@namespace/cms';
import { useGetCurrencySymbol } from '@namespace/common';
import { useGetPlatform } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useActiveWalletFields } from '@namespace/user/src/store';
import { bonusesActions } from '../../store';

const { FETCH_BS_BONUS_DETAILS } = bonusesActions;

export const useBsBonusDetailsFetchCallback = (bonusId: string) => {
  const [isFetchingDetails, setIsFetchingDetails] = useState(false);
  const { currency } = useActiveWalletFields(['currency']);
  const { t, language } = useI18n();
  const { errorNotification } = useNotifications();
  const { isDisplayCurrencySymbol = false } = useOtherSettings();
  const getCurrencySymbol = useGetCurrencySymbol();
  const platform = useGetPlatform();

  const fetchBonusDetails = useCallback(async () => {
    try {
      setIsFetchingDetails(true);
      await FETCH_BS_BONUS_DETAILS({
        bonusId,
        currency,
        formattedCurrency: isDisplayCurrencySymbol
          ? getCurrencySymbol(currency)
          : undefined,
        platform,
        language
      });
    } catch {
      errorNotification(t(`accountingMessages.accounting_error_6`));
    } finally {
      setIsFetchingDetails(false);
    }
  }, [
    bonusId,
    currency,
    errorNotification,
    getCurrencySymbol,
    t,
    isDisplayCurrencySymbol
  ]);

  return { fetchBonusDetails, isFetchingDetails };
};
