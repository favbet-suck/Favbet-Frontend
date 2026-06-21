import { AText, Box, Button, DataCard } from '@alf/uikit';
import { Amount, TextCopy } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';

import styles from './index.module.css';

const METHOD_FIELD = 'method';
const RECEIPT_FIELD = 'receipt';

const TransactionsHistoryCardList = ({
  historyData,
  dataFields = [],
  setPage,
  isFetching,
  isShowMore
}) => {
  const isShowMethod = dataFields.includes(METHOD_FIELD);
  const isShowReceipt = dataFields.includes(RECEIPT_FIELD);

  const { t } = useI18n();
  const { infoNotification } = useNotifications();

  return (
    <>
      {historyData.map(
        ({ id, status, wallet, amount, date, method, details, receipt }) => (
          <DataCard
            key={`card-${id}`}
            className={styles.card}
            commonStyle={styles.commonStyle}
            classNames={{
              headerClass: styles.header
            }}
            header={
              <>
                <div>{status}</div>
                <Box align="center">
                  <AText size="s" color="po_txt_color_1">
                    {date}
                  </AText>
                  {isShowReceipt && receipt}
                </Box>
              </>
            }
            content={
              <Box flexGrow={1} justify="between">
                <AText size="s" color="po_txt_color_1">
                  {isShowMethod ? method : wallet}
                </AText>
                <AText size="s" color="po_txt_color_1">
                  {details}
                </AText>
              </Box>
            }
            footer={
              <>
                <Amount
                  amount={amount}
                  currentAmountSize="m"
                  convertedAmountSize="m"
                  convertedAmountBreed="B"
                  convertedCurrencyBreed="B"
                  currentAmountBreed="B"
                  currentCurrencyBreed="B"
                />
                <TextCopy
                  gap="xs"
                  breed="R"
                  iconSize="s"
                  iconLink="icons/general/action/copy"
                  iconColor="po_txt_color_3"
                  textDisplay={id}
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
        )
      )}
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
