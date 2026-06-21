import { useMemo } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import {
  TextCopy,
  useGetCurrencySymbol,
  useGetFormattedAmount,
  useOutcomeCalculation
} from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { useThemeComponents } from '@namespace/themes';
import { BetCashout } from '../../../../common/BetCashout';
import { DeadHeatDisplay } from '../../../../common/DeadHeatDisplay';
import {
  BET_RESULT_STATUS,
  BET_TYPES,
  CHANCE_BET
} from '../../../../constants';
import { BetElement, BetItem } from '../../../../store';
import { formatType } from '../../../../utils/formatType';
import { getMultiSystemVariants } from '../../../../utils/getMultiSystemVariants';
import { getTotalOdds } from '../../../../utils/getTotalOdds';
import { ShareBet } from '../../../ShareBet';
import { ResultIcon } from '../DetailsInfoBlock/components/ResultIcon';
import { Cell } from './components/Cell';
import { Combinations } from './components/Combinations';
import { ExpandedTaxes } from './components/ExpandedTaxes';

import styles from './index.module.css';

type BetDetailsInfoElement = BetElement;

type BetDetailsInfoBet = BetItem & {
  elements?: BetDetailsInfoElement[];
  cardcontainerCcType?: number | string;
  eventsCount?: number;
  expressEventsCount?: number;
  cardDt?: number;
  listOfVariants?: Array<number | string>;
  cardCoef?: number | string;
  cardSumIn?: number | string;
  cardSumOut?: number | string;
  cardSumWin?: number | string;
  cardCurrency?: string;
  secondChanceCandidate?: boolean;
  riskFree?: boolean;
  effectiveCoefMultiple?: number;
  cryptoCurrency?: string;
  cryptoRate?: number | string;
  cryptoSum?: number | string;
  extra?: { cardSumIn?: number | string };
};

type BetDetailsInfoClassNames = {
  itemClass?: string;
  stateClass?: string;
  statusClass?: string;
  detailsClass?: string;
  containerClass?: string;
  cashoutButtonClass?: string;
};

type BetDetailsInfoProps = {
  bet: BetDetailsInfoBet;
  cardId?: number | string;
  isNeedCombination?: boolean;
  isTaxesEnabled?: boolean;
  isShowDetailedTaxDropdown?: boolean;
  shouldCalculateCoef?: boolean;
  enableCashout?: boolean;
  isExpandedMultiSystem?: boolean;
  isShowBetDetailsCombinationsTaxLabel?: boolean;
  classNames?: BetDetailsInfoClassNames;
};

