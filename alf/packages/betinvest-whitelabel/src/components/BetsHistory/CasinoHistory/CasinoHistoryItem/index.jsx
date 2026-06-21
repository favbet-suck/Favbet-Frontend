import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import {
  CASINO_BET_DETAILS_RESULT_COLOR,
  CASINO_BET_RESULT_STATUS_ICON_FILL,
  copyBetText,
  formatBetNumber
} from '@namespace/bets';
import { TextCopy } from '@namespace/common';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

export const CasinoHistoryItem = ({
  gameName,
  providerName,
  roundData,
  roundId,
  date,
  translate,
  status,
  isShowBonusIcon,
  isNeedCopy = false
}) => {
  const {
    providerTotalBet,
    walletCurrency,
    providerRefunds,
    providerWins,
    providerFreeSpinWins,
    providerJackpotWins,
    providerTournamentWins
  } = roundData;

  const winResult = [
    ...providerWins,
    ...providerFreeSpinWins,
    ...providerJackpotWins,
    ...providerTournamentWins
  ];

  const copyText = copyBetText({
    roundId,
    gameName,
    providerName,
    date,
    providerTotalBet,
    winResult,
    translate
  });

  return (
    <Box className={styles.containerItem}>
      <Box right="xs">
        <Icon
          size="s"
          data-role="casino-history-item-status"
          color={CASINO_BET_DETAILS_RESULT_COLOR[status]}
          name={`icons/general/state/${CASINO_BET_RESULT_STATUS_ICON_FILL[status]}`}
        />
      </Box>
      <Box direction="column" gap="xs" flexGrow={1}>
        <Box direction="column" gap="s">
          <Box justify="between" align="center" className={styles.header}>
            <Box>
              <AText size="xs" breed="RU" color="po_txt_color_1">
                {`ID ${roundId}`}
              </AText>
              {!isEmpty(providerFreeSpinWins) && (
                <AText size="2xs" breed="R" className={styles.label}>
                  {translate('bets.betsCasino.history.freeSpin')}
                </AText>
              )}
              {!isEmpty(providerJackpotWins) && (
                <AText size="2xs" breed="R" className={styles.label}>
                  {translate('bets.betsCasino.history.jackpot')}
                </AText>
              )}
              {!isEmpty(providerTournamentWins) && (
                <AText size="2xs" breed="R" className={styles.label}>
                  {translate('bets.betsCasino.history.tournament')}
                </AText>
              )}
            </Box>
            <AText
              size="xs"
              breed="R"
              color="po_txt_color_3"
              data-role="casino-history-item-date"
            >
              {date}
            </AText>
          </Box>
          <Box justify="between" gap="m">
            <Box className={styles.wrapper} direction="column" gap="xxs">
              <AText size="s" breed="R" color="po_txt_color_3">
                {translate('bets.betsCasino.history.bet')}
              </AText>
              <Box gap="xs" align="center">
                {isShowBonusIcon && (
                  <Icon size="xs" name="icons/bonuses/bets" />
                )}
                <AText
                  size="s"
                  breed="B"
                  color="po_txt_color_1"
                  data-role="casino-history-item-betSum"
                >
                  {formatBetNumber(providerTotalBet) || 0} {walletCurrency}
                </AText>
              </Box>
            </Box>
            <Box className={styles.verticalLine} />
            <Box
              direction="column"
              className={clsx(styles.wrapper, styles.minWidth)}
            >
              {winResult?.length < 2 ? (
                winResult.map((item, index) => {
                  const key = `${roundId}-win-${index}`;

                  return (
                    <Box
                      gap="xxs"
                      key={key}
                      direction="column"
                      className={styles.wrapper}
                    >
                      <AText
                        size="s"
                        breed="R"
                        color="po_txt_color_3"
                        className={styles.paddingText}
                      >
                        {translate('bets.betsCasino.history.win')}
                      </AText>
                      <AText
                        size="s"
                        breed="B"
                        color="po_txt_color_1"
                        data-role="casino-history-item-win"
                      >
                        {formatBetNumber(item)} {walletCurrency}
                      </AText>
                    </Box>
                  );
                })
              ) : (
                <Box direction="column" gap="xxs">
                  <AText
                    size="s"
                    breed="R"
                    color="po_txt_color_3"
                    className={styles.paddingText}
                  >
                    {translate('bets.betsCasino.history.win')}
                  </AText>
                  <AText
                    className={styles.multiWin}
                    size="s"
                    breed="B"
                    color="po_txt_color_1"
                  >
                    {formatBetNumber(
                      winResult
                        .reduce((total, item) => total + parseFloat(item), 0)
                        .toFixed(2)
                    )}{' '}
                    {walletCurrency}
                  </AText>
                  <AText
                    size="s"
                    breed="B"
                    color="po_txt_color_1"
                    className={styles.multiWin}
                  >
                    {translate('bets.betsCasino.history.roundsWin', [
                      winResult.length
                    ])}
                  </AText>
                </Box>
              )}
              {providerRefunds?.map((item, index) => {
                const key = `${roundId}-refund-${index}`;

                return (
                  <Box key={key}>
                    <AText
                      size="s"
                      breed="R"
                      color="po_txt_color_3"
                      className={styles.paddingText}
                    >
                      {translate('bets.betsCasino.history.refund')}
                    </AText>
                    <AText size="s" breed="B" color="po_txt_color_1">
                      {formatBetNumber(item)} {walletCurrency}
                    </AText>
                  </Box>
                );
              })}
            </Box>
            {isNeedCopy && (
              <TextCopy
                gap="m"
                size="s"
                breed="R"
                textCopy={copyText}
                color="po_txt_color_3"
                classNames={{ copyTextWrapper: styles.textCopy }}
              />
            )}
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
