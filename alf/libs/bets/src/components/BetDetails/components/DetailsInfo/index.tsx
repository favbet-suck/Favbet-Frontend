import { useMemo } from 'react';
import { AText, Box } from '@alf/uikit';
import { useGetCurrencySymbol, useOutcomeCalculation } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { BetCashout } from '../../../../common/BetCashout';
import {
  BET_RESULT_STATUS,
  BET_TYPES,
  CHANCE_BET
} from '../../../../constants';
import { formatType } from '../../../../utils/formatType';
import { getMultiSystemVariants } from '../../../../utils/getMultiSystemVariants';
import { getTotalOdds } from '../../../../utils/getTotalOdds';
import type { BetDetailsElement } from '../types';
import { BetDetailsInfoProps } from '../types';
import { Cell } from './components/Cell';
import { ExpandedMultiSystem } from './components/ExpandedMultiSystem';
import { ExpandedTaxes } from './components/ExpandedTaxes';

import styles from './index.module.css';

export const BetDetailsInfo = ({
  bet,
  cardId,
  isTaxesEnabled = false,
  isShowDetailedTaxDropdown = false,
  shouldCalculateCoef = false,
  isExpandedMultiSystem = false,
  enableCashout = false
}: BetDetailsInfoProps) => {
  const { f, t, c } = useI18n();
  const DATE_FORMATS_TYPES = f.getFormats();
  const {
    cardcontainerCcType: cardType,
    eventsCount,
    expressEventsCount,
    cardDt: cardDate,
    listOfVariants,
    elements = [],
    cardResult,
    cardResultText,
    cardCoef,
    cardSumIn = 0,
    cardSumOut = 0,
    cardSumWin = 0,
    cardCurrency,
    secondChanceCandidate: isChanceBet
  } = bet;
  const getCurrencySymbol = useGetCurrencySymbol();
  const currencySymbol = getCurrencySymbol(cardCurrency);
  const isSettledBet = cardResult !== BET_RESULT_STATUS.UNDEFINED;
  const isWin = cardResult === BET_RESULT_STATUS.WIN;
  const isDisplayPayoutTax = isTaxesEnabled && isSettledBet && isWin;
  const cashoutCardId = cardId ?? bet.cardId;
  const totalOdds = useMemo(() => {
    if (shouldCalculateCoef) {
      return getTotalOdds(elements, cardCoef ?? 0);
    }

    return cardCoef ?? 0;
  }, [shouldCalculateCoef, elements, cardCoef]);
  const type = t(
    `bets.betsDetails.info.bidType.${
      isChanceBet ? CHANCE_BET : formatType(cardType ?? 0)
    }`
  );
  const fixedCount = useMemo(
    () =>
      elements.filter((element: BetDetailsElement) => Boolean(element.fixed))
        .length,
    [elements]
  );
  const sBidTypes = useMemo(() => {
    if (cardType === BET_TYPES.SYSTEM) {
      return [`${expressEventsCount}/${eventsCount}`];
    }
    if (cardType === BET_TYPES.MULTI_SYSTEM) {
      return getMultiSystemVariants(
        eventsCount ?? 0,
        fixedCount,
        listOfVariants ?? undefined
      );
    }

    return [];
  }, [cardType, listOfVariants, eventsCount, expressEventsCount, fixedCount]);

  const outcomeCoef = elements[0]?.outcomeCoef ?? 0;
  const date = useMemo(
    () =>
      f
        .getDateTime({ date: cardDate })
        .toFormat(
          `${DATE_FORMATS_TYPES.BETS_HISTORY_DATE} ${DATE_FORMATS_TYPES.BETS_HISTORY_TIME}`
        ),
    [cardDate, f, DATE_FORMATS_TYPES]
  );
  const outcomeCalculation = useOutcomeCalculation();

  const calculatedOutcomeCoef = outcomeCalculation(outcomeCoef);
  const calculatedTotalOdds = outcomeCalculation(totalOdds ?? 0);
  return (
    <Box direction="column" className={styles.container}>
      <Box align="center" justify="between" className={styles.details}>
        <Cell header={t('bets.betsDetails.info.id')} data={cardId} />
        <Cell header={t('bets.betsDetails.info.date')} data={date} />
        <Cell header={t('bets.betsDetails.info.type')} data={type} />
        {cardType === BET_TYPES.SINGLE && (
          <Cell
            header={t('bets.betsDetails.info.odd')}
            data={calculatedOutcomeCoef}
          />
        )}
        {cardType === BET_TYPES.MULTIPLE && (
          <Cell
            header={t('bets.betsDetails.info.totalOdds')}
            data={calculatedTotalOdds}
          />
        )}
        {isShowDetailedTaxDropdown ? (
          <ExpandedTaxes bet={bet} isWin={isWin} />
        ) : (
          <>
            <Cell
              header={t('bets.betsDetails.info.betAmount')}
              data={`${Number(cardSumIn).toFixed(2)} ${currencySymbol}`}
            />
            <Cell
              header={
                isWin
                  ? t('bets.betsDetails.info.payoutAmount')
                  : t('bets.betsDetails.info.toWin')
              }
              data={`${Number(isWin ? cardSumOut : cardSumWin).toFixed(
                2
              )} ${currencySymbol}`}
            />
            {isDisplayPayoutTax && (
              <Cell
                header={t('bets.betsDetails.info.tax')}
                data={
                  cardSumOut
                    ? `${c.formatCurrency(
                        Number(cardSumWin) - Number(cardSumOut)
                      )} ${currencySymbol}`
                    : `0.00 ${currencySymbol}`
                }
              />
            )}
          </>
        )}
      </Box>
      <Box align="center" justify="start" className={styles.state}>
        <AText size="l" color="po_txt_color_3" className={styles.header}>
          {t('bets.betsDetails.info.state')}
        </AText>
        <AText
          breed="B"
          size="l"
          color="po_txt_color_1"
          className={styles.data}
        >
          {cardResultText}
        </AText>
        {enableCashout && cashoutCardId != null && (
          <BetCashout
            betCard={{ ...bet, cardId: cashoutCardId }}
            isBetDetails={true}
            amplitudeEntryPoint="bet-details"
          />
        )}
      </Box>
      {(cardType === BET_TYPES.SYSTEM ||
        cardType === BET_TYPES.MULTI_SYSTEM) && (
        <ExpandedMultiSystem
          cardId={cardId}
          sBidTypes={sBidTypes}
          isExpandedMultiSystem={isExpandedMultiSystem}
          cardCurrency={currencySymbol}
        />
      )}
    </Box>
  );
};