export const BetDetailsInfo = ({
  bet,
  cardId,
  isNeedCombination,
  isTaxesEnabled = false,
  isShowDetailedTaxDropdown = false,
  shouldCalculateCoef = false,
  enableCashout,
  isExpandedMultiSystem = false,
  isShowBetDetailsCombinationsTaxLabel = false,
  classNames = {}
}: BetDetailsInfoProps) => {
  const { f, t, c } = useI18n();
  const DATE_FORMATS_TYPES = f.getFormats();
  const {
    cardcontainerCcType: cardType,
    eventsCount,
    expressEventsCount,
    cardDt: cardDate = 0,
    listOfVariants,
    elements = [],
    cardResult = BET_RESULT_STATUS.UNDEFINED,
    cardCoef,
    cardSumIn = 0,
    cardSumOut = 0,
    cardSumWin = 0,
    cardCurrency,
    secondChanceCandidate: isChanceBet,
    riskFree,
    effectiveCoefMultiple = 0,
    cryptoCurrency,
    cryptoRate,
    cryptoSum
  } = bet;
  const getCurrencySymbol = useGetCurrencySymbol();
  const currencySymbol = getCurrencySymbol(cardCurrency);
  const isSettledBet = cardResult !== BET_RESULT_STATUS.UNDEFINED;
  const isWin = cardResult === BET_RESULT_STATUS.WIN;
  const isDisplayPayoutTax = isTaxesEnabled && isSettledBet && isWin;
  const totalOdds = useMemo(() => {
    if (shouldCalculateCoef) {
      return getTotalOdds(elements, Number(cardCoef ?? 0));
    }

    return cardCoef;
  }, [shouldCalculateCoef, elements, cardCoef]);
  const type = t(
    `bets.betsDetails.info.bidType.${
      isChanceBet ? CHANCE_BET : formatType(Number(cardType))
    }`
  );

  const { BetsHistoryConvertedAmount } = useThemeComponents();

  const fixedCount = useMemo(
    () => elements.filter(({ fixed }) => fixed).length,
    [elements]
  );
  const sBidTypes = useMemo(() => {
    if (cardType === BET_TYPES.SYSTEM) {
      return [`${expressEventsCount}/${eventsCount}`];
    }
    if (cardType === BET_TYPES.MULTI_SYSTEM) {
      return getMultiSystemVariants(
        Number(eventsCount),
        fixedCount,
        listOfVariants
      );
    }

    return [];
  }, [cardType, listOfVariants, eventsCount, expressEventsCount, fixedCount]);

  const { outcomeCoef, effectiveCoef } = elements[0] || {};
  const date = useMemo(
    () =>
      f
        .getDateTime({ date: cardDate * 1000 })
        .toFormat(
          `${DATE_FORMATS_TYPES.BETS_HISTORY_DATE} ${DATE_FORMATS_TYPES.BETS_HISTORY_TIME}`
        ),
    [cardDate, f, DATE_FORMATS_TYPES]
  );

  const {
    itemClass = '',
    stateClass = '',
    statusClass = '',
    detailsClass = '',
    containerClass = '',
    cashoutButtonClass = ''
  } = classNames;

  const getFormattedAmount = useGetFormattedAmount();
  const outcomeCalculation = useOutcomeCalculation();
  const cashoutCardId = String(cardId || bet.cardId);

  return (
    <Box direction="column" className={clsx(styles.container, containerClass)}>
      <Box
        align="center"
        justify="between"
        className={clsx(styles.details, detailsClass)}
      >
        <Cell
          header={t('bets.betsDetails.info.id')}
          data={cardId}
          dataRoles={{
            wrapperDataRole: 'bet-id-wrapper',
            titleDataRole: 'bet-id-title',
            infoDataRole: 'bet-id'
          }}
          className={itemClass}
          icon={
            <TextCopy
              iconSize="xs"
              gap="xs"
              color="po_txt_color_1"
              textCopy={String(cardId ?? '')}
              textNotify="ID"
              dataRoles={{
                dataRoleText: 'bet-text-copy-text',
                dataRoleIcon: 'bet-text-copy-icon'
              }}
            />
          }
        />
        <Cell
          header={t('bets.betsDetails.info.date')}
          data={date}
          className={itemClass}
          dataRoles={{
            wrapperDataRole: 'bet-date-wrapper',
            titleDataRole: 'bet-date-title',
            infoDataRole: 'bet-date'
          }}
        />
        <Cell
          header={t('bets.betsDetails.info.type')}
          data={type}
          className={itemClass}
          dataRoles={{
            wrapperDataRole: 'bet-type-wrapper',
            titleDataRole: 'bet-type-title',
            infoDataRole: 'bet-type'
          }}
        />
        {cardType === BET_TYPES.SINGLE && (
          <Cell
            className={itemClass}
            dataRoles={{
              wrapperDataRole: 'bet-coef-wrapper',
              titleDataRole: 'bet-coef-title',
              infoDataRole: 'bet-coef'
            }}
            header={t('bets.betsDetails.info.odd')}
            data={
              <Box gap="xs">
                <DeadHeatDisplay
                  effectiveCoef={Number(effectiveCoef ?? 0)}
                  size="l"
                />
                {outcomeCalculation(outcomeCoef)}
              </Box>
            }
          />
        )}
        {cardType === BET_TYPES.MULTIPLE && (
          <Cell
            className={itemClass}
            dataRoles={{
              wrapperDataRole: 'bet-total-odds-wrapper',
              titleDataRole: 'bet-total-odds-title',
              infoDataRole: 'bet-total-odds'
            }}
            header={t('bets.betsDetails.info.totalOdds')}
            data={
              <Box gap="xs">
                <DeadHeatDisplay
                  effectiveCoef={Number(effectiveCoefMultiple ?? 0)}
                  size="l"
                />
                {outcomeCalculation(totalOdds)}
              </Box>
            }
          />
        )}
        {cardType === BET_TYPES.SYSTEM && (
          <Cell
            className={itemClass}
            dataRoles={{
              wrapperDataRole: 'bet-system-combination-wrapper',
              titleDataRole: 'bet-system-combination-title',
              infoDataRole: 'bet-system-combination'
            }}
            header={t('bets.betsDetails.info.system.combination')}
            data={sBidTypes}
          />
        )}
        {isShowDetailedTaxDropdown ? (
          <ExpandedTaxes bet={bet} isWin={isWin} />
        ) : (
          <>
            {BetsHistoryConvertedAmount ? (
              <BetsHistoryConvertedAmount
                cardCurrency={cardCurrency}
                isNeedIcon={false}
                isDetailPage={true}
                cardSumIn={cardSumIn}
                cryptoCurrency={cryptoCurrency}
                cryptoSum={cryptoSum}
              />
            ) : (
              <Cell
                className={itemClass}
                dataRoles={{
                  wrapperDataRole: 'bet-amount-wrapper',
                  titleDataRole: 'bet-amount-title',
                  infoDataRole: 'bet-amount'
                }}
                header={t('bets.betsDetails.info.betAmount')}
                data={`${getFormattedAmount(cardSumIn)} ${currencySymbol}`}
              />
            )}
            {BetsHistoryConvertedAmount ? (
              <BetsHistoryConvertedAmount
                cardSumWin={cardSumWin}
                cardResult={cardResult}
                cryptoRate={cryptoRate}
                cardCurrency={cardCurrency}
                cryptoCurrency={cryptoCurrency}
                isNeedIcon={false}
                isDetailPage={true}
              />
            ) : (
              <Cell
                className={itemClass}
                dataRoles={{
                  wrapperDataRole: 'bet-payout-wrapper',
                  titleDataRole: 'bet-payout-title',
                  infoDataRole: 'bet-payout'
                }}
                header={
                  isSettledBet
                    ? t('bets.betsDetails.info.payoutAmount')
                    : t('bets.betsDetails.info.toWin')
                }
                data={`${getFormattedAmount(
                  isSettledBet ? cardSumOut : cardSumWin
                )} ${currencySymbol}`}
              />
            )}
            {isDisplayPayoutTax && (
              <Cell
                className={itemClass}
                dataRoles={{
                  wrapperDataRole: 'bet-txt-wrapper',
                  titleDataRole: 'bet-txt-title',
                  infoDataRole: 'bet-tax'
                }}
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
      <Box
        align="center"
        justify="start"
        className={clsx(styles.state, stateClass)}
      >
        <AText
          data-role="bet-status-title"
          size="l"
          color="po_txt_color_3"
          className={styles.header}
        >
          {t('bets.betsDetails.info.state')}
        </AText>
        <ResultIcon
          eventResult={bet.cardResult ?? BET_RESULT_STATUS.UNDEFINED}
          size="xs"
        />
        <AText
          breed="BU"
          size="l"
          color="po_txt_color_1"
          className={clsx(styles.data, statusClass)}
          data-role="bet-status"
        >
          {t(`bets.details.result.${String(cardResult).toLowerCase()}`)}
        </AText>
        {riskFree && (
          <Box className={styles.riskFreeLabelWrapper}>
            <AText breed="BU" size="s" className={styles.riskFreeLabel}>
              {t('bets.details.riskFree')}
            </AText>
          </Box>
        )}
        <ShareBet betData={bet} withLabel={true} className={styles.shareBet} />
        {enableCashout && (
          <BetCashout
            betCard={{ ...bet, cardId: cashoutCardId }}
            isBetDetails={true}
            amplitudeEntryPoint="bet-details"
            classNames={{
              wrapperClassName: cashoutButtonClass
            }}
          />
        )}
      </Box>
      {(cardType === BET_TYPES.SYSTEM || cardType === BET_TYPES.MULTI_SYSTEM) &&
        isNeedCombination && (
          <Combinations
            cardId={cardId}
            sBidTypes={sBidTypes}
            isExpandedMultiSystem={isExpandedMultiSystem}
            isShowBetDetailsCombinationsTaxLabel={
              isShowBetDetailsCombinationsTaxLabel
            }
            cardCurrency={currencySymbol}
          />
        )}
    </Box>
  );
};
