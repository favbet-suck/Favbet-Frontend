import { AText, Box, Button, DataCard } from '@alf/uikit';
import { Amount, TextCopy } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { formatTransactionId } from '../../utils/formatTransactionId';

import styles from './index.module.css';

const TransactionsHistoryCardList = ({
  historyData,
  setPage,
  isFetching,
  isShowMore
}) => {
  const { t } = useI18n();
  const { infoNotification } = useNotifications();

  return (
    <>
      {historyData.map(({ id, status, amount, date }) => (
        <DataCard
          key={`card-${id}`}
          className={styles.card}
          commonStyle={styles.commonStyle}
          classNames={{
            headerClass: styles.header,
            footerClass: styles.cardFooter
          }}
          header={
            <>
              <AText size="s" breed="B" color="po_txt_color_1">
                {status}
              </AText>
              <Box align="center">
                <AText size="s" color="po_txt_color_1">
                  {date}
                </AText>
              </Box>
            </>
          }
          footer={
            <>
              <Amount
                amount={amount}
                currentAmountSize="s"
                convertedAmountSize="s"
                convertedAmountBreed="B"
                convertedCurrencyBreed="B"
                currentAmountBreed="B"
                currentCurrencyBreed="B"
                currencyToSymbol={true}
              />
              <TextCopy
                gap="xs"
                breed="R"
                iconSize="s"
                iconLink="icons/general/action/copy"
                iconColor="po_txt_color_3"
                color="po_txt_color_1"
                textDisplay={formatTransactionId(id || '')}
                textCopy={id}
                customNotification={() =>
                  infoNotification(t('web.balance.idcopied'))
                }
                textNotify="ID"
                dataRoles={{
                  dataRoleText: 'casino-history-copyId-value',
                  dataRoleIcon: 'casino-history-copyId-icon'
                }}
              />
            </>
          }
        />
      ))}
      <Box className={styles.showMoreButtonWrapper}>
        {isShowMore && (
          <Button
            size="m"
            actionType="color3"
            intent="quaternary"
            onClick={setPage}
            processing={isFetching}
          >
            {t('balance.depositHistory.table.showMore')}
          </Button>
        )}
      </Box>
    </>
  );
};

export default TransactionsHistoryCardList;
