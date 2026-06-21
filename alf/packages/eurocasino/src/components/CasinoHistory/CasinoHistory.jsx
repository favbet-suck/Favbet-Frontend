import { useCallback, useContext, useEffect, useMemo, useState } from 'react';
import clsx from 'clsx';
import { debounce } from 'lodash-es';
import { identity } from 'ramda';
import { Box, Overlay } from '@alf/uikit';
import { betsActions, useBetsStore } from '@namespace/bets';
import { PageContext, useComponentConfig } from '@namespace/cms';
import {
  CommonLoader,
  DATE_RANGE_FILTER_VALUE,
  DateSelect,
  Filter,
  FILTER_ALL_VALUE,
  FILTER_URL_USE_TYPE
} from '@namespace/common';
import { useGetPlatform } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import GameSectionResult from './components/GameSectionResult';

import styles from './index.module.css';

const { FETCH_BETS_CASINO_HISTORY, FETCH_FILTER_DATA } = betsActions;

// Debounce the API call to ensure only the last invoked call with the latest filterParams is executed.
// This prevents race conditions where an earlier async request might resolve after a later one, causing stale data.
const fetchBetsHistory = debounce(FETCH_BETS_CASINO_HISTORY, 100);

const defaultFilterList = ['serviceId', 'gameId', 'dateOptionId'];

