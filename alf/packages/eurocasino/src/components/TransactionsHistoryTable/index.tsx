import { FC, useCallback } from 'react';
import { Box, Button, Column, DataTable } from '@alf/uikit';
import { Amount, TextCopy } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import {
  AMOUNT_COLUMN,
  FormattedItem,
  ID_COLUMN,
  TABLE_COLUMNS,
  WALLET_FIELD,
  WITHDRAWAL_WALLET_FIELD
} from '@namespace/payments-sw';
import { formatTransactionId } from '../../utils/formatTransactionId';

import styles from './index.module.css';

interface TransactionsHistoryTableProps {
  transactionHistory: { columns: string[] };
  historyData: FormattedItem[];
  dataFields: string[];
  setPage: () => void;
  isFetching: boolean;
  isShowMore: boolean;
}

const TransactionsHistoryTable: FC<TransactionsHistoryTableProps> = ({
  historyData,
  transactionHistory,
  dataFields = [],
  setPage,
  isFetching,
  isShowMore
}) => {
  const { infoNotification } = useNotifications();

  const { t } = useI18n();
  const createAdditionalData = useCallback((column: string) => {
    switch (column) {
      case AMOUNT_COLUMN:
        return {
          DataComponent: ({ row: { amount } }: { row: { amount: string } }) => (
            <Amount
              amount={amount}
              currentAmountSize="m"
              currencyToSymbol={true}
            />
          )
        };
      case ID_COLUMN: {
        return {
          DataComponent: ({ row: { id } }: { row: { id: string } }) => (
            <TextCopy
              gap="xs"
              breed="R"
              iconSize="s"
              iconLink="icons/general/action/copy"
              iconColor="po_txt_color_3"
              textDisplay={formatTransactionId(id || '')}
              textCopy={id}
              textNotify="ID"
              customNotification={() =>
                infoNotification(t('web.balance.idcopied'))
              }
              dataRoles={{
                dataRoleText: 'casino-history-copyId-value',
                dataRoleIcon: 'casino-history-copyId-icon'
              }}
            />
          )
        };
      }
      default:
        return {};
    }
  }, []);

  const columns = (transactionHistory.columns || TABLE_COLUMNS).map(
    (column) => {
      const additionalData = createAdditionalData(column);
      return column === WITHDRAWAL_WALLET_FIELD
        ? {
            key: column,
            Header: t(`web.balance.deposithistory.filter.${column}`),
            accessor: WALLET_FIELD,
            cellClass: styles[WALLET_FIELD],
            ...additionalData
          }
        : {
            key: column,
            Header: t(`web.balance.deposithistory.filter.${column}`),
            accessor: column,
            cellClass: styles[column],
            ...additionalData
          };
    }
  );

  const sortedColumns = dataFields.length
    ? dataFields.map((field) => columns.find((column) => column.key === field))
    : columns;

  return (
    <>
      <DataTable
        columns={sortedColumns as Column<FormattedItem>[]}
        data={historyData}
        tableRowStyle={{
          backgroundColor: 'var(--po_bg_card)'
        }}
        customCellClass={{ fontSize: 'var(--b-font-size-m)' }}
        isClearAfter={true}
        size="m"
        classNames={{
          table: styles.table,
          tHeadCell: styles.tHeadCell,
          customRow: styles.row,
          primaryRow: styles.primary,
          customCell: styles.cell,
          tHeadRow: styles.tHeadRow
        }}
      />
      <Box className={styles.showMoreButtonWrapper}>
        {isShowMore && (
          <Button
            size="m"
            actionType="color3"
            intent="quaternary"
            onClick={setPage}
            className={styles.showMoreButton}
            processing={isFetching}
          >
            {t('balance.depositHistory.table.showMore')}
          </Button>
        )}
      </Box>
    </>
  );
};

export default TransactionsHistoryTable;
