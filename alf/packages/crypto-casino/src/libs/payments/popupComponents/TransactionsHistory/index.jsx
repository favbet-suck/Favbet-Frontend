import { useCallback } from 'react';
import { isEmpty } from 'lodash-es';
import { Box, SkeletTable } from '@alf/uikit';
import { useConfig } from '@namespace/cms';
import { Filter, NoData } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { stringifySearchParams } from '@namespace/helpers';
import { useI18n, useLocation } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { useThemeComponents } from '@namespace/themes';
import { useTransactionHistory, useTransactionsFilter } from '../../hooks';
import { formatData } from '../../utils';
import TransactionsHistoryCardList from './TransactionsHistoryCardList';
import TransactionsHistoryTable from './TransactionsHistoryTable';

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

  const { pathname } = useLocation();
  const { push } = useHistory();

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
      const newUrl = stringifySearchParams(newFilter);
      push(`${pathname}?${newUrl}`);
    },
    [pathname, push, setFilter]
  );

  return (
    <Box direction="column" className={styles.wrapper}>
      <Filter
        onSet={onFilterSet}
        filterConfig={getFilterFieldsConfig()}
        classNames={{
          filterClassName: styles.container,
          controlWrapperClassName: styles.controlWrapperClassName,
          applyBtnClassName: styles.applyFilterBtn
        }}
      />
      {!shouldRenderData &&
        !isFetching &&
        (NoTransactionHistory ? (
          <NoTransactionHistory />
        ) : (
          <NoData
            customKey="web.transaction_history.no_history"
            imgNameProps="general/purse"
          />
        ))}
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
