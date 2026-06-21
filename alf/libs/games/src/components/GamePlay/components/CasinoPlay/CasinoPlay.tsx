import { useEffect } from 'react';
import { useParams } from 'react-router';
import clsx from 'clsx';
import { Box, Overlay } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useOtherSettings } from '@namespace/cms';
import { Loader, Meta } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { useFullscreenDiv } from '@namespace/helpers';
import { useHistory, useSearchParams } from '@namespace/router';
import {
  useIsAddictedUser,
  useIsFreeToPlayUser,
  useUserInfoLoaded
} from '@namespace/user/src/store';
import PromoLinks from '../../../../common/Filters/PromoLinks';
import LocalGameFrame from '../../../../common/LocalGameFrame';
import { DEMO_MODE, REAL_MODE } from '../../../../constants';
import { useGetGameURL, useGetLobbyPageUrl } from '../../../../hooks';
import { useGetJackpotWin } from '../../../../jackpotsStore';
import { useProvider } from '../../../../store';
import type {
  CasinoTypeUnion,
  GameModeUnion,
  INormalizedGame
} from '../../../../types';
import { InHouseJackpotWinMessage } from '../../../Jackpot';
import PlayHeader from './components/PlayHeader';
import { UnavailablePlay } from './components/UnavailablePlay';

import styles from './index.module.css';

type Props = {
  config: Record<string, unknown>;
  game: INormalizedGame;
  casinoType: CasinoTypeUnion;
  showInhouseJackpot: boolean;
};

const CasinoPlay = ({
  config,
  game,
  casinoType,
  showInhouseJackpot
}: Props) => {
  const { hasControls }: { hasControls?: boolean } = config;
  const { isDesktop } = useDeviceStore();
  const { isLoggedIn, userInfoLoaded } = useUserInfoLoaded();
  const { gameCode, service } = useParams<{
    gameCode: string;
    service?: string;
  }>();
  const { replace } = useHistory();
  const { playMode }: { playMode?: GameModeUnion } = useSearchParams();
  const normalizedPlayMode: GameModeUnion = playMode ?? DEMO_MODE;
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
  const getGameURL = useGetGameURL();
  const {
    casinoFullScreenProviders
  }: { casinoFullScreenProviders?: string[] } = useOtherSettings();
  const { providerName } = useProvider(game?.provider);
  const isFreeToPlayUser = useIsFreeToPlayUser();
  const isAddictedUser = useIsAddictedUser();
  const jackpotWin = useGetJackpotWin();

  useEffect(() => {
    if (game && userInfoLoaded && gameCode) {
      if (normalizedPlayMode === REAL_MODE && !isLoggedIn) {
        replace(
          getGameURL({
            gameCode,
            gameProvider: game.provider,
            playMode: REAL_MODE,
            serviceURL: lobbyPageUrl,
            type: 'launch'
          })
        );
      } else if (!isDesktop && isFreeToPlayUser) {
        const url = getGameURL({
          gameCode,
          gameProvider: game.provider,
          playMode: normalizedPlayMode,
          serviceURL: lobbyPageUrl,
          type: 'launch'
        });
        logAction(LOG_ACTIONS.CASINO_PLAY_DESKTOP_FROM_MOBILE, {
          gameCode,
          gameProvider: game.provider,
          url
        });
        replace(url);
      }
    }
  }, [
    isLoggedIn,
    normalizedPlayMode,
    game,
    service,
    gameCode,
    isDesktop,
    getGameURL,
    lobbyPageUrl,
    replace,
    isFreeToPlayUser,
    userInfoLoaded
  ]);

  const { divRef, isFullscreen, enterFullscreen } = useFullscreenDiv();

  if (game) {
    const metaParams = [game.gameName, providerName];

    return (
      <Box
        direction="column"
        className={styles.casinoPlay}
        data-role="casino-play-container"
      >
        <Meta replacers={metaParams} isWithOgElements={true} />
        <PromoLinks config={config} />
        <PlayHeader
          casinoType={casinoType}
          game={game}
          hasControls={hasControls}
          serviceURL={lobbyPageUrl}
          enterFullscreen={enterFullscreen}
        />
        {isFreeToPlayUser ||
        (normalizedPlayMode === DEMO_MODE && !isAddictedUser) ? (
          <Box
            className={clsx([
              styles.casinoPlayContent,
              isFullscreen && styles.fullscreenCasinoPlayContent
            ])}
            ref={divRef}
            data-role="casino-play-section-wrapper"
          >
            <LocalGameFrame
              isFullscreen={isFullscreen}
              mode={normalizedPlayMode}
              game={game}
              fullScreenProviders={casinoFullScreenProviders}
              showInhouseJackpot={showInhouseJackpot}
              lobbyPageUrl={lobbyPageUrl}
              gameOverlayComponent={
                jackpotWin ? (
                  <InHouseJackpotWinMessage jackpotWin={jackpotWin} />
                ) : null
              }
              casinoType={casinoType}
            />
          </Box>
        ) : (
          <UnavailablePlay />
        )}
      </Box>
    );
  }

  return (
    <Overlay classNames={{ wrapperClass: styles.loader }}>
      <Loader />
    </Overlay>
  );
};

export default CasinoPlay;
