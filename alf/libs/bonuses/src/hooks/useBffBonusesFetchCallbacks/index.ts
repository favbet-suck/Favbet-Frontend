import { useCallback, useState } from 'react';
import { useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useActiveWalletFields } from '@namespace/user/src/store';
import { bonusesActions } from '../../store';
import { BonusSectionsType } from '../../types';

const {
  FETCH_ALL_TYPES_BONUSES,
  FETCH_MORE_ALL_TYPES_BONUSES,
  FETCH_WAGER_BONUSES,
  RESET_BONUSES_LIST
} = bonusesActions;

export const useBffBonusesFetchCallbacks = ({
  bonusSection,
  filters,
  isFetchWagerBonuses = true
}: {
  bonusSection: BonusSectionsType;
  isFetchWagerBonuses?: boolean;
  filters?: { bonusTypes: string[]; bonusStatuses: string[] } | null;
}) => {
  const { t } = useI18n();
  const { isPreWagerBonusesEnabled = false } = useOtherSettings();
  const [isShowRefreshPage, setIsShowRefreshPage] = useState(false);
  const [page, setPage] = useState(1);
  const [isInitialLoaded, setIsInitialLoaded] = useState(false);
  const [isFetchingBonuses, setIsFetchingBonuses] = useState(true);
  const [isFetchingMoreBonuses, setIsFetchingMoreBonuses] = useState(false);
  const { errorNotification } = useNotifications();

  const { currency } = useActiveWalletFields(['currency']);

  const loadBonusesList = useCallback(async () => {
    setIsFetchingBonuses(true);
    setPage(1);
    setIsShowRefreshPage(false);
    try {
      await FETCH_ALL_TYPES_BONUSES({
        currency,
        bonusSection,
        ...(filters && { filterData: filters })
      });
      if (isFetchWagerBonuses) {
        await FETCH_WAGER_BONUSES({ isPreWagerBonusesEnabled });
      }
    } catch (e) {
      if (
        typeof e === 'object' &&
        e !== null &&
        'errorCode' in e &&
        e.errorCode === 'bff_error_7'
      ) {
        RESET_BONUSES_LIST({ isHistory: false, bonusSection });
        setIsShowRefreshPage(true);
      } else {
        errorNotification(t(`accountingMessages.accounting_error_6`));
      }
    } finally {
      setIsFetchingBonuses(false);
      setIsInitialLoaded(true);
    }
  }, [
    currency,
    bonusSection,
    filters,
    isFetchWagerBonuses,
    isPreWagerBonusesEnabled,
    errorNotification,
    t
  ]);

  const loadMoreBonusesList = useCallback(async () => {
    try {
      setIsFetchingMoreBonuses(true);
      setIsShowRefreshPage(false);
      await FETCH_MORE_ALL_TYPES_BONUSES({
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
        RESET_BONUSES_LIST({ isHistory: false, bonusSection });
        setIsShowRefreshPage(true);
      } else {
        errorNotification(t(`accountingMessages.accounting_error_6`));
      }
    } finally {
      setIsFetchingMoreBonuses(false);
    }
  }, [currency, errorNotification, filters, page, bonusSection, t]);

  return {
    loadBonusesList,
    loadMoreBonusesList,
    isInitialLoaded,
    isFetchingBonuses,
    isFetchingMoreBonuses,
    isShowRefreshPage
  };
};
