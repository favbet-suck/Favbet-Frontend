import { useState } from 'react';
import { useOtherSettings } from '@namespace/cms';
import { FORM_FACTORS_MAP, useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useGetCurrentCurrency } from '@namespace/user/src/store';
import { bonusesActions } from '../../store';

const { FETCH_FUNDS_BONUSES_DATA, FETCH_MORE_FUNDS_BONUSES } = bonusesActions;

export const useFundsBonusesFetchCallbacks = ({
  filterBonusesByCurrency,
  additionalFilters = {}
}: {
  filterBonusesByCurrency?: boolean;
  additionalFilters?: { bonusCurrency?: string };
} = {}) => {
  const { t } = useI18n();
  const [page, setPage] = useState(1);
  const [isFetchingBonuses, setIsFetchingBonuses] = useState(true);
  const [isFetchingMoreBonuses, setIsFetchingMoreBonuses] = useState(false);
  const [isInitialLoaded, setIsInitialLoaded] = useState(false);
  const { errorNotification } = useNotifications();
  const { isPreWagerBonusesEnabled = false } = useOtherSettings();
  const { isDesktop } = useDeviceStore();

  const currency = useGetCurrentCurrency();

  const platform = isDesktop
    ? FORM_FACTORS_MAP.DESKTOP
    : FORM_FACTORS_MAP.MOBILE;

  const loadBonusesList = async () => {
    setIsFetchingBonuses(true);
    setPage(1);
    try {
      await FETCH_FUNDS_BONUSES_DATA({
        filter: {
          currentPage: 1,
          ...additionalFilters
        },
        platform,
        isPreWagerBonusesEnabled,
        currency: currency!,
        filterBonusesByCurrency
      });
    } catch {
      errorNotification(t(`accountingMessages.accounting_error_6`));
    } finally {
      setIsFetchingBonuses(false);
    }

    setIsInitialLoaded(true);
  };

  const loadMoreBonusesList = async () => {
    try {
      setIsFetchingMoreBonuses(true);
      await FETCH_MORE_FUNDS_BONUSES({
        filter: {
          currentPage: page + 1,
          ...additionalFilters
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
    loadBonusesList,
    isInitialLoaded,
    isFetchingBonuses,
    isFetchingMoreBonuses,
    loadMoreBonusesList
  };
};
