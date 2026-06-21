import { FC, useCallback } from 'react';
import { isEmpty } from 'lodash-es';
import { Box, SkeletTable } from '@alf/uikit';
import { PersonalOfficeWrapper } from '@namespace/account';
import { useComponentConfig } from '@namespace/cms';
import { Filter, FILTER_URL_USE_TYPE, NoData } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { useThemeComponents } from '@namespace/themes';
import { FILTER_TYPES } from '../../constants/filter';
import { useTransactionHistory } from '../../hooks/useTransactionHistory';
import {
  Filter as TransactionFilter,
  useTransactionsFilter
} from '../../hooks/useTransactionsFilter';
import { SourceItem } from '../../types/history';
import { formatData, FormattedItem } from '../../utils/history';
import DefaultBonusesHistoryCardList from './BonusesHistoryCardList';
import DefaultBonusesHistoryTable from './BonusesHistoryTable';

import styles from './index.module.css';

interface RenderTransactionHistoryProps {
  transactionHistory: { columns: string[] };
  historyData: FormattedItem[];
  dataFields: string[];
  setPage: () => void;
  isFetching: boolean;
  isShowMore: boolean;
}

const RenderTransactionHistory: FC<RenderTransactionHistoryProps> = (props) => {
  const { isMobile } = useDeviceStore();

  const {
    BonusesHistoryCardList = DefaultBonusesHistoryCardList,
    BonusesHistoryTable = DefaultBonusesHistoryTable
  } = useThemeComponents();

  if (isMobile) {
    return <BonusesHistoryCardList {...props} />;
  }

  return <BonusesHistoryTable {...props} />;
};

export const BonusesHistory = () => {
  const {
    dataFields = [],
    bonusesHistory = {},
    type,
    amountFilterOptions,
    dateFilterDefaultValue = {},
    isNeedDoneTime,
    fontStatusConfig
  } = useComponentConfig();
  const { filterFields } = bonusesHistory;

  const {
    getFieldsConfig: getFilterFieldsConfig,
    filter,
    setFilter
  } = useTransactionsFilter({
    type,
    filterFields,
    amountFilterOptions,
    dateFilterDefaultValue,
    filterType: FILTER_TYPES.BONUSES
  });

  const {
    data = [],
    isFetching,
    isFetchingError,
    page,
    totalPages,
    resetHistory,
    dataType,
    requestHistory,
    setAppliedFilterData
  } = useTransactionHistory(filter, type);

  const shouldRenderData = !isEmpty(data) && dataType === type;

  const isShowMore = page && page < (totalPages as number);

  const onFilterSet = useCallback(
    (newFilter: TransactionFilter | null) => {
      setAppliedFilterData(newFilter);
      resetHistory();
      setFilter((currentFilter) => ({
        ...currentFilter,
        ...newFilter
      }));
    },
    [resetHistory, setAppliedFilterData, setFilter]
  );

  const onPageChange = useCallback(() => {
    requestHistory();
  }, [requestHistory]);

  return (
    <Box
      component={PersonalOfficeWrapper}
      direction="column"
      className={styles.wrapper}
    >
      <Filter
        onSet={onFilterSet}
        filterConfig={getFilterFieldsConfig()}
        updateUrlBy={FILTER_URL_USE_TYPE.PUSH}
        enableFilterBtn={isFetchingError}
        arrowConfig={{}}
        data-role="bonuses-history"
        classNames={{
          controlWrapperClassName: styles.controlWrapper
        }}
      />
      {isEmpty(data) && !isFetching && (
        <NoData customKey="web.personalOffice.balance.history.noData" />
      )}
      {isFetching && !page && (
        <SkeletTable
          classNames={{
            classNameWrapper: styles.skeletWrapper,
            classNameItem: styles.skeletNameItem
          }}
        />
      )}
      {shouldRenderData && (
        <RenderTransactionHistory
          transactionHistory={bonusesHistory}
          historyData={formatData({
            source: data as SourceItem[],
            type,
            isNeedDoneTime,
            isFromUTC: true,
            fontStatusConfig
          })}
          dataFields={dataFields}
          setPage={onPageChange}
          isFetching={isFetching as boolean}
          isShowMore={isShowMore as boolean}
        />
      )}
    </Box>
  );
};
