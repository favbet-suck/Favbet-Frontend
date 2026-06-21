import { isEmpty, isNil } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { useGetNumberOfDecimalPlaces } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { useGetInHouseJackpotDateFormatter } from '../../../../../../hooks/useGetInHouseJackpotDateFormatter';
import { useGetGameByLaunchGameId } from '../../../../../../jackpotsStore';
import { IJackpotNormalized } from '../../../../../../types';
import { formatNumToAmount } from '../../../../../../utils';
import { useGetInHouseJpGameLaunchHandler } from '../../useGetInHouseJpGameLaunchHandler';
import { JackpotGameInfoBlock } from './JackpotGameInfoBlock';

import styles from './index.module.css';

export const JackpotDetailsInfoColumn = ({
  jackpotInfo,
  className = ''
}: {
  jackpotInfo: IJackpotNormalized;
  className?: string;
}) => {
  const { t, c } = useI18n();
  const numberOfDecimalPlaces = useGetNumberOfDecimalPlaces();
  const {
    isShowInHouseJackpotGamesNameAsLink = false
  }: { isShowInHouseJackpotGamesNameAsLink?: boolean } = useOtherSettings();
  const { maxWinner, lastWinner } = jackpotInfo;

  const {
    gameName: maxWinnerGameName,
    providerName: maxWinnerProviderName,
    gameId: maxWinnerGameId,
    providerId: maxWinnerProviderId,
    hasDemoSupport: isGameDemoAvailableMaxWinner
  } = useGetGameByLaunchGameId(String(maxWinner?.gameId ?? ''));
  const {
    gameName: lastWinnerGameName,
    providerName: lastWinnerProviderName,
    gameId: lastWinnerGameId,
    providerId: lastWinnerProviderId,
    hasDemoSupport: isGameDemoAvailableLastWinner
  } = useGetGameByLaunchGameId(String(lastWinner?.gameId ?? ''));

  const onLaunchGame = useGetInHouseJpGameLaunchHandler();
  const formatDate = useGetInHouseJackpotDateFormatter();

  return (
    <Box
      className={`${styles.wrapper} ${className}`}
      direction="column"
      data-role="jackpot-details-info-content"
    >
      {!isNil(jackpotInfo.total) && (
        <Box
          justify="between"
          className={styles.infoRow}
          data-role="jackpot-details-general"
        >
          <AText
            size="m"
            breed="B"
            color="accent_color_3"
            data-role="jackpot-details-info-winners"
          >
            {t('games.jackpot.totalWinners')}
          </AText>
          <AText
            size="m"
            breed="R"
            color="txt_color_4"
            data-role="jackpot-details-info-total"
          >
            {jackpotInfo.total}
          </AText>
        </Box>
      )}
      {jackpotInfo.activationAmount && (
        <>
          <Box className={styles.hr} />
          <Box
            justify="between"
            className={styles.infoRow}
            data-role="jackpot-details-info-activation"
          >
            <AText
              size="m"
              breed="B"
              color="accent_color_3"
              data-role="jackpot-details-info-activation-amount-label"
            >
              {t('games.jackpot.activationAmount')}
            </AText>
            <Box
              align="baseline"
              data-role="jackpot-details-info-activation-amount-container"
            >
              <AText
                size="m"
                breed="R"
                color="txt_color_4"
                className={styles.amount}
                data-role="jackpot-details-info-activation-amount"
              >
                {formatNumToAmount({
                  num: jackpotInfo.convertedActivationAmount ?? 0,
                  numberOfDecimalPlaces
                })}
              </AText>
              <AText
                size="s"
                breed="R"
                color="txt_color_4"
                className={styles.currencySign}
                data-role="jackpot-details-info-activation-currency"
              >
                {c.formatCurrencySymbol(jackpotInfo.convertedCurrency ?? '')}
              </AText>
            </Box>
          </Box>
        </>
      )}
      {!isEmpty(jackpotInfo.maxWinner) && (
        <>
          <Box className={styles.hr} />
          <Box
            className={styles.infoRow}
            direction="column"
            data-role="jackpot-details-info-winner"
          >
            <AText
              size="m"
              breed="B"
              color="accent_color_3"
              data-role="jackpot-details-info-winner-max-label"
            >
              {t('games.jackpot.maxWinner')}
            </AText>
            <Box
              justify="between"
              data-role="jackpot-details-info-winner-max-general-data-container"
            >
              <AText
                size="m"
                breed="RU"
                color="txt_color_4"
                data-role="jackpot-details-info-winner-max-general-data"
              >
                {t('games.jackpot.id')}
                <span>: </span>
                <span>{jackpotInfo.maxWinner.userId}</span>
              </AText>
              <Box
                align="baseline"
                data-role="jackpot-details-info-winner-max-amount-container"
              >
                <AText
                  size="m"
                  breed="R"
                  color="txt_color_4"
                  className={styles.amount}
                  data-role="jackpot-details-info-winner-max-amount"
                >
                  {formatNumToAmount({
                    num: jackpotInfo.maxWinner.convertedAmount || 0,
                    numberOfDecimalPlaces
                  })}
                </AText>
                <AText
                  size="s"
                  breed="R"
                  color="txt_color_4"
                  className={styles.currencySign}
                  data-role="jackpot-details-info-currency"
                >
                  {c.formatCurrencySymbol(jackpotInfo.convertedCurrency ?? '')}
                </AText>
              </Box>
            </Box>
            <AText
              size="m"
              breed="R"
              color="txt_color_4"
              data-role="jackpot-details-info-date"
            >
              {formatDate(jackpotInfo.maxWinner.reportedAt)}
            </AText>
            <JackpotGameInfoBlock
              onLaunchGame={() => {
                onLaunchGame({
                  gameId: maxWinnerGameId,
                  providerId: maxWinnerProviderId,
                  isGameDemoAvailable: isGameDemoAvailableMaxWinner
                });
              }}
              winnerProviderName={maxWinnerProviderName}
              winnerGameName={maxWinnerGameName}
              isShowInHouseJackpotGamesNameAsLink={
                isShowInHouseJackpotGamesNameAsLink
              }
            />
          </Box>
        </>
      )}
      {!isEmpty(jackpotInfo.lastWinner) && (
        <>
          <Box className={styles.hr} />
          <Box
            className={styles.infoRow}
            direction="column"
            data-role="jackpot-info-last-winner-container"
          >
            <AText
              size="m"
              breed="B"
              color="accent_color_3"
              data-role="jackpot-info-last-winner-label"
            >
              {t('games.jackpot.lastWinner')}
            </AText>
            <Box justify="between" data-role="jackpot-info-last-winner-block">
              <AText
                size="m"
                breed="RU"
                color="txt_color_4"
                data-role="jackpot-info-last-winner-general"
              >
                {t('games.jackpot.id')}
                <span>: </span>
                <span>{jackpotInfo.lastWinner.userId}</span>
              </AText>
              <Box
                align="baseline"
                data-role="jackpot-info-last-winner-amount-block"
              >
                <AText
                  size="m"
                  breed="R"
                  color="txt_color_4"
                  className={styles.amount}
                  data-role="jackpot-info-last-winner-amount"
                >
                  {formatNumToAmount({
                    num: jackpotInfo.lastWinner.convertedAmount || 0,
                    numberOfDecimalPlaces
                  })}
                </AText>
                <AText
                  size="s"
                  breed="R"
                  color="txt_color_4"
                  className={styles.currencySign}
                  data-role="jackpot-info-last-winner-currency"
                >
                  {c.formatCurrencySymbol(jackpotInfo.convertedCurrency ?? '')}
                </AText>
              </Box>
            </Box>
            <AText
              size="m"
              breed="R"
              color="txt_color_4"
              data-role="jackpot-info-last-winner-date"
            >
              {formatDate(jackpotInfo.lastWinner.reportedAt)}
            </AText>
            <JackpotGameInfoBlock
              onLaunchGame={() => {
                onLaunchGame({
                  gameId: lastWinnerGameId,
                  providerId: lastWinnerProviderId,
                  isGameDemoAvailable: isGameDemoAvailableLastWinner
                });
              }}
              winnerProviderName={lastWinnerProviderName}
              winnerGameName={lastWinnerGameName}
              isShowInHouseJackpotGamesNameAsLink={
                isShowInHouseJackpotGamesNameAsLink
              }
            />
          </Box>
        </>
      )}
      {isEmpty(jackpotInfo.maxWinner) && isEmpty(jackpotInfo.lastWinner) && (
        <>
          <Box className={styles.hr} />
          <Box
            className={styles.infoRow}
            direction="column"
            data-role="jackpot-info-no-winner-block"
          >
            <AText
              size="l"
              align="center"
              breed="R"
              color="txt_color_4"
              data-role="jackpot-info-no-winner-text"
            >
              {t('games.jackpot.noWinnerYet')}
            </AText>
          </Box>
        </>
      )}
    </Box>
  );
};
