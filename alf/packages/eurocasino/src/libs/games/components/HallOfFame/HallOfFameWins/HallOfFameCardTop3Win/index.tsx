import clsx from 'clsx';
import { AText, Box, Link } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useGeneralRoutes } from '@namespace/cms';
import { useGetNumberOfDecimalPlaces } from '@namespace/common';
import { formatNumToAmount } from '@namespace/games';
import {
  CamelizedHallOfFameWin,
  INormalizedGame
} from '@namespace/games/src/types'; // TODO: remove direct import after games migrated to TS completely and games.d.ts is deleted
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { useGenerateUlrToLaunchGame } from '../../../../hooks';
import { HallOfFameGameItem } from '../HallOfFameGameItem';
import coins1 from './images/coins1.png';
import coins2 from './images/coins2.png';
import coins3 from './images/coins3.png';

import styles from './index.module.css';

const WIN_PLACE_TO_COINS_BG = {
  1: coins1,
  2: coins2,
  3: coins3
};

type HallOfFameCardTop3WinProps = {
  win: CamelizedHallOfFameWin;
  place: number;
  game: INormalizedGame;
  className?: string;
};

export const HallOfFameCardTop3Win = ({
  win,
  place,
  game,
  className
}: HallOfFameCardTop3WinProps) => {
  const { t, c } = useI18n();
  const { games: gamesRoute } = useGeneralRoutes();
  const { userId, walletAmount, walletCurrency, isCurrentUser } = win;
  const amountColor = isCurrentUser ? 'accent_color_2' : 'txt_color_1';
  const numberOfDecimalPlaces = useGetNumberOfDecimalPlaces();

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
    <Box className={clsx([styles.wrapper, className])}>
      <Box>
        <AText className={styles.numberText}>{place}</AText>
      </Box>
      <Box className={styles.cardWrapper}>
        <Box>
          <Box className={styles.bg} />
          <HallOfFameGameItem
            game={game}
            className={styles.top3GameWrapper}
            link={link}
            onGameClick={handleGameClick}
          />
        </Box>

        <Box
          className={styles.winInfoWrapper}
          padding="ms m"
          direction="column"
          justify="center"
        >
          <AText breed="BU" color="txt_color_1" className={styles.playerText}>
            {isCurrentUser
              ? t('web.halloffame.yourwin')
              : t('web.halloffame.player', [userId])}
          </AText>
          <Box gap="xs" align="baseline" className={styles.amountWrapper}>
            <AText breed="BU" className={styles.amountText} color={amountColor}>
              {formatNumToAmount({
                num: Number(walletAmount),
                showCents: false,
                numberOfDecimalPlaces
              })}
            </AText>
            <AText
              breed="BU"
              color={amountColor}
              className={styles.currencyText}
            >
              {c.formatCurrencySymbol(walletCurrency)}
            </AText>
          </Box>
          <Box>
            {game?.name && (
              <Link
                Component={game?.enabled === false ? AText : LocalizedLink}
                breed="B"
                to={link}
                color="txt_color_1"
                className={styles.gameName}
                onClick={() => handleGameClick()}
              >
                {game?.providerName}: {game?.name}
              </Link>
            )}
          </Box>
        </Box>

        <img
          className={styles.coinsBg}
          src={
            WIN_PLACE_TO_COINS_BG[place as keyof typeof WIN_PLACE_TO_COINS_BG]
          }
          alt="coins bg"
        />
      </Box>
    </Box>
  );
};
