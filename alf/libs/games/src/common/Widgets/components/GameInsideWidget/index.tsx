import { FC, MouseEventHandler } from 'react';
import { Box } from '@alf/uikit';
import { REAL_MODE } from '../../../../constants';
import { useGetGameURL, useGetLobbyPageUrl } from '../../../../hooks';
import { CasinoTypeUnion, INormalizedGame } from '../../../../types';
import Game from '../../../Game';

import styles from './index.module.css';

type GameInsideWidgetPropsType = {
  game: INormalizedGame;
  casinoType: CasinoTypeUnion;
  onClick?: MouseEventHandler<HTMLElement>;
  index: number;
};

export const GameInsideWidget: FC<GameInsideWidgetPropsType> = ({
  game,
  casinoType,
  onClick,
  index
}) => {
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
  const getGameURL = useGetGameURL();

  const { providerId, gameId } = game;

  const gameUrl = getGameURL({
    gameCode: gameId,
    gameProvider: providerId,
    playMode: REAL_MODE,
    serviceURL: lobbyPageUrl,
    type: 'launch'
  });
  return (
    <Box
      className={styles.wrapper}
      onClick={(e) => {
        e.stopPropagation();
        e.preventDefault();
        onClick?.(e);
      }}
      data-role="mini-game-wrapper"
    >
      <Game
        game={game}
        isWideGame={false}
        showTags={false}
        casinoType={casinoType}
        link={gameUrl}
        isLaunchOnTap={true}
        className={styles.gameItem}
        index={index}
        gameWrapperClassName={styles.gameWrapperClassName}
        turnOffJackpotTickers={true}
        dontShowGameNameForced={true}
      />
    </Box>
  );
};
