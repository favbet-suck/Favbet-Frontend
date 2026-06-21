import clsx from 'clsx';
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
import type {
  BetHeaderClassNames,
  BetsHistoryCard
} from '../../../../../../../../types';
import { BetStatusLine } from '../BetStatusLine';

import styles from '../../index.module.css';

type HeaderMobileProps = {
  betData: BetsHistoryCard;
  betsCombinationTitle?: string;
  enableCashout?: boolean;
  goToBetDetails: () => void;
  classNames?: BetHeaderClassNames;
};

export const HeaderMobile = ({
  betData,
  betsCombinationTitle,
  enableCashout,
  goToBetDetails,
  classNames = {}
}: HeaderMobileProps) => {
  const { t } = useI18n();
  const { BetsHistoryConvertedAmount } = useThemeComponents();

  const {
    cardResult,
    cardType,
    cardDate,
    cardResultText,
    cardSumWin,
    cardCurrency,
    cardSumIn,
    cardId,
    cardcontainerCcType,
    walletType,
    effectiveCoefMultiple,
    cryptoCurrency,
    cryptoSum,
    cryptoRate
  } = betData;
  const betCardId = betData.cardId;
  const betCashoutCard: BetCashoutCard | null = betCardId
    ? { ...betData, cardId: betCardId }
    : null;

  const {
    dateClass = '',
    textClass = '',
    topInfoClass = '',
    copyTextClass = '',
    copyIconClass = '',
    betInfoRowClass = '',
    detailsButtonClass = '',
    copyTextWrapperClass = ''
  } = classNames;

  return (
    <div>
      <Box align="center" gap="s" className={styles.head}>
        <StatusIcon
          cardItemResult={String(cardResult)}
          isDisplayForUndefined={true}
          data-role="bet-status-icon"
        />
        <Box justify="between" align="center" flexBasis="100%">
          <AText
            data-role="bet-info-general"
            color="po_txt_color_1"
            size="m"
            breed="BU"
            className={textClass}
          >
            {`${cardResultText} | ${cardType}`}
          </AText>
          <Box gap="xs">
            <DeadHeatDisplay effectiveCoef={Number(effectiveCoefMultiple)} />
            {cardcontainerCcType !== BET_TYPES.MULTI_SYSTEM && (
              <AText
                data-role="bets-combination-title"
                color="po_txt_color_1"
                size="m"
                breed="BU"
                className={textClass}
              >
                {betsCombinationTitle}
              </AText>
            )}
          </Box>
        </Box>
        <ShareBet betData={betData} />
      </Box>
      <BetStatusLine cardResult={String(cardResult)} />
      <Box direction="column" className={styles.betInfo}>
        <Box
          bottom="xs"
          justify="between"
          flexBasis="100%"
          className={topInfoClass}
        >
          <TextCopy
            breed="R"
            size="s"
            className={copyTextClass}
            classNames={{
              iconClass: copyIconClass,
              copyTextWrapper: copyTextWrapperClass
            }}
            color="po_txt_color_3"
            textDisplay={`ID: ${cardId}`}
            textCopy={cardId}
            textNotify="ID"
            dataRoles={{
              dataRoleText: 'bets-history-text-copy-id-text',
              dataRoleIcon: 'bets-history-text-copy-id-icon'
            }}
          />
          <AText
            size="m"
            data-role="bet-date"
            className={dateClass}
            color="po_txt_color_3"
          >
            {cardDate}
          </AText>
        </Box>
        <Box
          align="center"
          justify="between"
          onClick={goToBetDetails}
          className={clsx(styles.betInfoRow, betInfoRowClass)}
        >
          {BetsHistoryConvertedAmount ? (
            <BetsHistoryConvertedAmount
              isNeedLine={true}
              cardSumIn={cardSumIn}
              cryptoCurrency={cryptoCurrency}
              cryptoSum={cryptoSum}
            />
          ) : (
            <Box direction="column" className={styles.betInfoData}>
              <AText
                size="xs"
                breed="RU"
                color="po_txt_color_3"
                data-role="bet-amount-title"
                className={clsx(styles.betInfoTitle, textClass)}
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
                amount={formatPayout(String(cardSumWin), String(cardCurrency))}
                noFormattedAmount={cardSumWin ? Number(cardSumWin) : 0}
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
      {enableCashout && betCashoutCard && (
        <BetCashout
          buttonSize="l"
          betCard={betCashoutCard}
          classNames={{
            wrapperClassName: styles.cashoutSmallScreen,
            buttonClassName: styles.cashoutButton,
            confirmButtonClassName: styles.confirmCashoutButton
          }}
          amplitudeEntryPoint="bets"
        />
      )}
    </div>
  );
};
