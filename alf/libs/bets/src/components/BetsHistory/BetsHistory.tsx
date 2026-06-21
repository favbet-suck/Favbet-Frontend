import { useCallback, useEffect, useMemo, useState } from 'react';
import clsx from 'clsx';
import { debounce, isEmpty } from 'lodash-es';
import { Box, SkeletTable } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useComponentConfig } from '@namespace/cms';
import { Filter, FILTER_URL_USE_TYPE, NoData } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { useThemeComponents } from '@namespace/themes';
import { betsActions, useBets, useBetsStore } from '../../store';
import { getFiltersConfig } from '../../utils/getFiltersConfig';
import { BetsList } from './components/BetsList';
import { ShowMore } from './components/ShowMore';
import { getServiceIds } from './utils/getServiceIds';
import type {
  BetHeaderClassNames,
  BetListClassNames,
  BetsHistoryClassNames,
  BetsHistoryFilter,
  ShowMoreProps
} from './types';

import styles from './index.module.css';

const { FETCH_BETS } = betsActions;

const fetchBetsDebounced = debounce(FETCH_BETS, 100);

type BetsHistoryProps = {
  filterList?: string[];
  noDataImgName?: string;
  classNames?: BetsHistoryClassNames;
  showMoreProps?: Partial<ShowMoreProps>;
  betListClassNames?: BetListClassNames;
  betHeaderClassNames?: BetHeaderClassNames;
};

export const BetsHistory = ({
  filterList,
  noDataImgName,
  classNames = {},
  showMoreProps = {},
  betListClassNames = {},
  betHeaderClassNames = {}
}: BetsHistoryProps) => {
  const { isDesktop } = useDeviceStore();
  const {
    amountFilter,
    payoutFilter,
    dateFilter,
    services: servicesFromConfig,
    enableCashout = false,
    maxDaysSelectRange
  } = useComponentConfig();

  const { t } = useI18n();
  const bets = useBets();
  const { isBetsFetching, betsCount } = useBetsStore([
    'isBetsFetching',
    'betsCount'
  ]);
  const services = useMemo(
    () => getServiceIds(servicesFromConfig),
    [servicesFromConfig]
  );
  const [page, setPage] = useState(1);

  const maxMinDate = useMemo(
    () =>
      maxDaysSelectRange
        ? {
            days: maxDaysSelectRange
          }
        : undefined,
    [maxDaysSelectRange]
  );

  const [filter, setFilter] = useState<BetsHistoryFilter>();

  useEffect(() => {
    fetchBetsDebounced({ ...filter, page, services });

    return () => {
      fetchBetsDebounced.cancel();
    };
  }, [filter, page, services]);

  const onFilterSet = useCallback((newFilter: BetsHistoryFilter) => {
    logAction(LOG_ACTIONS.PROFILE_BET_HISTORY, {
      Period: newFilter.dateOptionId
    });

    setPage(1);
    setFilter(newFilter);
  }, []);

  const handleShowMore = useCallback(() => {
    setPage((v) => v + 1);
  }, []);

  const isShowMore = betsCount > 10;
  const isEmptyBets = isEmpty(bets) && !isBetsFetching;

  const { NoBetsSportFound = NoData } = useThemeComponents();

  const {
    betsSportWrapperClass = '',
    betsSportFilterClass = '',
    betsSportApplyBtnClassName = '',
    betsSportFilterButtonClassName = '',
    betsSportFilterContainerClass = '',
    betsSportHistoryClass = '',
    betsSportHistoryClassEmpty = '',
    showMoreButtonClass = ''
  } = classNames;

  return (
    <Box
      direction="column"
      className={clsx([styles.wrapper, betsSportWrapperClass])}
    >
      <Filter
        onSet={onFilterSet}
        filterConfig={getFiltersConfig({
          amountFilter,
          payoutFilter,
          dateFilter,
          filterList,
          maxMinDate
        })}
        classNames={{
          filterButtonClassName: clsx(
            styles.filterButton,
            betsSportFilterButtonClassName
          ),
          filterClassName: betsSportFilterClass,
          applyBtnClassName: betsSportApplyBtnClassName,
          containerClassName: clsx(
            styles.filterContainer,
            betsSportFilterContainerClass
          )
        }}
        updateUrlBy={FILTER_URL_USE_TYPE.PUSH}
        data-role="bets-history"
      />
      <Box
        direction="column"
        top={isDesktop ? 'l' : undefined}
        className={clsx(betsSportHistoryClass, {
          [betsSportHistoryClassEmpty]: isEmptyBets
        })}
      >
        {isEmptyBets && <NoBetsSportFound imgNameProps={noDataImgName} />}

        {isBetsFetching && page <= 1 && (
          <SkeletTable
            classNames={{
              classNameWrapper: styles.skeletMargin,
              classNameItem: styles.skeletHeight
            }}
          />
        )}

        {(!isEmptyBets || page > 1) && (
          <BetsList
            enableCashout={enableCashout}
            classNames={betListClassNames}
            headerClassNames={betHeaderClassNames}
          />
        )}

        {isShowMore && (
          <ShowMore
            data-role="bets-history-show-more"
            onClick={handleShowMore}
            label={t('bets.betsSport.card.showmore')}
            processing={isBetsFetching}
            className={showMoreButtonClass}
            {...showMoreProps}
          />
        )}
      </Box>
    </Box>
  );
};
