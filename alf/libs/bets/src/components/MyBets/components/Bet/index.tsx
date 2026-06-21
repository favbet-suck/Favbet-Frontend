import { useMemo } from 'react';
import { AText, Box } from '@alf/uikit';
import { useOutcomeCalculation } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { BetCashout } from '../../../../common/BetCashout';
import { BetInfo } from '../../../../common/BetInfo';
import { BetItem } from '../../../../common/BetItem';
import { DeadHeatDisplay } from '../../../../common/DeadHeatDisplay';
import { StatusIcon } from '../../../../common/StatusIcon';
import { BET_ITEM_PLACE, BET_TYPES } from '../../../../constants';
import { BetItem as BetItemType } from '../../../../store/types';
import { formatType } from '../../../../utils/formatType';
import { getMultiSystemVariants } from '../../../../utils/getMultiSystemVariants';
import { getTotalOdds } from '../../../../utils/getTotalOdds';
import { ShareBet } from '../../../ShareBet';

import styles from './index.module.css';

type BetProps = {
  betData: BetItemType;
  isBetSlip?: boolean;
  settled?: boolean;
  isShowOddsType?: boolean;
  isConvertOutcomeName?: boolean;
  enableCashout?: boolean;
};

export const Bet = ({
  betData,
  isBetSlip = false,
  settled = false,
  isShowOddsType,
  isConvertOutcomeName,
  enableCashout
}: BetProps) => {
  const { t } = useI18n();
  const {
    elements: outcomes = [],
    cardCoefType,
    cardSumIn,
    cardSumWin = 0,
    cardSumOut = 0,
    cardResult,
    cardcontainerCcType,
    expressEventsCount,
    eventsCount,
    listOfVariants,
    cardCoef,
    cardCurrency = '',
    effectiveCoefMultiple,
    cryptoSum,
    cryptoCurrency,
    cryptoRate,
    extra: { taxSumOut = 0 } = {}
  } = betData;

  const title = useMemo(
    () => t(`betslip.title.${formatType(Number(cardcontainerCcType))}`),
    [cardcontainerCcType, t]
  );

  const summaryCoefficient = useMemo(
    () => getTotalOdds(outcomes, Number(cardCoef)),
    [outcomes]
  );
  const outcomeCalculation = useOutcomeCalculation();
  const titleValue = useMemo(() => {
    if (outcomes.length > 1) {
      if (cardcontainerCcType === BET_TYPES.SYSTEM) {
        return `${expressEventsCount}/${eventsCount}`;
      }
      if (cardcontainerCcType === BET_TYPES.MULTI_SYSTEM) {
        const fixedCount = outcomes.filter(({ fixed }) => fixed).length;
        return eventsCount && listOfVariants && fixedCount
          ? getMultiSystemVariants(
              eventsCount,
              fixedCount,
              listOfVariants
            ).join(', ')
          : '';
      }

      return summaryCoefficient && outcomeCalculation(summaryCoefficient);
    }

    return null;
  }, [
    outcomes,
    expressEventsCount,
    eventsCount,
    cardcontainerCcType,
    summaryCoefficient,
    listOfVariants
  ]);

  const result = useMemo(
    () => (settled ? cardSumOut : Number(cardSumWin) - Number(taxSumOut)),
    [cardSumOut, cardSumWin, taxSumOut, settled]
  );

  return (
    Object.keys(betData).length > 0 && (
      <Box bottom="s" className={styles.bet} data-role="bet-wrapper">
        <Box
          data-role="bet-status-title"
          padding="s s xs"
          align="center"
          justify="between"
          className={styles.title}
        >
          <Box flexShrink={0} gap="s" className={styles.titleBlock}>
            <StatusIcon cardItemResult={cardResult} />
            <AText
              breed="BU"
              size="s"
              color="betslip_txt_color_5"
              data-role="bet-status-title-text"
            >
              {title}
            </AText>
          </Box>
          <Box gap="xs" align="center">
            <DeadHeatDisplay
              effectiveCoef={Number(effectiveCoefMultiple)}
              size="s"
            />
            <AText breed="B" size="s" color="betslip_txt_color_5">
              {titleValue}
            </AText>
            <ShareBet betData={betData} padding="xs" />
          </Box>
        </Box>
        {outcomes.map((item, index) => {
          const { outcomeId } = item;

          return (
            <Box
              padding="xs 0"
              key={outcomeId ?? index}
              className={styles.betItem}
            >
              <BetItem
                cardItemResult={item.carditemResult}
                place={BET_ITEM_PLACE.BET_SLIP}
                cardCoefType={cardCoefType}
                isShowOddsType={isShowOddsType}
                isConvertOutcomeName={isConvertOutcomeName}
                cardType={cardcontainerCcType}
                marketName={item.marketName}
                resultTypeName={item.resultTypeName}
                eventDt={item.eventDt}
                eventName={item.eventName}
                outcomeName={item.outcomeName}
                outcomeCoef={item.outcomeCoef}
                serviceId={item.serviceId}
                sportId={item.sportId}
                marketTemplateId={item.marketTemplateId}
                fixed={item.fixed}
                isBonus={item.isBonus}
                effectiveCoef={Number(item.effectiveCoef)}
                categoryId={item.categoryId}
                eventId={item.eventId}
              />
            </Box>
          );
        })}
        <BetInfo
          cardSumIn={cardSumIn}
          cardSumWin={Number(cardSumWin) - Number(taxSumOut)}
          cardCurrency={cardCurrency}
          resultKey={settled ? 'winLose' : 'toWin'}
          result={result}
          cryptoSum={cryptoSum}
          cryptoCurrency={cryptoCurrency}
          cryptoRate={cryptoRate}
          cardResult={cardResult}
        />
        {enableCashout && (
          <Box flexGrow={1} justify="center">
            <BetCashout
              betCard={{
                cardId: betData.cardId ?? '',
                cardCurrency,
                cashout: betData.cashout,
                extra: betData.extra,
                cardcontainerCcType,
                elements: betData.elements,
                cardSumIn
              }}
              isBetSlip={isBetSlip}
              classNames={{
                wrapperClassName: styles.cashoutButtonWrapper,
                buttonClassName: styles.cashoutButton
              }}
              amplitudeEntryPoint="betslip"
            />
          </Box>
        )}
      </Box>
    )
  );
};
