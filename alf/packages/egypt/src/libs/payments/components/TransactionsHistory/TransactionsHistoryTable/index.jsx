import { Box, Button, DataTable } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { DateColumn } from '../DateColumn';
import { StatusColumn } from '../StatusColumn';
import { TypeColumn } from '../TypeColumn';

import styles from './index.module.css';

const STATUS_COLUMN = 'status';
const DATE_COLUMN = 'date';
const TYPE_COLUMN = 'type';

const createColumnAdditionalData = (column) => {
  switch (column) {
    case STATUS_COLUMN:
      return {
        DataComponent: ({ row: { status } }) => <StatusColumn status={status} />
      };
    case TYPE_COLUMN:
      return {
        DataComponent: ({ row: { type } }) => <TypeColumn type={type} />
      };
    case DATE_COLUMN:
      return {
        DataComponent: ({ row: { dt } }) => <DateColumn dt={dt} />
      };
    default:
      return {};
  }
};

const TransactionsHistoryTable = ({
  transactionHistory,
  historyData,
  setPage,
  isFetching,
  isLastPage
}) => {
  const { t } = useI18n();
  const columns = transactionHistory.columns.map(({ name, key }) => ({
    key: name,
    Header: t(key),
    accessor: name === 'transaction_id' ? 'id' : name,
    cellClass: styles[name],
    ...createColumnAdditionalData(name)
  }));

  return (
    <>
      <DataTable
        columns={columns}
        data={historyData}
        classNames={{
          table: styles.table,
          tHeadRow: styles.tHeadRow,
          tHeadCell: styles.tHeadCell,
          customRow: styles.row,
          customCell: styles.cell
        }}
      />
      <Box className={styles.showMoreButtonWrapper}>
        {!isLastPage && (
          <Button
            size="l"
            actionType="color3"
            intent="quaternary"
            onClick={setPage}
            className={styles.showMoreButton}
            processing={isFetching}
          >
            {t('web.transaction_history.show_more')}
          </Button>
        )}
      </Box>
    </>
  );
};

export default TransactionsHistoryTable;
