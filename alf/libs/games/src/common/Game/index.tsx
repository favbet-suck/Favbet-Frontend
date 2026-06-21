import { forwardRef, useCallback, useMemo, useRef, useState } from 'react';
import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import { Box, useOnClickOutside } from '@alf/uikit';
import { useGamesControlsZustandCtxStore } from '../../gamesControlsStore';
import { useGetLobbyPageUrl, useNavigateToGameLaunch } from '../../hooks';
import { useGetGameLiveDataByLaunchId } from '../../store';
import FavoriteButton from '../FavoriteButton';
import { IGameProps } from '../types';
import GameContent from './GameContent';
import GameImage from './GameImage';
import GameLiveDataSection from './GameLiveDataSection';
import GameTags from './GameTags';
import { LiveRtpInfo } from './LiveRtpInfo';
import PragmaticLiveInstantInfo from './PragmaticLiveInstantInfo';
import { WideGameDots } from './WideGameDots';

import styles from './index.module.css';

const getGameWrapperClass = ({
  isWideGame,
  isLaunchOnTap
}: {
  isWideGame?: boolean;
  isLaunchOnTap?: boolean;
}) => {
  if (isWideGame) {
    return styles.wideGameWrapper;
  }

  if (isLaunchOnTap) {
    return styles.launchOnTapGameWrapper;
  }

  return styles.wrapper;
};

