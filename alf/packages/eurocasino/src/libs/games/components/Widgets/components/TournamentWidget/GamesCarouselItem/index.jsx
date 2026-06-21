import { forwardRef } from 'react';
import { Box } from '@alf/uikit';
import { useGetLobbyPageUrl } from '@namespace/games';
import { useGenerateUlrToLaunchGame } from '../../../../../hooks';
import { GameItem } from '../../../../GameItem';

import styles from './index.module.css';

export const GamesCarouselItem = forwardRef(({ game, casinoType }, ref) => {
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);

  const link = useGenerateUlrToLaunchGame({
    serviceUrl: lobbyPageUrl,
    game
  });

  return (
    <Box ref={ref} className={styles.wrapper}>
      <GameItem
        game={game}
        isWideGame={false}
        showTags={false}
        casinoType={casinoType}
        link={link}
        isLaunchOnTap={true}
        className={styles.gameItem}
        isRenderDefaultImgTag={true}
        isImageDraggable={false}
      />
    </Box>
  );
});
