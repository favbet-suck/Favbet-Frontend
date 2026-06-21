import { useCallback } from 'react';
import { isEmpty } from 'lodash-es';
import { Box, SkeletTable } from '@alf/uikit';
import { useConfig } from '@namespace/cms';
import { Filter, FILTER_URL_USE_TYPE } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { useThemeComponents } from '@namespace/themes';
import { useTransactionHistory, useTransactionsFilter } from '../../hooks';
import TransactionsHistoryCardList from './TransactionsHistoryCardList';
import TransactionsHistoryTable from './TransactionsHistoryTable';
import { formatData } from './utils';

import styles from './index.module.css';

const RenderTransactionHistory = (props) => {
  const { isMobile } = useDeviceStore();

  if (isMobile) {
    return <TransactionsHistoryCardList {...props} />;
  }
  return <TransactionsHistoryTable {...props} />;
};

export const TransactionsHistory = ({ id: configId }) => {
  const { t } = useI18n();
  const { config } = useConfig(configId);
  const { transactionHistory = {} } = config;
  const { getFilterFieldsConfig, setFilter, filter } = useTransactionsFilter();

  const { NoTransactionHistory } = useThemeComponents();

  const { data, isFetching, isLastPage, requestHistory } =
    useTransactionHistory(filter);
  const shouldRenderData = !isEmpty(data);
  const onPageChange = useCallback(() => {
    requestHistory();
  }, [requestHistory]);

  const onFilterSet = useCallback(
    (newFilter) => {
      setFilter((currentFilter) => ({
        ...currentFilter,
        ...newFilter
      }));
    },
    [setFilter]
  );

  return (
    <Box direction="column" className={styles.wrapper}>
      <Filter
        onSet={onFilterSet}
        filterConfig={getFilterFieldsConfig()}
        updateUrlBy={FILTER_URL_USE_TYPE.PUSH}
        classNames={{
          filterClassName: styles.container,
          controlWrapperClassName: styles.controlWrapperClassName,
          applyBtnClassName: styles.applyFilterBtn,
          filterButtonClassName: styles.filterButtonClassName
        }}
      />
      {!shouldRenderData && !isFetching && NoTransactionHistory && (
        <NoTransactionHistory />
      )}
      {isFetching && isEmpty(data) && (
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
          historyData={formatData(data, t)}
          setPage={onPageChange}
          isFetching={isFetching}
          isLastPage={isLastPage}
        />
      )}
    </Box>
  );
};
