import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { BONUS_DETAILS_KEYS } from '@namespace/bonuses/src/constants';
import { useCryptoAmountFormatter } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { DetailsItem } from './components/DetailsItem';

import styles from './index.module.css';

export const BonusProgressDetails = ({
  detailsList = [],
  className = '',
  // Remove if add custom details for ADS
  wagerOnSeparateLine = false,
  isBonusDetails = false,
  gridLayout = false
}) => {
  const { cryptoFormatter } = useCryptoAmountFormatter();

  const preparedDetailsList = detailsList.filter((item) => {
    // Always filter out DATE items (need them for history button) and Wager if it shouldn't be shown in line
    if (
      item.key === BONUS_DETAILS_KEYS.DATE ||
      (item.key === BONUS_DETAILS_KEYS.WAGER_AMOUNT &&
        !item.showInLine &&
        wagerOnSeparateLine)
    ) {
      return false;
    }

    return true;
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
      gap="xxs"
    >
      <Box
        justify="between"
        gap={!isBonusDetails && 'xs'}
        className={clsx(
          isBonusDetails &&
            preparedDetailsList.length > 3 &&
            styles.preparedDetailsList,
          gridLayout && styles.gridDetailsList
        )}
      >
        {preparedDetailsList.map(
          (
            {
              name,
              amount,
              value,
              currency,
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
                key={name}
                name={name}
                amount={cryptoFormatter(amount, {
                  fillZeros: false,
                  amountMaxFactor: 8
                })}
                currency={currency}
                value={value}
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
                    styles.bonusDetailsItemRows,
                  gridLayout && styles.gridDetailsItem
                ])}
              />
            );
          }
        )}
      </Box>
      {wager && wagerOnSeparateLine && !wager.showInLine && (
        <Box>
          <DetailsItem
            direction="row"
            value={wager?.value}
            name={wager?.name}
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
