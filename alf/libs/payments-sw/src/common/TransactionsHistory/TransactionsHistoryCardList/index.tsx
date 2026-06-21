import { FC } from 'react';
import clsx from 'clsx';
import { AText, Box, Button, DataCard } from '@alf/uikit';
import { Amount, TextCopy } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { FormattedItem } from '../../../utils/history';

import styles from './index.module.css';

interface TransactionsHistoryCardListProps {
  historyData: FormattedItem[];
  setPage: () => void;
  isFetching: boolean;
  isShowMore: boolean;
}

const TransactionsHistoryCardList: FC<TransactionsHistoryCardListProps> = ({
  historyData,
  setPage,
  isFetching,
  isShowMore
}) => {
  const { t } = useI18n();

  return (
    <>
      {historyData.map(
        ({
          status,
          date,
          wallet,
          details,
          amount,
          id,
          isChild,
          receipt,
          cancelAllowed,
          receiptOrCancelTransaction
        }) => (
          <DataCard
            key={`card-${id}`}
            classNames={{
              cardClass: clsx(styles.dataCard, isChild && styles.childCard),
              headerClass: styles.header,
              contentClass: styles.content,
              footerClass: styles.footer
            }}
            header={
              <>
                <AText breed="B" size="s" color="po_txt_color_1">
                  {status}
                </AText>
                <Box align="center">
                  <AText size="s" color="po_txt_color_1">
                    {date}
                  </AText>
                  {receipt}
                </Box>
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
              <Box direction="column" className={styles.fullWidthWrapper}>
                <Box justify="between" className={styles.fullWidthWrapper}>
                  <Amount
                    amount={amount}
                    currentAmountSize="m"
                    convertedAmountSize="m"
                    convertedAmountBreed="B"
                    convertedCurrencyBreed="B"
                  />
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
                </Box>
                {cancelAllowed && (
                  <Box className={styles.fullWidthWrapper} justify="end">
                    {receiptOrCancelTransaction}
                  </Box>
                )}
              </Box>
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
