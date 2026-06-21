import clsx from 'clsx';
import { isString } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { Amount, TextCopy } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useThemeComponents } from '@namespace/themes';
import { BetCashout } from '../../../../../../../../../../common/BetCashout';
import { DeadHeatDisplay } from '../../../../../../../../../../common/DeadHeatDisplay';
import { StatusIcon } from '../../../../../../../../../../common/StatusIcon';
import type { BetCashoutCard } from '../../../../../../../../../../common/types';
import {
  BET_RESULT_STATUS,
  BET_TYPES
} from '../../../../../../../../../../constants';
import { formatPayout } from '../../../../../../../../../../utils/formatPayout';
import { ShareBet } from '../../../../../../../../../ShareBet';
import {
  BetHeaderClassNames,
  BetsHistoryCard
} from '../../../../../../../../types';
import { BetStatusLine } from '../BetStatusLine';

import styles from '../../index.module.css';

type HeaderDesktopProps = {
  betData: BetsHistoryCard;
  betsCombinationTitle?: string;
  enableCashout?: boolean;
  goToBetDetails: () => void;
  classNames?: BetHeaderClassNames;
};

export const HeaderDesktop = ({
  betData,
  betsCombinationTitle,
  enableCashout,
  goToBetDetails,
  classNames = {}
}: HeaderDesktopProps) => {
  const { BetsHistoryConvertedAmount } = useThemeComponents();
  const { t } = useI18n();

  const {
    cardResult,
    cardType,
    cardDate,
    cardResultText,
    cardSumWin,
    cardCurrency,
    cryptoCurrency,
    cryptoSum,
    cardSumIn,
    cardId,
    cardcontainerCcType,
    walletType,
    effectiveCoefMultiple,
    cryptoRate,
    payout
  } = betData;
  const betCardId = betData.cardId;
  const betCashoutCard: BetCashoutCard | null = betCardId
    ? { ...betData, cardId: betCardId }
    : null;

  const {
    textClass = '',
    titleClass = '',
    copyIconClass = '',
    detailsButtonClass = '',
    copyTextWrapperClass = '',
    cashoutBigWrapperClass = ''
  } = classNames;

  return (
    <>
      <Box align="center" className={styles.container} onClick={goToBetDetails}>
        <Box
          direction="column"
          flexBasis={350}
          onClick={(e) => e.stopPropagation()}
        >
          <Box bottom="xxs" gap="xs">
            <Box align="center">
              <StatusIcon
                cardItemResult={String(cardResult)}
                isDisplayForUndefined={true}
                data-role="bet-status-icon"
              />
            </Box>
            <AText
              color="po_txt_color_1"
              size="m"
              breed="BU"
              data-role="bet-info-general"
              className={titleClass}
            >
              {`${cardResultText} | ${cardType} `}
            </AText>
            <DeadHeatDisplay effectiveCoef={Number(effectiveCoefMultiple)} />
            <AText
              color="po_txt_color_1"
              size="m"
              breed="BU"
              data-role="bet-info-general"
              className={textClass}
            >
              {cardcontainerCcType !== BET_TYPES.MULTI_SYSTEM &&
              isString(betsCombinationTitle)
                ? `${betsCombinationTitle}`
                : ''}
            </AText>
          </Box>
          <TextCopy
            breed="R"
            size="s"
            color="po_txt_color_3"
            textDisplay={`ID: ${cardId}`}
            textCopy={cardId}
            classNames={{
              iconClass: copyIconClass,
              copyTextWrapper: copyTextWrapperClass
            }}
            textNotify="ID"
            dataRoles={{
              dataRoleText: 'bets-history-text-copy-id-text',
              dataRoleIcon: 'bets-history-text-copy-id-icon'
            }}
          />
        </Box>
        <Box align="center" className={styles.detailsContainer}>
          <Box direction="column" flexBasis={200}>
            <AText
              size="xs"
              breed="RU"
              color="po_txt_color_3"
              className={clsx(styles.betInfoTitle, textClass)}
              data-role="bet-date-title"
            >
              {t('bets.betsSport.betsHistory.date')}
            </AText>
            <AText
              data-role="bet-date"
              size="m"
              breed="B"
              color="po_txt_color_1"
            >
              {cardDate}
            </AText>
          </Box>
          {BetsHistoryConvertedAmount ? (
            <BetsHistoryConvertedAmount
              cardSumIn={cardSumIn}
              isNeedLine={true}
              cryptoCurrency={cryptoCurrency}
              cryptoSum={cryptoSum}
            />
          ) : (
            <Box direction="column" flexBasis={125}>
              <AText
                size="xs"
                breed="RU"
                color="po_txt_color_3"
                className={clsx(styles.betInfoTitle, textClass)}
                data-role="bet-amount-title"
              >
                {t('bets.betsSport.betsHistory.stake')}
              </AText>
              <Amount
                className={styles.betInfoAmount}
                amount={cardSumIn}
                data-role="bet-amount"
                currentAmountColor="po_txt_color_1"
                convertedAmountColor="po_txt_color_3"
                currentAmountBreed="B"
                currentAmountSize="m"
                convertedAmountBreed="R"
                additionalFormatting={true}
                disabledSeparator={true}
                walletType={walletType}
                iconStyle={styles.iconStyle}
              />
            </Box>
          )}
          {BetsHistoryConvertedAmount ? (
            <BetsHistoryConvertedAmount
              cardSumWin={cardSumWin}
              cardResult={cardResult}
              cryptoRate={cryptoRate}
              cryptoCurrency={cryptoCurrency}
              isNeedIcon={false}
            />
          ) : (
            <Box direction="column" className={styles.payoutData}>
              <AText
                size="xs"
                breed="RU"
                color="po_txt_color_3"
                data-role="bet-payout-title"
                className={clsx(styles.betInfoTitle, textClass)}
              >
                {t(
                  `bets.betsSport.betsHistory.${
                    cardResult === BET_RESULT_STATUS.UNDEFINED
                      ? 'possiblePayout'
                      : 'payout'
                  }`
                )}
              </AText>
              <Amount
                amount={formatPayout(String(payout), String(cardCurrency))}
                noFormattedAmount={payout ? Number(payout) : 0}
                data-role="bet-payout"
                className={styles.betPayoutAmount}
                currentAmountColor="po_txt_color_1"
                convertedAmountColor="po_txt_color_3"
                currentAmountBreed="B"
                currentAmountSize="m"
                convertedAmountBreed="R"
                additionalFormatting={true}
                disabledSeparator={true}
              />
            </Box>
          )}
          {enableCashout && betCashoutCard && (
            <Box
              flexGrow={1}
              justify="center"
              right="m"
              className={clsx(styles.cashoutBigScreen, cashoutBigWrapperClass)}
              onClick={(e) => e.stopPropagation()}
            >
              <BetCashout
                buttonSize="s"
                betCard={betCashoutCard}
                classNames={{
                  wrapperClassName: styles.cashoutButtonWrapper,
                  buttonClassName: styles.cashoutButton
                }}
                amplitudeEntryPoint="bets"
              />
            </Box>
          )}
          <ShareBet betData={betData} />
          <Box
            data-role="bet-details-button"
            align="center"
            justify="center"
            className={clsx(styles.detailsButton, detailsButtonClass)}
          >
            <Icon
              color="accent_color_7"
              size="xs"
              name="icons/general/nav/go-to"
            />
          </Box>
        </Box>
      </Box>
      <BetStatusLine cardResult={String(cardResult)} />
      {enableCashout && betCashoutCard && (
        <BetCashout
          buttonSize="s"
          betCard={betCashoutCard}
          isBetDetails={true}
          classNames={{
            wrapperClassName: styles.cashoutSmallScreen,
            buttonClassName: styles.cashoutButton
          }}
          amplitudeEntryPoint="bets"
        />
      )}
    </>
  );
};
