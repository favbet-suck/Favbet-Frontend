import { FC } from 'react';
import { AText, Box, Button, DataCard } from '@alf/uikit';
import { Amount, TextCopy } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { FormattedItem } from '../../../utils/history';

import styles from './index.module.css';

interface BonusesHistoryCardListProps {
  historyData: FormattedItem[];
  setPage: () => void;
  isFetching: boolean;
  isShowMore: boolean;
}

const BonusesHistoryCardList: FC<BonusesHistoryCardListProps> = ({
  historyData,
  setPage,
  isFetching,
  isShowMore
}) => {
  const { t } = useI18n();

  return (
    <>
      {historyData.map(({ type, date, amount, id }) => (
        <DataCard
          key={`card-${id}`}
          classNames={{
            cardClass: styles.dataCard,
            headerClass: styles.header,
            contentClass: styles.content,
            footerClass: styles.footer
          }}
          header={
            <>
              <AText breed="B" size="s" color="po_txt_color_1">
                {t(`web.balance.bonuseshistory.type.${type}`)}
              </AText>
              <Box align="center">
                <AText size="s" color="po_txt_color_1">
                  {date}
                </AText>
              </Box>
            </>
          }
          content={
            <>
              <Amount
                amount={amount}
                currentAmountSize="m"
                currentAmountBreed="B"
              />

              <TextCopy
                gap="xs"
                breed="R"
                size="s"
                iconSize="s"
                iconLink="icons/general/action/ic_copy"
                color="po_txt_color_1"
                textDisplay={id}
                textCopy={id}
                textNotify="ID"
                dataRoles={{
                  dataRoleText: 'bonuses-history-copyId-value',
                  dataRoleIcon: 'bonuses-history-copyId-icon'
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

export default BonusesHistoryCardList;
