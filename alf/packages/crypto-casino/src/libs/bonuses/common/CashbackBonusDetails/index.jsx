import { useMemo } from 'react';
import clsx from 'clsx';
import { isUndefined } from 'lodash-es';
import { Box } from '@alf/uikit';
import { BONUS_DETAILS_KEYS } from '@namespace/bonuses/src/constants';
import { useCryptoAmountFormatter } from '@namespace/common';
import { DetailsItem } from '../BonusProgressDetails/components/DetailsItem';

import styles from './index.module.css';

const availableDetailsItems = [
  BONUS_DETAILS_KEYS.MIN_DEPOSIT_ACTIVATE,
  BONUS_DETAILS_KEYS.CASHBACK,
  BONUS_DETAILS_KEYS.CASHBACK_AMOUNT,
  BONUS_DETAILS_KEYS.MIN_CASHBACK_AMOUNT,
  BONUS_DETAILS_KEYS.MAX_CASHBACK_AMOUNT,
  BONUS_DETAILS_KEYS.CASHBACK_AVAILABLE
];

export const CashbackBonusDetails = ({
  detailsList = [],
  isBonusDetails = false,
  className = ''
}) => {
  const { cryptoFormatter } = useCryptoAmountFormatter();

  const preparedDetailsList = useMemo(() => {
    return isBonusDetails
      ? [detailsList.filter(({ key }) => availableDetailsItems.includes(key))]
      : [
          detailsList.filter(({ key }) =>
            [
              BONUS_DETAILS_KEYS.CASHBACK_AVAILABLE,
              BONUS_DETAILS_KEYS.MIN_DEPOSIT_ACTIVATE,
              BONUS_DETAILS_KEYS.CASHBACK,
              BONUS_DETAILS_KEYS.CASHBACK_AMOUNT
            ].includes(key)
          ),
          detailsList.filter(({ key }) =>
            [
              BONUS_DETAILS_KEYS.MIN_CASHBACK_AMOUNT,
              BONUS_DETAILS_KEYS.MAX_CASHBACK_AMOUNT
            ].includes(key)
          )
        ];
  }, [detailsList, isBonusDetails]);

  return (
    <Box
      className={clsx([className, styles.wrapper])}
      direction="column"
      gap="xxs"
    >
      {preparedDetailsList.map((row, rowIdx) => (
        // eslint-disable-next-line react/no-array-index-key
        <Box key={rowIdx} justify="between" className={styles.detailsContent}>
          {row.map(
            ({
              name,
              amount,
              value,
              currency,
              isAlwaysWithoutOpacity = false,
              isNotDisabled
            }) => {
              const handledAmount = !isUndefined(amount) ? amount : '-';

              return (
                <DetailsItem
                  key={name}
                  name={name}
                  amount={cryptoFormatter(handledAmount, {
                    fillZeros: false,
                    amountMaxFactor: 8
                  })}
                  currency={currency}
                  value={value || '-'}
                  isAlwaysWithoutOpacity={isAlwaysWithoutOpacity}
                  isNotDisabled={isNotDisabled}
                  className={clsx(
                    isBonusDetails
                      ? styles.detailsItemStatic
                      : styles.detailsItem
                  )}
                />
              );
            }
          )}
        </Box>
      ))}
    </Box>
  );
};