const Game = forwardRef<HTMLDivElement, IGameProps>(
  (
    {
      game,
      className,
      casinoType,
      isDesktop,
      showTags,
      gameTags,
      showGameNames,
      onGameClick = () => {},
      onTapGameClick = () => {},
      index,
      isWideGame,
      style = {},
      isLaunchOnTap = false, // don't show GameContent on tap, immediately redirect to real play mode
      link,
      isLoggedInUser,
      excludedBonusGamesList,
      liveRtpInfo,
      showAnimation,
      sectionName,
      categoryName,
      gameWrapperClassName,
      turnOffJackpotTickers,
      additionalLogActionAttributes,
      dontShowGameNameForced,
      dontShowGameLiveData,
      isGameCardMinimised,
      areGamesControlsHidden,
      shouldModifyBrowserHistoryEntry = false
    },
    ref
  ) => {
    const { gameCode, launchGameId } = game;

    const controls = useGamesControlsZustandCtxStore();

    const [showGameContent, setShowGameContent] = useState(false);
    const gameLiveData = useGetGameLiveDataByLaunchId(launchGameId);
    const isGameLiveDataFilled =
      !dontShowGameLiveData && !isEmpty(gameLiveData);

    const refer = useRef<HTMLDivElement | null>(null);

    const {
      hasFavoriteButton,
      serviceURL,
      checkIfAvailableToPlayRealAndHandleBlockerModal,
      serviceName
    } = controls;
    const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
    const actualServiceURL = serviceURL || lobbyPageUrl;

    const gameWrapperClass = getGameWrapperClass({ isWideGame, isLaunchOnTap });
    const navigateToGameLaunch = useNavigateToGameLaunch();

    useOnClickOutside(() => {
      setShowGameContent(false);
    }, refer);

    const preparedGameTags = isGameCardMinimised
      ? game?.tags?.slice(0, 1)
      : game?.tags;

    const dataGTM = !isDesktop
      ? `Game-launch ${serviceName?.toLowerCase() || ''} ${gameCode} ${game.tags?.join(' ')}`
      : '';

    const onClick = useCallback(() => {
      if (isLaunchOnTap && link) {
        const { isAvailablePlayReal } =
          checkIfAvailableToPlayRealAndHandleBlockerModal?.({
            game,
            serviceURL: actualServiceURL
          }) ?? {
            isAvailablePlayReal: true
          };

        if (isAvailablePlayReal) {
          onTapGameClick(game);
          navigateToGameLaunch(link);
        }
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
        onTapGameClick(game);
        return;
      }

      setShowGameContent(!showGameContent);
    }, [
      isLaunchOnTap,
      link,
      showGameContent,
      checkIfAvailableToPlayRealAndHandleBlockerModal,
      game,
      actualServiceURL,
      onTapGameClick,
      navigateToGameLaunch
    ]);

    const isWagerInfoShow = useMemo(
      () => isLoggedInUser && !!excludedBonusGamesList,
      [isLoggedInUser, excludedBonusGamesList]
    );

    const isGameWagerExcluded = useMemo(
      () => isWagerInfoShow && excludedBonusGamesList?.includes(+launchGameId),
      [isWagerInfoShow, excludedBonusGamesList, launchGameId]
    );

    const isFavoriteButtonShown = hasFavoriteButton && !isLaunchOnTap;

    const isGameNameShown = dontShowGameNameForced
      ? false
      : showGameNames ||
        (isGameLiveDataFilled && !gameLiveData.isPragmaticInstantLiveData);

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
      <Box
        className={className}
        style={style}
        ref={setRef}
        data-role={`gameCardWrapper_${game.gameId}`}
      >
        <Box
          direction="column"
          className={clsx([
            gameWrapperClass,
            showGameContent &&
              !isLaunchOnTap &&
              styles.wrapperShowedGameContent,
            gameWrapperClassName
          ])}
          onClick={onClick}
          data-role={`gameCardContainer_${game.gameId}`}
        >
          <GameImage
            game={game}
            isWideGame={isWideGame}
            className={isWideGame ? styles.wideGameImageWrapper : ''}
            showAnimation={showAnimation}
            turnOffJackpotTickers={turnOffJackpotTickers}
            dontShowGameNameOnPlaceholder={
              dontShowGameNameForced ||
              (!dontShowGameLiveData && isGameNameShown)
            }
            isGameCardMinimised={isGameCardMinimised}
          />
          {showTags && !liveRtpInfo && preparedGameTags?.length ? (
            <GameTags tags={preparedGameTags} gameTags={gameTags} />
          ) : null}
          {!dontShowGameLiveData &&
            gameLiveData?.isPragmaticInstantLiveData && (
              <PragmaticLiveInstantInfo
                tags={preparedGameTags}
                showTags={showTags && !liveRtpInfo}
                pragmaticInstantData={gameLiveData}
                isGameCardMinimised={isGameCardMinimised}
              />
            )}
          {liveRtpInfo && <LiveRtpInfo liveRtpInfo={liveRtpInfo} />}
          {!dontShowGameLiveData && isGameNameShown && (
            <GameLiveDataSection
              isGameNameShown={isGameNameShown}
              gameName={game?.gameName}
              gameLiveData={gameLiveData}
              tags={preparedGameTags}
              showTags={showTags && !liveRtpInfo}
              isGameCardMinimised={isGameCardMinimised}
            />
          )}
          {!isLaunchOnTap && (
            <GameContent
              controls={controls}
              game={game}
              className={styles.content}
              isDesktop={isDesktop}
              showGameContent={showGameContent}
              dataGTM={dataGTM}
              infoBtnLink={link}
              casinoType={casinoType}
              onGameClick={onGameClick}
              gameIndex={index}
              isWideGame={isWideGame}
              isWagerInfoShow={isWagerInfoShow}
              isGameWagerExcluded={isGameWagerExcluded}
              sectionName={sectionName}
              categoryName={categoryName}
              classNames={{
                wideGameInfoDesktopWrapper: styles.wideGameInfoDesktopWrapper,
                controlsDesktopWrapper: styles.controlsDesktopWrapper,
                wideWagerDesktopWrapper: styles.wideWagerDesktopWrapper
              }}
              additionalLogActionAttributes={additionalLogActionAttributes}
              isGameCardMinimised={isGameCardMinimised}
              areGamesControlsHidden={areGamesControlsHidden}
            />
          )}
          {isFavoriteButtonShown && (
            <Box
              onClick={(event: React.MouseEvent<HTMLDivElement>) => {
                event.preventDefault();
                event.stopPropagation();
              }}
              className={styles.favoriteWrap}
              data-role="game-content-favorite-button-wrapper"
            >
              <FavoriteButton
                casinoType={casinoType}
                game={game}
                redirectToPlay={true}
                serviceURL={serviceURL || ''}
                sectionName={sectionName}
                categoryName={categoryName}
              />
            </Box>
          )}
          {isWideGame && !isDesktop && (
            <WideGameDots
              dotsNumber={2}
              activeIndex={showGameContent ? 1 : 0}
            />
          )}
        </Box>
      </Box>
    );
  }
);

export default Game;
