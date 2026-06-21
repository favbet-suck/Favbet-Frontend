import { FC, useCallback, useMemo } from 'react';
import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import { Box, SkeletTable } from '@alf/uikit';
import { PersonalOfficeWrapper } from '@namespace/account';
import { useComponentConfig, useOtherSettings } from '@namespace/cms';
import { Filter, FILTER_URL_USE_TYPE, NoData } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { useGetThemeConfig, useThemeComponents } from '@namespace/themes';
import { useTransactionHistory } from '../../hooks/useTransactionHistory';
import {
  Filter as TransactionFilter,
  useTransactionsFilter
} from '../../hooks/useTransactionsFilter';
import { SourceItem } from '../../types/history';
import { formatData, FormattedItem } from '../../utils/history';
import DefaultTransactionsHistoryCardList from './TransactionsHistoryCardList';
import DefaultTransactionsHistoryTable from './TransactionsHistoryTable';

import styles from './index.module.css';

interface RenderTransactionHistoryProps {
  transactionHistory: { columns: string[] };
  historyData: FormattedItem[];
  dataFields: string[];
  setPage: () => void;
  isFetching: boolean;
  isShowMore: boolean;
  reloadHistory: () => void;
}

const RenderTransactionHistory: FC<RenderTransactionHistoryProps> = (props) => {
  const { isMobile } = useDeviceStore();

  const {
    TransactionsHistoryCardList = DefaultTransactionsHistoryCardList,
    TransactionsHistoryTable = DefaultTransactionsHistoryTable
  } = useThemeComponents();

  if (isMobile) {
    return <TransactionsHistoryCardList {...props} />;
  }

  return <TransactionsHistoryTable {...props} />;
};

export const TransactionsHistory = () => {
  const {
    dataFields = [],
    transactionHistory = {},
    type,
    amountFilterOptions,
    receiptIconsOptions,
    dateFilterDefaultValue = {},
    isNeedDoneTime,
    fontStatusConfig
  } = useComponentConfig();

  const { NoTransactionsFound } = useThemeComponents();

  const { filterFields } = transactionHistory;

  const { t } = useI18n();
  const { payments = {} } = useOtherSettings();
  const {
    receiptOnTransactionHistoryEnabled,
    cancelTransactionOnTransactionHistoryEnabled
  } = payments;

  const filteredDataFields = useMemo(() => {
    const fieldsToExclude: string[] = [];

    if (!cancelTransactionOnTransactionHistoryEnabled) {
      fieldsToExclude.push('receiptOrCancelTransaction');
    }

    if (!receiptOnTransactionHistoryEnabled) {
      fieldsToExclude.push('receipt');
    } else if (
      cancelTransactionOnTransactionHistoryEnabled &&
      dataFields.includes('receiptOrCancelTransaction')
    ) {
      fieldsToExclude.push('receipt');
    }

    return dataFields.filter((item: string) => !fieldsToExclude.includes(item));
  }, [
    dataFields,
    receiptOnTransactionHistoryEnabled,
    cancelTransactionOnTransactionHistoryEnabled
  ]);

  const {
    getFieldsConfig: getFilterFieldsConfig,
    filter,
    setFilter
  } = useTransactionsFilter({
    type,
    filterFields,
    amountFilterOptions,
    dateFilterDefaultValue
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

  const reloadHistory = useCallback(() => {
    resetHistory();
  }, [resetHistory]);

  const {
    arrowConfig = {},
    cancelLabel,
    wrapperClassName,
    applyBtnClassName,
    controlWrapperClassName
  } = useGetThemeConfig('TransactionsHistory');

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

  const NoTransactionsFoundNode = NoTransactionsFound ? (
    <NoTransactionsFound />
  ) : (
    <NoData customKey="web.personalOffice.balance.history.noData" />
  );

  return (
    <Box
      component={PersonalOfficeWrapper}
      direction="column"
      className={clsx([styles.wrapper, wrapperClassName])}
    >
      <Filter
        onSet={onFilterSet}
        filterConfig={getFilterFieldsConfig()}
        updateUrlBy={FILTER_URL_USE_TYPE.PUSH}
        enableFilterBtn={isFetchingError}
        arrowConfig={arrowConfig}
        cancelLabel={t(cancelLabel)}
        data-role="transactions-history"
        classNames={{
          applyBtnClassName,
          controlWrapperClassName
        }}
      />
      {isEmpty(data) && !isFetching && NoTransactionsFoundNode}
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
          transactionHistory={transactionHistory}
          historyData={formatData({
            source: data as SourceItem[],
            type,
            receiptIconsOptions,
            isNeedDoneTime,
            fontStatusConfig,
            reloadHistory
          })}
          dataFields={filteredDataFields}
          setPage={onPageChange}
          isFetching={isFetching as boolean}
          isShowMore={isShowMore as boolean}
          reloadHistory={reloadHistory}
        />
      )}
    </Box>
  );
};
