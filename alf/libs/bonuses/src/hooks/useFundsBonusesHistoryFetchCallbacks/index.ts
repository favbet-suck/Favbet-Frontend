import { useState } from 'react';
import { useOtherSettings } from '@namespace/cms';
import { FORM_FACTORS_MAP, useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useActiveWalletFields } from '@namespace/user/src/store';
import { bonusesActions } from '../../store';

const { FETCH_FUNDS_BONUSES_HISTORY_DATA, FETCH_MORE_FUNDS_BONUSES_HISTORY } =
  bonusesActions;

export const useFundsBonusesHistoryFetchCallbacks = ({
  filterBonusesByCurrency
}: {
  filterBonusesByCurrency?: boolean;
} = {}) => {
  const { t } = useI18n();
  const [page, setPage] = useState(1);
  const [isFetchingBonuses, setIsFetchingBonuses] = useState(true);
  const [isFetchingMoreBonuses, setIsFetchingMoreBonuses] = useState(false);
  const [isInitialLoaded, setIsInitialLoaded] = useState(false);
  const { errorNotification } = useNotifications();
  const { isPreWagerBonusesEnabled = false } = useOtherSettings();
  const { isDesktop } = useDeviceStore();

  const { currency } = useActiveWalletFields(['currency']);

  const platform = isDesktop
    ? FORM_FACTORS_MAP.DESKTOP
    : FORM_FACTORS_MAP.MOBILE;

  const loadBonusesHistoryList = async () => {
    try {
      setIsFetchingBonuses(true);
      await FETCH_FUNDS_BONUSES_HISTORY_DATA({
        filter: {
          currentPage: 1
        },
        platform,
        isPreWagerBonusesEnabled,
        currency,
        filterBonusesByCurrency
      });
    } catch {
      errorNotification(t(`accountingMessages.accounting_error_6`));
    } finally {
      setIsFetchingBonuses(false);
    }

    setIsInitialLoaded(true);
  };

  const loadMoreBonusesHistoryList = async () => {
    try {
      setIsFetchingMoreBonuses(true);
      await FETCH_MORE_FUNDS_BONUSES_HISTORY({
        filter: {
          currentPage: page + 1
        },
        platform
      });
      setPage((prevState) => prevState + 1);
    } catch {
      errorNotification(t(`accountingMessages.accounting_error_6`));
    } finally {
      setIsFetchingMoreBonuses(false);
    }
  };

  return {
    loadBonusesHistoryList,
    loadMoreBonusesHistoryList,
    isFetchingBonuses,
    isFetchingMoreBonuses,
    isInitialLoaded
  };
};
