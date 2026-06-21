import { isEmpty, isNil } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { useGetNumberOfDecimalPlaces } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { useGetInHouseJackpotDateFormatter } from '../../../../../../hooks/useGetInHouseJackpotDateFormatter';
import { useGetGameByLaunchGameId } from '../../../../../../jackpotsStore';
import { IJackpotNormalized } from '../../../../../../types';
import { formatNumToAmount } from '../../../../../../utils';
import { useGetInHouseJpGameLaunchHandler } from '../../useGetInHouseJpGameLaunchHandler';
import { JackpotItemWinnerGameInfo } from './JackpotItemWinnerGameInfo';

import styles from './index.module.css';

export const JackpotItemInGameDetails = ({
  jackpotInfo,
  isShowInHouseJackpotGamesNameAsLink
}: {
  jackpotInfo: IJackpotNormalized;
  isShowInHouseJackpotGamesNameAsLink: boolean;
}) => {
  const { t, c } = useI18n();
  const { maxWinner, lastWinner } = jackpotInfo;
  const { isDesktop } = useDeviceStore();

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

  const formatDate = useGetInHouseJackpotDateFormatter();
  const numberOfDecimalPlaces = useGetNumberOfDecimalPlaces();
  const onLaunchGame = useGetInHouseJpGameLaunchHandler({
    isLaunchFromGamePage: true
  });

  return (
    <Box
      className={styles.contentWrapper}
      direction="column"
      data-role="jackpot-in-game-item-wrapper"
    >
      {!isNil(jackpotInfo.total) && (
        <Box
          className={styles.infoRow}
          justify="center"
          align="center"
          data-role="jackpot-details-general"
        >
          <AText
            size="s"
            breed="B"
            color="accent_color_3"
            align="center"
            data-role="jackpot-details-info-winners"
          >
            {t('games.jackpot.totalWinners')}
          </AText>
          <AText
            size="s"
            breed="R"
            color="txt_color_4"
            data-role="jackpot-details-info-total"
          >
            &nbsp;
            {jackpotInfo.total}
          </AText>
        </Box>
      )}
      {jackpotInfo.activationAmount && (
        <>
          <Box
            className={styles.hr}
            data-role="jackpot-details-info-separator"
          />
          <Box
            className={styles.infoRow}
            justify="center"
            align="center"
            data-role="jackpot-details-info-activation"
          >
            <AText
              size="s"
              breed="B"
              color="accent_color_3"
              align="center"
              data-role="jackpot-details-info-activation-amount-label"
            >
              {t('games.jackpot.activationAmount')}
            </AText>
            <Box
              align="baseline"
              className={styles.amountCurrencyWrapper}
              data-role="jackpot-details-info-activation-amount-container"
            >
              <AText
                size="s"
                breed="R"
                color="txt_color_4"
                data-role="jackpot-details-info-activation-amount"
              >
                &nbsp;
                {formatNumToAmount({
                  num: jackpotInfo.convertedActivationAmount ?? 0,
                  numberOfDecimalPlaces
                })}
              </AText>
              <AText
                size="s"
                breed="R"
                color="txt_color_4"
                data-role="jackpot-details-info-activation-currency"
              >
                &nbsp;
                {c.formatCurrencySymbol(jackpotInfo.convertedCurrency ?? '')}
              </AText>
            </Box>
          </Box>
        </>
      )}
      {!isEmpty(jackpotInfo.maxWinner) && (
        <>
          <Box
            className={styles.hr}
            data-role="jackpot-details-info-separator"
          />
          <Box
            className={styles.infoRow}
            align="center"
            direction="column"
            data-role="jackpot-details-info-winner"
          >
            <AText
              size="s"
              breed="B"
              color="accent_color_3"
              data-role="jackpot-details-info-winner-max-label"
            >
              {t('games.jackpot.maxWinner')}
            </AText>
            <AText
              size="s"
              breed="RU"
              color="txt_color_4"
              data-role="jackpot-details-info-winner-max-general-data"
            >
              {t('games.jackpot.id')}
              <span>: </span>
              <span data-role="jackpot-info-user-id">
                {jackpotInfo.maxWinner.userId}
              </span>
            </AText>
            <Box
              align="baseline"
              data-role="jackpot-details-info-winner-max-amount-container"
            >
              <AText
                size="s"
                breed="B"
                color="txt_color_4"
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
                data-role="jackpot-details-info-currency"
              >
                &nbsp;
                {c.formatCurrencySymbol(jackpotInfo.convertedCurrency ?? '')}
              </AText>
            </Box>
            <AText
              size="s"
              breed="R"
              color="txt_color_4"
              data-role="jackpot-details-info-date"
            >
              {formatDate(jackpotInfo.maxWinner?.reportedAt)}
            </AText>
            {maxWinnerProviderName && maxWinnerGameName && (
              <JackpotItemWinnerGameInfo
                isShowAsLink={isShowInHouseJackpotGamesNameAsLink && isDesktop}
                onLaunchGame={() =>
                  onLaunchGame({
                    gameId: maxWinnerGameId,
                    providerId: maxWinnerProviderId,
                    isGameDemoAvailable: isGameDemoAvailableMaxWinner
                  })
                }
                gameName={maxWinnerGameName}
                providerName={maxWinnerProviderName}
              />
            )}
          </Box>
        </>
      )}
      {!isEmpty(jackpotInfo.lastWinner) && (
        <>
          <Box
            className={styles.hr}
            data-role="jackpot-details-info-separator"
          />
          <Box
            className={styles.infoRow}
            align="center"
            direction="column"
            data-role="jackpot-info-last-winner-container"
          >
            <AText
              size="s"
              breed="B"
              color="accent_color_3"
              data-role="jackpot-info-last-winner-label"
            >
              {t('games.jackpot.lastWinner')}
            </AText>
            <AText
              size="s"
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
                size="s"
                breed="B"
                color="txt_color_4"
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
                data-role="jackpot-info-last-winner-currency"
              >
                &nbsp;
                {c.formatCurrencySymbol(jackpotInfo.convertedCurrency ?? '')}
              </AText>
            </Box>
            {lastWinnerProviderName && lastWinnerGameName && (
              <JackpotItemWinnerGameInfo
                isShowAsLink={isShowInHouseJackpotGamesNameAsLink && isDesktop}
                onLaunchGame={() =>
                  onLaunchGame({
                    gameId: lastWinnerGameId,
                    providerId: lastWinnerProviderId,
                    isGameDemoAvailable: isGameDemoAvailableLastWinner
                  })
                }
                gameName={lastWinnerGameName}
                providerName={lastWinnerProviderName}
              />
            )}
          </Box>
        </>
      )}
      {isEmpty(jackpotInfo.maxWinner) && isEmpty(jackpotInfo.lastWinner) && (
        <>
          <Box
            className={styles.hr}
            data-role="jackpot-details-info-separator"
          />
          <Box
            className={styles.infoRow}
            direction="column"
            data-role="jackpot-info-no-winner-block"
          >
            <AText
              size="m"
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
