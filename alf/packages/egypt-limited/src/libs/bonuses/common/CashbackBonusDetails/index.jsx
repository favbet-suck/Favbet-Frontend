import { useMemo } from 'react';
import clsx from 'clsx';
import { isUndefined } from 'lodash-es';
import { Box } from '@alf/uikit';
import { BONUS_DETAILS_KEYS } from '@namespace/bonuses/src/constants';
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
  const preparedDetailsList = useMemo(() => {
    return detailsList.filter(({ key }) => availableDetailsItems.includes(key));
  }, [detailsList]);

  return (
    <Box
      className={clsx([
        className,
        styles.wrapper,
        isBonusDetails && styles.detailsView
      ])}
    >
      {preparedDetailsList.map(
        ({
          name,
          amount,
          value,
          currency,
          isBonusAmount,
          isAlwaysWithoutOpacity = false,
          isNotDisabled
        }) => {
          const handledAmount = !isUndefined(amount) ? amount : '-';

          return (
            <DetailsItem
              key={name}
              name={name}
              amount={handledAmount}
              currency={currency}
              value={value}
              isBonusAmount={isBonusAmount}
              isAlwaysWithoutOpacity={isAlwaysWithoutOpacity}
              isNotDisabled={isNotDisabled}
              className={clsx(isBonusDetails && styles.item)}
            />
          );
        }
      )}
    </Box>
  );
};
