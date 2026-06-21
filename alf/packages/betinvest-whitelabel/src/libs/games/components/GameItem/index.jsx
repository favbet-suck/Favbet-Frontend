import { forwardRef, useCallback, useRef } from 'react';
import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import { Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import {
  useGamesControlsZustandCtxStore,
  useGetGameLiveDataByLaunchId,
  useGetPragmaticData
} from '@namespace/games';
import { useAddSearchParams } from '@namespace/router';
import { PragmaticLiveInfo } from '../PragmaticLiveInfo';
import { GameHoverContent } from './GameHoverContent';
import { GameImage } from './GameImage';
import { LiveRtpInfo } from './LiveRtpInfo';

import styles from './index.module.css';

export const GameItem = forwardRef(
  (
    {
      game,
      className,
      isLaunchOnTap = false,
      casinoType,
      style = {},
      isLoggedInUser,
      excludedBonusGamesList,
      liveRtpInfo,
      onGameClick,
      link
    },
    ref
  ) => {
    const refer = useRef(null);
    const { isDesktop } = useDeviceStore();
    const addSearchParams = useAddSearchParams();
    const { isPragmaticEnabled } = useGetPragmaticData();
    const controls = useGamesControlsZustandCtxStore();

    const gameLiveData = useGetGameLiveDataByLaunchId(game?.launchGameId);

    const isShowPragmaticData = !isEmpty(gameLiveData) && isPragmaticEnabled;

    const onClick = useCallback(
      (e) => {
        if (!e.metaKey) {
          onGameClick?.({ gameId: game?.gameId, providerId: game?.providerId });
          if (!isDesktop) {
            e.preventDefault();
            addSearchParams({ popupGamePreviewId: game?.gameId }, null, true);
          }
        }
      },
      [onGameClick, isDesktop, game?.gameId, game?.providerId, addSearchParams]
    );

    const setRef = (element) => {
      if (typeof ref === 'function') {
        ref(element);
      } else if (ref) {
        // eslint-disable-next-line no-param-reassign
        ref.current = element;
      }
      refer.current = element;
    };

    return (
      <Box
        className={clsx([className, styles.gameItem])}
        style={style}
        ref={setRef}
        onClick={onClick}
      >
        <Box className={styles.wrapper}>
          <GameImage game={game} />
          {liveRtpInfo && <LiveRtpInfo liveRtpInfo={liveRtpInfo} />}
          {!isLaunchOnTap && !game?.isPlaceholder && isDesktop && (
            <GameHoverContent
              game={game}
              controls={controls}
              className={styles.content}
              isDesktop={isDesktop}
              casinoType={casinoType}
              isLoggedInUser={isLoggedInUser}
              excludedBonusGamesList={excludedBonusGamesList}
              link={link}
            />
          )}
        </Box>
        {isShowPragmaticData && (
          <PragmaticLiveInfo pragmaticLiveData={gameLiveData} />
        )}
      </Box>
    );
  }
);
