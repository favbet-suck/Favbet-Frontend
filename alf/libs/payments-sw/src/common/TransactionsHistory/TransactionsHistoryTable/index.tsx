import { FC, useCallback } from 'react';
import { Box, Button, Column, DataTable } from '@alf/uikit';
import { Amount, TextCopy } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import {
  AMOUNT_COLUMN,
  ID_COLUMN,
  RECEIPT_OR_CANCEL_TRANSACTION_COLUMN,
  TABLE_COLUMNS,
  WALLET_FIELD,
  WITHDRAWAL_WALLET_FIELD
} from '../../../constants/history';
import { FormattedItem } from '../../../utils/history';
import { CellWrapper } from '../CellWrapper';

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
  const { t } = useI18n();
  const createAdditionalData = useCallback((column: string) => {
    switch (column) {
      case AMOUNT_COLUMN:
        return {
          DataComponent: ({
            row: { amount, isChild }
          }: {
            row: { amount: string; isChild?: boolean };
          }) => {
            return (
              <CellWrapper isChild={isChild}>
                <Amount amount={amount} />
              </CellWrapper>
            );
          }
        };
      case ID_COLUMN: {
        return {
          DataComponent: ({
            row: { id, isChild }
          }: {
            row: { id: string; isChild?: boolean };
          }) => (
            <CellWrapper isChild={isChild}>
              <TextCopy
                gap="xs"
                breed="R"
                iconSize="s"
                iconLink="icons/general/action/ic_copy"
                color="po_txt_color_1"
                textDisplay={id}
                textCopy={id}
                textNotify="ID"
                dataRoles={{
                  dataRoleText: 'casino-history-copyId-value',
                  dataRoleIcon: 'casino-history-copyId-icon'
                }}
              />
            </CellWrapper>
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
      if (column === RECEIPT_OR_CANCEL_TRANSACTION_COLUMN) {
        return {
          key: column,
          Header: '',
          accessor: column,
          cellClass: styles[column],
          ...additionalData
        };
      }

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
        classNames={{
          table: styles.table,
          tHeadRow: styles.tHeadRow,
          tHeadCell: styles.tHeadCell,
          customRow: styles.row,
          primaryRow: styles.primary,
          customCell: styles.cell,
          childRow: styles.childRow
        }}
        data-role="transaction-history-table"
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
            data-role={
              isFetching
                ? 'history-show-more-processing-icon'
                : 'history-show-more-btn'
            }
          >
            {t('balance.depositHistory.table.showMore')}
          </Button>
        )}
      </Box>
    </>
  );
};

export default TransactionsHistoryTable;
