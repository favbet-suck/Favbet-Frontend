import { useCallback, useState } from 'react';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useActiveWalletFields } from '@namespace/user/src/store';
import { bonusesActions } from '../../store';
import { BonusSectionsType } from '../../types';

const {
  FETCH_ALL_TYPES_BONUSES_HISTORY,
  FETCH_MORE_ALL_TYPES_BONUSES_HISTORY,
  RESET_BONUSES_LIST
} = bonusesActions;

export const useBffBonusesHistoryFetchCallbacks = ({
  bonusSection,
  filters
}: {
  bonusSection: BonusSectionsType;
  filters?: { bonusTypes: string[]; bonusStatuses: string[] } | null;
}) => {
  const { t } = useI18n();
  const [page, setPage] = useState(1);
  const [isShowRefreshPage, setIsShowRefreshPage] = useState(false);
  const [isInitialLoaded, setIsInitialLoaded] = useState(false);
  const [isFetchingBonuses, setIsFetchingBonuses] = useState(true);
  const [isFetchingMoreBonuses, setIsFetchingMoreBonuses] = useState(false);
  const { errorNotification } = useNotifications();

  const { currency } = useActiveWalletFields(['currency']);

  const loadBonusesHistoryList = useCallback(async () => {
    setIsFetchingBonuses(true);
    setPage(1);
    setIsShowRefreshPage(false);
    try {
      await FETCH_ALL_TYPES_BONUSES_HISTORY({
        currency,
        bonusSection,
        ...(filters && { filterData: filters })
      });
    } catch (e) {
      if (
        typeof e === 'object' &&
        e !== null &&
        'errorCode' in e &&
        e.errorCode === 'bff_error_7'
      ) {
        RESET_BONUSES_LIST({ isHistory: true, bonusSection });
        setIsShowRefreshPage(true);
      } else {
        errorNotification(t(`accountingMessages.accounting_error_6`));
      }
    } finally {
      setIsFetchingBonuses(false);
      setIsInitialLoaded(true);
    }
  }, [currency, errorNotification, filters, t, bonusSection]);

  const loadMoreBonusesHistoryList = useCallback(async () => {
    try {
      setIsFetchingMoreBonuses(true);
      setIsShowRefreshPage(false);
      await FETCH_MORE_ALL_TYPES_BONUSES_HISTORY({
        page: page + 1,
        currency,
        bonusSection,
        ...(filters && { filterData: filters })
      });
      setPage((prevState) => prevState + 1);
    } catch (e) {
      if (
        typeof e === 'object' &&
        e !== null &&
        'errorCode' in e &&
        e.errorCode === 'bff_error_7'
      ) {
        RESET_BONUSES_LIST({ isHistory: true, bonusSection });
        setIsShowRefreshPage(true);
      } else {
        errorNotification(t(`accountingMessages.accounting_error_6`));
      }
    } finally {
      setIsFetchingMoreBonuses(false);
    }
  }, [bonusSection, currency, filters, errorNotification, page, t]);

  return {
    loadBonusesHistoryList,
    loadMoreBonusesHistoryList,
    isInitialLoaded,
    isFetchingBonuses,
    isFetchingMoreBonuses,
    isShowRefreshPage
  };
};
