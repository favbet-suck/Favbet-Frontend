import { forwardRef } from 'react';
import { useGetLobbyPageUrl } from '@namespace/games';
import { CasinoTypeUnion, INormalizedGame } from '@namespace/games/src/types';
import { useGenerateUlrToLaunchGame } from '../../../../hooks';
import { GameItem } from '../../../GameItem';

import styles from './index.module.css';

type JackpotGamesItemProps = {
  game: INormalizedGame;
  casinoType: CasinoTypeUnion;
};

export const JackpotGamesItem = forwardRef<
  HTMLDivElement,
  JackpotGamesItemProps
>(({ game, casinoType }, ref) => {
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);

  const link = useGenerateUlrToLaunchGame({
    serviceUrl: lobbyPageUrl,
    game
  });

  return (
    <GameItem
      ref={ref}
      game={game}
      isWideGame={false}
      showTags={false}
      casinoType={casinoType}
      link={link}
      className={styles.wrapper}
      isLaunchOnTap={true}
      isRenderDefaultImgTag={true}
      isImageDraggable={false}
    />
  );
});
