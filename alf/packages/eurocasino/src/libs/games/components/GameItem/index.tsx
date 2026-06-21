import { ForwardedRef, forwardRef, useCallback, useRef } from 'react';
import clsx from 'clsx';
import { isEmpty, noop } from 'lodash-es';
import { Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import {
  PragmaticLiveInfo,
  useGamesControlsZustandCtxStore,
  useGetGameLiveDataByLaunchId,
  useGetPragmaticData,
  useNavigateToGameLaunch,
  WIDGET_TYPES
} from '@namespace/games';
import { ControlsType } from '@namespace/games/src/types';
import {
  useAddSearchParams,
  useHistory,
  useSearchParams
} from '@namespace/router';
import { IGameProps } from '../../types';
import { GameHoverContent } from './GameHoverContent';
import { GameImage } from './GameImage';
import { GameTags } from './GameTags';
import { LiveRtpInfo } from './LiveRtpInfo';

import styles from './index.module.css';

export const GameItem = forwardRef<HTMLDivElement, IGameProps>(
  (
    {
      game,
      className,
      link,
      showTags,
      gameTags,
      isLaunchOnTap = false,
      casinoType,
      index,
      onGameClick = noop,
      isWideGame,
      isNonInteractive = false,
      isRenderDefaultImgTag,
      style = {},
      isLoggedInUser,
      excludedBonusGamesList,
      widgetType,
      liveRtpInfo,
      isShowJackpotTicker,
      isImageDraggable,
      isPlaceholderNameVisible,
      shouldModifyBrowserHistoryEntry = false
    },
    ref: ForwardedRef<HTMLDivElement>
  ) => {
    const { push } = useHistory();
    const refer = useRef<HTMLDivElement | null>(null);
    const controls: ControlsType = useGamesControlsZustandCtxStore();

    const { isDesktop } = useDeviceStore();
    const addSearchParams = useAddSearchParams();
    const { popupGamePreviewId } = useSearchParams();
    const { isPragmaticEnabled } = useGetPragmaticData();
    const navigateToGameLaunch = useNavigateToGameLaunch();

    const { launchGameId } = game;
    const gameLiveData = useGetGameLiveDataByLaunchId(launchGameId);

    const isShowPragmaticData =
      !isEmpty(gameLiveData) &&
      isPragmaticEnabled &&
      widgetType !== WIDGET_TYPES.TOP_GAMES;

    // const dataGTM = !isDesktop
    //   ? `Game-launch ${controls?.serviceName?.toLowerCase()} ${
    //       game?.gameCode
    //     } ${game.tags?.join(' ')}`
    //   : '';

    const onClick = useCallback(
      (e: React.MouseEvent<HTMLDivElement>) => {
        if (isNonInteractive) {
          return;
        }

        if (isLaunchOnTap && link) {
          e.preventDefault();
          e.stopPropagation();

          onGameClick({
            gameName: game.gameCode,
            casinoProvider: game.provider,
            casinoType
          });

          navigateToGameLaunch(link);

          return;
        }

        if (!isDesktop) {
          const url = new URL(window.location.href);
          url.searchParams.set('popupGamePreviewId', game?.gameId);
          const { idx, key } = window.history.state;

          const historyCallback = shouldModifyBrowserHistoryEntry
            ? window.history.replaceState
            : window.history.pushState;

          historyCallback({ idx, key, usr: {} }, '', url);
        }
      },
      [
        isLaunchOnTap,
        link,
        isDesktop,
        push,
        addSearchParams,
        game?.gameId,
        isNonInteractive,
        popupGamePreviewId,
        navigateToGameLaunch
      ]
    );

    const setRef = (element: HTMLDivElement | null) => {
      if (typeof ref === 'function') {
        ref(element);
      } else if (ref) {
        // eslint-disable-next-line no-param-reassign
        ref.current = element;
      }
      refer.current = element;
    };

    return (
      <Box className={clsx([className])} style={style} ref={setRef}>
        <Box className={clsx([styles.wrapper])} onClick={onClick}>
          <GameImage
            game={game}
            isWideGame={isWideGame}
            isRenderDefaultImgTag={isRenderDefaultImgTag}
            isShowJackpotTicker={isShowJackpotTicker}
            isDraggable={isImageDraggable}
            isPlaceholderNameVisible={isPlaceholderNameVisible}
          />
          {showTags && !liveRtpInfo && (
            <GameTags game={game} gameTags={gameTags} />
          )}
          {liveRtpInfo && <LiveRtpInfo liveRtpInfo={liveRtpInfo} />}
          {!isLaunchOnTap && !game?.isPlaceholder && isDesktop && (
            <GameHoverContent
              controls={controls}
              isLoggedInUser={isLoggedInUser}
              excludedBonusGamesList={excludedBonusGamesList}
              game={game}
              className={styles.content}
              isDesktop={isDesktop}
              casinoType={casinoType}
              onGameClick={onGameClick}
              gameIndex={index}
              classNames={{
                wideGameInfoDesktopWrapper: styles.wideGameInfoDesktopWrapper,
                controlsDesktopWrapper: styles.controlsDesktopWrapper
              }}
              isWideGame={isWideGame}
              // dataGTM={dataGTM}
            />
          )}
        </Box>
        {isShowPragmaticData && (
          <span>
            <PragmaticLiveInfo pragmaticLiveData={gameLiveData} />
          </span>
        )}
      </Box>
    );
  }
);
