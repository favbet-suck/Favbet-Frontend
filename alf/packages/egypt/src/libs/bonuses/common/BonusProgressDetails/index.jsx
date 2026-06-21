import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { BONUS_DETAILS_KEYS } from '@namespace/bonuses/src/constants';
import { useDeviceStore } from '@namespace/device';
import { DetailsItem } from './components/DetailsItem';

import styles from './index.module.css';

export const BonusProgressDetails = ({
  detailsList = [],
  className = '',
  hideWager = false,
  wagerOnSeparateLine = false,
  isBonusDetails = false,
  isCashBackCard = false
}) => {
  const availableDetailsItems = [
    BONUS_DETAILS_KEYS.MIN_DEPOSIT,
    BONUS_DETAILS_KEYS.MAX_BONUS,
    BONUS_DETAILS_KEYS.BONUS_AMOUNT
  ];

  const preparedDetailsList = detailsList.filter((i) => {
    const isWager = i.key === BONUS_DETAILS_KEYS.WAGER_AMOUNT;
    const isAvailable = availableDetailsItems.includes(i.key);

    return (!wagerOnSeparateLine && isWager) || isAvailable || !i.key;
  });

  const wagerAmountIndex = preparedDetailsList.findIndex(
    (i) => i.key === BONUS_DETAILS_KEYS.WAGER_AMOUNT
  );

  if (wagerAmountIndex && preparedDetailsList.length - 1 !== wagerAmountIndex) {
    const [wagerAmountItem] = preparedDetailsList.splice(wagerAmountIndex, 1);
    preparedDetailsList.push(wagerAmountItem);
  }

  const wager = detailsList.find(
    (i) => i.key === BONUS_DETAILS_KEYS.WAGER_AMOUNT
  );

  const { isDesktop } = useDeviceStore();
  return (
    <Box
      className={clsx([className, styles.wrapper])}
      direction="column"
      gap="xs"
    >
      <Box
        justify="between"
        gap={!isBonusDetails && 's'}
        className={clsx(
          isBonusDetails &&
            preparedDetailsList.length > 3 &&
            styles.preparedDetailsList,
          !isBonusDetails && isCashBackCard && styles.cashBackCard
        )}
      >
        {preparedDetailsList.map(
          (
            {
              name,
              amount,
              value,
              currency,
              isBonusAmount,
              isAlwaysWithoutOpacity = false,
              isNotDisabled
            },
            itemIndex
          ) => {
            const isLastItem =
              preparedDetailsList.length > 1 &&
              preparedDetailsList.length - 1 === itemIndex;

            return (
              <DetailsItem
                // eslint-disable-next-line react/no-array-index-key
                key={`${name}-${itemIndex}`}
                name={name}
                amount={amount}
                currency={currency}
                value={value}
                isBonusAmount={isBonusAmount}
                isAlwaysWithoutOpacity={isAlwaysWithoutOpacity}
                isNotDisabled={isNotDisabled}
                className={clsx([
                  ((isBonusDetails && isLastItem && isDesktop) ||
                    (isBonusDetails &&
                      !isDesktop &&
                      isLastItem &&
                      preparedDetailsList.length < 4)) &&
                    styles.lastBonusDetailsItem,
                  isBonusDetails && styles.bonusDetailsItem,
                  isBonusDetails &&
                    preparedDetailsList.length > 3 &&
                    styles.bonusDetailsItemRows
                ])}
              />
            );
          }
        )}
      </Box>
      {wager && wagerOnSeparateLine && !hideWager && (
        <Box>
          <DetailsItem
            direction="row"
            value={wager?.value}
            name={wager?.name}
            isBonusAmount={wager?.isBonusAmount}
            isAlwaysWithoutOpacity={wager?.isAlwaysWithoutOpacity}
            isNotDisabled={wager?.isNotDisabled}
            textSize="s"
            className={styles.wagerOnSeparateLine}
          />
        </Box>
      )}
    </Box>
  );
};