const BetsCasino = ({
  classNames = {},
  filterClassName = '',
  cancelLabel,
  iconConfig = {},
  arrowConfig = {},
  partnerFilterConfig,
  isNeedCopy = false,
  iconClock = {},
  isNeedClock,
  noDataImgName,
  filter: propFilters = {},
  isNeedIconOpacity = true,
  moreBetsButtonSize,
  filtersList = defaultFilterList,
  normalizeFilterData = identity,
  initialFilterDataWhichIsNotInFilterConfig
}) => {
  const {
    page: { pageConfig = {} }
  } = useContext(PageContext);
  const {
    filter: configFilter,
    categoryId = 'casino',
    maxDaysSelectRange = 30
  } = useComponentConfig();
  const platform = useGetPlatform();

  const { language: lang } = useI18n();
  const { buttonPosition = '' } = pageConfig;
  const {
    isEmptyBets,
    isBetsFetching,
    filterData,
    casinoBetsHistory: bets
  } = useBetsStore([
    'isEmptyBets',
    'isBetsFetching',
    'filterData',
    'casinoBetsHistory'
  ]);
  const { providersName = [], gamesName = [] } = filterData;
  const { f } = useI18n();
  const DATE_FORMATS_TYPES = f.getFormats();
  const formatDate = useCallback(
    (date, format) => f.getDateTime({ date, fromUTC: false }).toFormat(format),
    [f]
  );
  const [currentProvider, setCurrentProvider] = useState(FILTER_ALL_VALUE);
  const [page, setPage] = useState(1);

  const defaultFilter = useMemo(
    () => ({
      dateOptionId: DATE_RANGE_FILTER_VALUE,
      serviceId: FILTER_ALL_VALUE,
      gameId: FILTER_ALL_VALUE,
      categoryId,
      limit: 10,
      ...configFilter,
      ...partnerFilterConfig
    }),
    [categoryId, configFilter, partnerFilterConfig]
  );

  const [filter, setFilter] = useState(defaultFilter);

  const onFilterSet = useCallback((newFilter) => {
    setPage(1);
    setFilter(newFilter);
  }, []);

  const normalizeOnFilterChange = (data) => {
    let newData = data;

    if (data?.serviceId) {
      setCurrentProvider(data.serviceId);
    }

    if (data?.serviceId) {
      newData = {
        ...newData,
        gameId: FILTER_ALL_VALUE
      };
    }

    return newData;
  };

  useEffect(() => {
    // sync currentProvider with URL params on mount/refresh. normalizeOnFilterChange is not called on mount
    if (filter.serviceId && filter.serviceId !== FILTER_ALL_VALUE) {
      setCurrentProvider(filter.serviceId);
    }
  }, [filter.serviceId]);

  useEffect(() => {
    const filterForFetch = { ...defaultFilter, ...filter, page };

    fetchBetsHistory(normalizeFilterData(filterForFetch), undefined, {
      platform,
      lang
    });

    return () => {
      fetchBetsHistory.cancel();
    };
  }, [defaultFilter, filter, normalizeFilterData, page]);

  useEffect(() => {
    FETCH_FILTER_DATA({ dateOptionId: '30', categoryId, lang, platform });
  }, [categoryId]);

  const filteredGamesName = useMemo(
    () =>
      gamesName.filter(
        ({ providerId }) => Number(providerId) === Number(currentProvider)
      ),
    [currentProvider, gamesName]
  );

  const { betsCasinoWrapperClass = '', betsCasinoFilterClass = '' } =
    classNames;

  const filters = {
    serviceId: {
      label: 'bets.betsCasino.filter.providers',
      key: 'serviceId',
      defaultValue: FILTER_ALL_VALUE,
      options: [
        {
          value: FILTER_ALL_VALUE,
          label: 'personalOffice.filter.options.service.all'
        },
        ...providersName
      ]
    },
    gameId: {
      label: 'bets.betsCasino.filter.games',
      key: 'gameId',
      disabled: currentProvider === FILTER_ALL_VALUE,
      defaultValue: FILTER_ALL_VALUE,
      options: [
        {
          value: FILTER_ALL_VALUE,
          label: 'personalOffice.filter.options.game.all'
        },
        ...filteredGamesName
      ]
    },
    dateOptionId: {
      label: 'bets.betsCasino.filter.dateRange',
      key: 'dateOptionId',
      options: [],
      defaultValue: defaultFilter.dateOptionId,
      ...(partnerFilterConfig?.dateOptionId && {
        defaultValue: partnerFilterConfig.dateOptionId
      }),
      Component: DateSelect,
      componentProps: {
        isWithDateRange: true,
        maxMinDate: { days: maxDaysSelectRange },
        isOnlyDateRange: true
      }
    },
    ...propFilters
  };

  const actualFilters = filtersList.reduce((acc, key) => {
    if (filters[key]) {
      acc.push(filters[key]);
    }
    return acc;
  }, []);

  const {
    categoryId: _categoryId,
    dateOptionId: _dateOptionId,
    endDate: _endDate,
    gameId: _gameId,
    limit: _limit,
    serviceId: _serviceId,
    startDate: _startDate,
    ...restFilter
  } = filter || {};

  return (
    <Box
      direction="column"
      className={clsx([styles.wrapper, betsCasinoWrapperClass])}
    >
      <Filter
        data-role="casino-history"
        onSet={onFilterSet}
        normalizeOnFilterChange={normalizeOnFilterChange}
        arrowConfig={arrowConfig}
        cancelLabel={cancelLabel}
        filterConfig={actualFilters}
        updateUrlBy={FILTER_URL_USE_TYPE.PUSH}
        classNames={{
          containerClassName: clsx([
            styles.filterContainer,
            betsCasinoFilterClass
          ]),
          filterClassName,
          controlWrapperClassName: styles.filterWrapper,
          applyBtnClassName: styles.filterButton
        }}
        initialFilterDataWhichIsNotInFilterConfig={
          initialFilterDataWhichIsNotInFilterConfig
        }
        selectedIconClassName={styles.selectedIconClassName}
      />
      {isBetsFetching && (
        <Overlay>
          <CommonLoader />
        </Overlay>
      )}
      <GameSectionResult
        data-role="casino-history"
        setPage={setPage}
        moreBetsButtonSize={moreBetsButtonSize}
        isLoading={isBetsFetching}
        isEmptyBets={isEmptyBets}
        currentPage={page}
        filterConfig={restFilter}
        bets={bets}
        formatDate={formatDate}
        categoryId={categoryId}
        format={[
          DATE_FORMATS_TYPES.dd_MM_yyyy,
          DATE_FORMATS_TYPES.CASINO_ROUNDS_DATE_FORMAT
        ]}
        isNeedCopy={isNeedCopy}
        buttonPosition={buttonPosition}
        iconConfig={iconConfig}
        classNames={classNames}
        iconClock={iconClock}
        isNeedClock={isNeedClock}
        imgName={noDataImgName}
        isNeedIconOpacity={isNeedIconOpacity}
      />
    </Box>
  );
};

export default BetsCasino;
