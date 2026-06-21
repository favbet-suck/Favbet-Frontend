import { forwardRef } from 'react';
import { Box } from '@alf/uikit';
import { REAL_MODE, useGetGameURL, useGetLobbyPageUrl } from '@namespace/games';
import { CasinoTypeUnion, INormalizedGame } from '@namespace/games/src/types';
import { GameItem } from '../../../../GameItem';

import styles from './index.module.css';

type CollectionsGamesItemProps = {
  game: INormalizedGame;
  casinoType: CasinoTypeUnion;
};

export const CollectionsGamesItem = forwardRef<
  HTMLDivElement,
  CollectionsGamesItemProps
>(({ game, casinoType }, ref) => {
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
    <Box ref={ref} className={styles.wrapper}>
      <GameItem
        game={game}
        isWideGame={false}
        showTags={false}
        casinoType={casinoType}
        link={gameUrl}
        isLaunchOnTap={true}
        className={styles.gameItem}
      />
    </Box>
  );
});
