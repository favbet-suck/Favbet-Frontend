import { AText, Box, Button, DataCard } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { DateColumn } from '../DateColumn';
import { StatusColumn } from '../StatusColumn';

import styles from './index.module.css';

const TransactionsHistoryCardList = ({
  historyData,
  setPage,
  isFetching,
  isLastPage
}) => {
  const { t } = useI18n();

  return (
    <>
      {historyData.map(({ status, dt, amount, id, type, wallet, details }) => (
        <DataCard
          key={`card-${dt}`}
          classNames={{
            cardClass: styles.dataCard,
            headerClass: styles.header,
            contentClass: styles.content,
            footerClass: styles.footer
          }}
          header={
            <>
              <StatusColumn status={status} type={type} />
              <DateColumn dt={dt} />
            </>
          }
          content={
            <>
              <AText size="s" color="po_txt_color_1">
                {wallet}
              </AText>
              <AText size="s" color="po_txt_color_1">
                {details}
              </AText>
            </>
          }
          footer={
            <>
              {amount}
              {id}
            </>
          }
        />
      ))}
      <Box className={styles.showMoreButtonWrapper}>
        {!isLastPage && (
          <Button
            size="l"
            actionType="color3"
            intent="quaternary"
            onClick={setPage}
            processing={isFetching}
            className={styles.showMoreButton}
          >
            {t('balance.depositHistory.table.showMore')}
          </Button>
        )}
      </Box>
    </>
  );
};

export default TransactionsHistoryCardList;
