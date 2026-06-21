import { isEmpty } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import {
  CASINO_BET_DETAILS_RESULT_COLOR,
  CASINO_BET_RESULT_STATUS_ICON_FILL
} from '@namespace/bets';
import { TextCopy } from '@namespace/common';
import { Icon } from '@namespace/icons2';
import { useFiatExchange } from '@namespace/user';
import { useBettingCurrency } from '@namespace/user/src/store';

import styles from './index.module.css';

export const CasinoHistoryItem = ({
  roundData,
  roundId,
  date,
  translate,
  status,
  isShowBonusIcon,
  isNeedCopy = false
}) => {
  const bettingCurrency = useBettingCurrency();

  const {
    walletTotalBet = [0],
    walletFreeSpinWins = [0],
    walletJackpotWins = [0],
    walletTournamentWins = [0],
    walletWins = [0],
    walletRefunds = [0],
    walletCurrency = ''
  } = roundData;

  const { convertToFiat } = useFiatExchange();

  const winResult = [
    ...walletWins,
    ...walletFreeSpinWins,
    ...walletJackpotWins,
    ...walletTournamentWins
  ];

  const totalBetInFiat = convertToFiat(walletTotalBet, walletCurrency);

  return (
    <Box className={styles.containerItem}>
      <Box right="xs">
        <Icon
          data-role="casino-history-item-status"
          size="s"
          color={CASINO_BET_DETAILS_RESULT_COLOR[status]}
          name={`icons/general/state/${CASINO_BET_RESULT_STATUS_ICON_FILL[status]}`}
        />
      </Box>
      <Box direction="column" gap="xs" flexGrow={1}>
        <Box direction="column" gap="s">
          <Box justify="between">
            <Box top="xxs">
              <AText size="xs" breed="RU" color="po_txt_color_1">
                {`ID ${roundId}`}
              </AText>
              {!isEmpty(walletFreeSpinWins) && (
                <AText size="2xs" breed="R" className={styles.label}>
                  {translate('bets.betsCasino.history.freeSpin')}
                </AText>
              )}
              {!isEmpty(walletJackpotWins) && (
                <AText size="2xs" breed="R" className={styles.label}>
                  {translate('bets.betsCasino.history.jackpot')}
                </AText>
              )}
              {!isEmpty(walletTournamentWins) && (
                <AText size="2xs" breed="R" className={styles.label}>
                  {translate('bets.betsCasino.history.tournament')}
                </AText>
              )}
            </Box>
            <AText
              data-role="casino-history-item-date"
              size="xs"
              breed="R"
              color="po_txt_color_3"
            >
              {date}
            </AText>
          </Box>
          <Box justify="between" gap="m">
            <Box align="start">
              <img
                size="m"
                width="24px"
                alt=""
                src={`/minio/currencies/wallets/${walletCurrency}.svg`}
              />
            </Box>
            <Box className={styles.wrapperResult} direction="column" gap="xxs">
              <AText size="s" breed="R" color="po_txt_color_3">
                {translate('bets.betsCasino.history.bet')}
              </AText>
              <Box gap="xs">
                {isShowBonusIcon && (
                  <Icon size="xs" name="icons/bonuses/bets" />
                )}
                <Box gap="xs" className={styles.roundsWrapper}>
                  <AText size="s" breed="B" color="po_txt_color_1">
                    {`${totalBetInFiat || 0} ${bettingCurrency}`}
                  </AText>
                  <AText
                    className={styles.cryptoCurrency}
                    size="xs"
                    breed="R"
                    color="po_txt_color_1"
                    data-role="casino-history-item-betSum-crypto-currency"
                  >
                    {`${walletTotalBet || 0} ${walletCurrency}`}
                  </AText>
                </Box>
              </Box>
            </Box>
            <Box className={styles.verticalLine} />
            <Box direction="column" gap="xxs" className={styles.wrapperResult}>
              {!isEmpty(winResult) && (
                <AText size="s" breed="R" color="po_txt_color_3">
                  {translate('bets.betsCasino.history.win')}
                </AText>
              )}
              {winResult?.length < 4 ? (
                winResult.map((item, index) => {
                  const key = `${roundId}-win-${index}`;
                  return (
                    <Box key={key} gap="xs" className={styles.roundsWrapper}>
                      <AText size="s" breed="B" color="po_txt_color_1">
                        {`${convertToFiat(
                          item,
                          walletCurrency
                        )} ${bettingCurrency}`}
                      </AText>
                      <AText
                        className={styles.cryptoCurrency}
                        size="xs"
                        breed="R"
                        color="po_txt_color_1"
                        data-role="casino-history-item-betSum-crypto-currency"
                      >
                        {`${item || 0} ${walletCurrency}`}
                      </AText>
                    </Box>
                  );
                })
              ) : (
                <>
                  <Box gap="xs" className={styles.roundsWrapper}>
                    <AText
                      className={styles.multiWin}
                      size="s"
                      breed="B"
                      color="po_txt_color_1"
                    >
                      {`${convertToFiat(
                        winResult.reduce(
                          (total, item) => total + parseFloat(item),
                          0
                        ),
                        walletCurrency
                      )} ${bettingCurrency}`}
                    </AText>
                    <AText
                      className={styles.cryptoCurrency}
                      size="xs"
                      breed="R"
                      color="po_txt_color_1"
                      data-role="casino-history-item-betSum-crypto-currency"
                    >
                      {`${
                        winResult
                          .reduce((total, item) => total + parseFloat(item), 0)
                          .toFixed(8) || 0
                      } ${walletCurrency}`}
                    </AText>
                  </Box>
                  <AText
                    className={styles.multiWin}
                    size="s"
                    breed="B"
                    color="po_txt_color_1"
                  >
                    {translate('bets.betsCasino.history.roundsWin', [
                      winResult.length
                    ])}
                  </AText>
                </>
              )}
              {walletRefunds?.length > 0 && (
                <>
                  <AText size="s" breed="R" color="po_txt_color_3">
                    {translate('bets.betsCasino.history.refund')}
                  </AText>
                  {walletRefunds?.map((item, index) => {
                    const key = `${roundId}-refund-${index}`;
                    return (
                      <Box key={key} gap="xs" className={styles.roundsWrapper}>
                        <AText size="s" breed="B" color="po_txt_color_1">
                          {`${convertToFiat(
                            item,
                            walletCurrency
                          )} ${bettingCurrency}`}
                        </AText>
                        <AText
                          className={styles.cryptoCurrency}
                          size="xs"
                          breed="R"
                          color="po_txt_color_1"
                          data-role="casino-history-item-betSum-crypto-currency"
                        >
                          {`${item} ${walletCurrency}`}
                        </AText>
                      </Box>
                    );
                  })}
                </>
              )}
            </Box>
            {isNeedCopy && (
              <TextCopy
                classNames={{ copyTextWrapper: styles.textCopy }}
                breed="R"
                size="s"
                color="po_txt_color_3"
                textCopy={roundId}
                gap="m"
              />
            )}
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
