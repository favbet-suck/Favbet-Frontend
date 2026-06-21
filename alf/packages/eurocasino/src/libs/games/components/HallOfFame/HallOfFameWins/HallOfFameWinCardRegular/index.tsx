import clsx from 'clsx';
import { AText, Box, Link } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useGeneralRoutes } from '@namespace/cms';
import { useGetNumberOfDecimalPlaces } from '@namespace/common';
import { useDeviceStore, useScreenSize } from '@namespace/device';
import { formatNumToAmount } from '@namespace/games';
import {
  CamelizedHallOfFameWin,
  INormalizedGame
} from '@namespace/games/src/types'; // TODO: remove direct import after games migrated to TS completely and games.d.ts is deleted
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { useGenerateUlrToLaunchGame } from '../../../../hooks';
import { HallOfFameGameItem } from '../HallOfFameGameItem';

import styles from './index.module.css';

type HallOfFameWinCardRegularProps = {
  win: CamelizedHallOfFameWin;
  place: number;
  game: INormalizedGame;
};

export const HallOfFameWinCardRegular = ({
  win,
  place,
  game
}: HallOfFameWinCardRegularProps) => {
  const { t, c } = useI18n();
  const { userId, walletAmount, walletCurrency, isCurrentUser } = win;
  const amountColor = isCurrentUser ? 'accent_color_2' : 'txt_color_1';
  const numberOfDecimalPlaces = useGetNumberOfDecimalPlaces();
  const { isDesktop } = useDeviceStore();
  const size = useScreenSize(true);
  const isMobileView = size < 768;

  const { games: gamesRoute } = useGeneralRoutes();

  const link = useGenerateUlrToLaunchGame({
    serviceUrl: gamesRoute,
    game
  });

  const handleGameClick = () => {
    const gameData = {
      gameName: game.gameCode,
      casinoProvider: game.provider,
      launchGameId: game.launchGameId,
      gameOrder: place - 1,
      isDemo: false
    };

    logAction(LOG_ACTIONS.OPEN_CASINO_GAME, gameData);
  };

  return (
    <Box
      className={clsx([
        styles.wrapper,
        isCurrentUser && styles.wrapperCurrentUserWin
      ])}
      align="center"
    >
      <Box>
        <AText
          breed="BU"
          color={isCurrentUser ? 'accent_color_6' : 'bg_color_4'}
          className={styles.numberText}
        >
          {place}
        </AText>
      </Box>

      {!isMobileView && (
        <Box
          align="center"
          padding={isCurrentUser && isDesktop ? '0 0 0 s' : 'unset'}
        >
          <AText breed="BU" size="m" color="txt_color_1" align="center">
            {isCurrentUser
              ? t('web.halloffame.yourwin')
              : t('web.halloffame.player', [userId])}
          </AText>
        </Box>
      )}

      <Box className={styles.gameInfoWrapper}>
        <HallOfFameGameItem
          game={game}
          className={styles.regularCardGameWrapper}
          isPlaceholderNameVisible={false}
          link={link}
          onGameClick={handleGameClick}
        />

        <Box className={styles.winInfoWrapper} direction="column" gap="s">
          {isMobileView && (
            <AText breed="BU" size="s" color="txt_color_1">
              {isCurrentUser
                ? t('web.halloffame.yourwin')
                : t('web.halloffame.player', [userId])}
            </AText>
          )}
          {game?.name && (
            <Link
              Component={LocalizedLink}
              breed="B"
              size="s"
              to={link}
              color="txt_color_1"
              className={styles.gameName}
              onClick={handleGameClick}
            >
              {game?.providerName}: {game?.name}
            </Link>
          )}
        </Box>
      </Box>

      <Box
        gap="xs"
        align="baseline"
        justify="end"
        className={styles.amountWrapper}
      >
        <AText breed="BU" color={amountColor} className={styles.amountText}>
          {formatNumToAmount({
            num: Number(walletAmount),
            showCents: false,
            numberOfDecimalPlaces
          })}
        </AText>
        <AText breed="BU" color={amountColor} className={styles.currencyText}>
          {c.formatCurrencySymbol(walletCurrency)}
        </AText>
      </Box>
    </Box>
  );
};
