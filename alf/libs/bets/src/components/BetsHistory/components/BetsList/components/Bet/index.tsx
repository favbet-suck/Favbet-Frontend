import { useMemo, useState } from 'react';
import clsx from 'clsx';
import { Box, Button } from '@alf/uikit';
import { isOdd } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { BetItem } from '../../../../../../common/BetItem';
import { BET_ITEM_PLACE } from '../../../../../../constants';
import {
  BetHeaderClassNames,
  BetListClassNames,
  BetsHistoryCard
} from '../../../../types';
import { Header } from './components/Header';

import styles from './index.module.css';

type BetProps = {
  betData: BetsHistoryCard;
  enableCashout?: boolean;
  'data-role'?: string;
  classNames?: BetListClassNames;
  headerClassNames?: BetHeaderClassNames;
};

export const Bet = ({
  betData,
  enableCashout,
  'data-role': dataRole,
  classNames = {},
  headerClassNames = {}
}: BetProps) => {
  const [isShowMoreOutcomes, setIsShowMoreOutcomes] = useState(false);
  const { isDesktop } = useDeviceStore();
  const { t } = useI18n();

  const {
    elements: outcomes = [],
    cardCoefType,
    cardcontainerCcType
  } = betData;
  const outcomesLength = useMemo(() => outcomes.length, [outcomes]);

  const outcomesToShow = useMemo(() => {
    if (outcomesLength > 4 && !isShowMoreOutcomes) {
      return outcomes.slice(0, 4);
    }

    return isOdd(outcomesLength) && outcomesLength > 1 && isDesktop
      ? [...outcomes, {}]
      : outcomes;
  }, [outcomesLength, isShowMoreOutcomes, isDesktop, outcomes]);

  const {
    betItemClass = '',
    betItemContainerClass = '',
    moreEventsButtonClass = ''
  } = classNames;

  return (
    <div
      data-role={dataRole}
      className={clsx(styles.container, betItemContainerClass)}
    >
      <Header
        betData={betData}
        enableCashout={enableCashout}
        classNames={headerClassNames}
      />
      <Box wrap={true}>
        {outcomesToShow.map(
          (
            {
              outcomeId,
              carditemResult: cardItemResult,
              effectiveCoef,
              ...rest
            },
            i
          ) =>
            outcomeId ? (
              <Box
                padding="xs 0"
                key={outcomeId}
                className={`${styles.betItemContainer} ${
                  outcomesLength === 1 || !isDesktop
                    ? styles.singleItem
                    : styles.multipleItem
                }`}
              >
                <BetItem
                  cardItemResult={cardItemResult}
                  cardCoefType={cardCoefType}
                  place={BET_ITEM_PLACE.PO_BETS_HISTORY}
                  isShowOddsType={false}
                  isConvertOutcomeName={false}
                  cardType={cardcontainerCcType}
                  hasLink={false}
                  effectiveCoef={Number(effectiveCoef)}
                  classNames={{
                    containerClassName: clsx(styles.betItem, betItemClass)
                  }}
                  {...rest}
                />
              </Box>
            ) : (
              // eslint-disable-next-line react/no-array-index-key
              <Box key={i} className={styles.betItemContainer} />
            )
        )}
      </Box>
      {outcomesLength > 4 && (
        <Box>
          <Button
            fullWidth={true}
            onClick={() => setIsShowMoreOutcomes(!isShowMoreOutcomes)}
            actionType="color3"
            size="l"
            intent="quaternary"
            className={clsx(styles.moreEventsButton, moreEventsButtonClass)}
            iconRight={
              <Icon
                className={styles.eventsButtonIcon}
                name={`icons/general/nav/arrow-${
                  isShowMoreOutcomes ? 'up' : 'down'
                }`}
              />
            }
          >
            {t(
              `bets.betsSport.betsHistory.${
                isShowMoreOutcomes ? 'lessEvents' : 'moreEvents'
              }`
            )}
          </Button>
        </Box>
      )}
    </div>
  );
};
