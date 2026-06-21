import { forwardRef, useCallback, useRef } from 'react';
import clsx from 'clsx';
import { isEmpty, noop } from 'lodash-es';
import { Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import {
  GameTags,
  REAL_MODE,
  useGamesControlsZustandCtxStore,
  useGetGameLiveDataByLaunchId,
  useGetGameURL,
  useGetPragmaticData,
  useNavigateToGameLaunch
} from '@namespace/games';
import { useAddSearchParams, useSearchParams } from '@namespace/router';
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
      index,
      casinoType,
      style = {},
      isLoggedInUser,
      excludedBonusGamesList,
      liveRtpInfo,
      showTags,
      gameTags,
      onGameClick = noop,
      link,
      isGameCardMinimised
    },
    ref
  ) => {
    const refer = useRef(null);
    const { isDesktop } = useDeviceStore();
    const addSearchParams = useAddSearchParams();
    const { popupGamePreviewId } = useSearchParams();
    const { isPragmaticEnabled } = useGetPragmaticData();
    const controls = useGamesControlsZustandCtxStore();
    const navigateToGameLaunch = useNavigateToGameLaunch();

    const gameLiveData = useGetGameLiveDataByLaunchId(game?.launchGameId);
    const preparedGameTags = isGameCardMinimised
      ? game?.tags?.slice(0, 1)
      : game?.tags;
    const isShowPragmaticData = !isEmpty(gameLiveData) && isPragmaticEnabled;
    const getGameURL = useGetGameURL();
    const gameUrl = getGameURL({
      gameCode: game.gameCode,
      gameProvider: game.provider,
      playMode: REAL_MODE,
      serviceURL: controls.serviceURL,
      type: 'launch'
    });
    const onClick = useCallback(
      (e) => {
        if (isLaunchOnTap && link) {
          e.preventDefault();
          e.stopPropagation();

          onGameClick({
            gameName: game.gameCode,
            casinoProvider: game.provider,
            casinoType
          });

          navigateToGameLaunch(gameUrl);

          return;
        }

        if (!isDesktop) {
          addSearchParams(
            { popupGamePreviewId: game?.gameId },
            null,
            !popupGamePreviewId
          );
        }
      },
      [
        gameUrl,
        isLaunchOnTap,
        isDesktop,
        addSearchParams,
        onGameClick,
        game?.gameId,
        popupGamePreviewId,
        navigateToGameLaunch
      ]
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
          {showTags && !liveRtpInfo && preparedGameTags?.length ? (
            <GameTags
              tags={preparedGameTags}
              gameTags={gameTags}
              classNames={{
                tagsWrapperClassName: styles.tagsWrapper,
                tagsContainerClassName: styles.tagsContainer,
                tagIconWrapperClassName: styles.tagIconWrapper,
                tagIconClassName: styles.tagIcon
              }}
            />
          ) : null}
          {liveRtpInfo && <LiveRtpInfo liveRtpInfo={liveRtpInfo} />}
          {!isLaunchOnTap && !game?.isPlaceholder && isDesktop && (
            <GameHoverContent
              game={game}
              controls={controls}
              className={styles.content}
              isDesktop={isDesktop}
              casinoType={casinoType}
              onGameClick={onGameClick}
              gameIndex={index}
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
