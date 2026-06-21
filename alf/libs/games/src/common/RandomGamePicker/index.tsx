import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState
} from 'react';
import clsx from 'clsx';
import { AText, Box, Button, Overlay, useOnOnlyClickOutside } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useColorScheme } from '@namespace/themes';
import {
  useCasinoSettings,
  useGetFeedName,
  usePreventScroll
} from '../../hooks';
import {
  useGamesFeed,
  useGetRecentlyPlayedGamesIds,
  useIsFeedDataLoaded
} from '../../store';
import { useGamesData } from '../../store/selectors/useGamesData';
import { INormalizedGame } from '../../types';
import { getGames } from '../../utils';
import Controls from '../Controls';
import GameImage from '../Game/GameImage';
import { RandomGamePickerProps } from './types';
import { useWaitForGamesImagesToBeLoaded } from './useWaitForGamesImagesToBeLoaded';
import {
  getSpinButtonActionType,
  getSpinButtonIntent,
  sampleGames
} from './utils';

import styles from './index.module.css';

const CAROUSEL_ITEMS_AMOUNT = 12;
const CAROUSEL_SPIN_MS = 3500;
const CAROUSEL_GAME_ITEM_OUTER_WIDTH = 104; // 96px + 2*4px margins

export const RandomGamePicker: React.FC<RandomGamePickerProps> = ({
  onClose,
  onPlay,
  casinoType
}) => {
  const { isDarkModeEnabled } = useColorScheme();
  const { t } = useI18n();
  const gamesData = useGamesData();
  const feedName = useGetFeedName(casinoType);
  const { suggesterServiceEntityName } = useCasinoSettings(casinoType);
  const isMainFeedLoaded = useIsFeedDataLoaded(feedName);
  const mainFeedData = useGamesFeed(feedName);
  const recentlyPlayedGamesIds = useGetRecentlyPlayedGamesIds(
    suggesterServiceEntityName,
    feedName
  );

  const [gamesInCarousel, setGamesInCarousel] = useState<INormalizedGame[]>([]);
  const [isSpinning, setIsSpinning] = useState(false);
  const [selectedGame, setSelectedGame] = useState<INormalizedGame | null>(
    null
  );

  const { isAllImagesLoaded, trackRef, setIsAllImagesLoaded } =
    useWaitForGamesImagesToBeLoaded(gamesInCarousel);

  const carouselViewPortRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const spinClickedCounterRef = useRef(0);

  const resetTrackToStart = useCallback(() => {
    const el = trackRef.current;
    if (!el) {
      return;
    }
    el.style.transition = 'none';
    el.style.transform = 'translateX(0px)';
    // Force reflow so list is at the start position immidiately
    el.getBoundingClientRect();
  }, []);

  const nonRecentlyPlayedMainFeedGames = useMemo(() => {
    if (!mainFeedData.categories.data) {
      return [];
    }
    return getGames(
      Object.values(mainFeedData.categories.data)
        .reduce<string[]>((acc, category) => [...acc, ...category.games], [])
        .filter((gameId) => !recentlyPlayedGamesIds.includes(gameId)),
      gamesData
    );
  }, [gamesData, mainFeedData.categories.data, recentlyPlayedGamesIds]);

  const prepareRandomCarouselGames = useCallback(() => {
    setIsAllImagesLoaded(false);
    const sample = sampleGames(
      nonRecentlyPlayedMainFeedGames,
      CAROUSEL_ITEMS_AMOUNT
    );
    setGamesInCarousel(sample);
  }, [nonRecentlyPlayedMainFeedGames]);

  useEffect(() => {
    if (isMainFeedLoaded) {
      prepareRandomCarouselGames();
    }
  }, [isMainFeedLoaded]);

  const closeRandomGamePopup = () =>
    onClose({ spinClickedCounter: spinClickedCounterRef.current });

  const playRandomGame = () =>
    onPlay({ spinClickedCounter: spinClickedCounterRef.current });

  useOnOnlyClickOutside((e) => {
    e.preventDefault();
    e.stopPropagation();
    closeRandomGamePopup();
  }, containerRef);

  usePreventScroll(true);

  const handleSpin = useCallback(() => {
    if (!trackRef.current || !carouselViewPortRef.current) {
      return;
    }

    const startAnimation = () => {
      if (!gamesInCarousel.length) {
        return;
      }
      const carouselViewportWidth = carouselViewPortRef.current!.clientWidth;

      const finalIndex = 9;
      // Align the center of target item with the viewport center (- 4px because 1st game item has 0px margin-left)
      const targetX =
        (finalIndex + 0.5) * CAROUSEL_GAME_ITEM_OUTER_WIDTH -
        4 -
        carouselViewportWidth / 2;

      const el = trackRef.current!;
      el.style.transition = `transform ${CAROUSEL_SPIN_MS}ms cubic-bezier(0.15, 0.85, 0.25, 1)`;
      el.style.transform = `translateX(-${targetX}px)`;

      const onEnd = () => {
        el.removeEventListener('transitionend', onEnd);
        setIsSpinning(false);
        setSelectedGame(gamesInCarousel[finalIndex]);
      };
      el.addEventListener('transitionend', onEnd);
    };

    if (!gamesInCarousel.length || isSpinning) {
      return;
    }

    setIsSpinning(true);
    startAnimation();
  }, [isSpinning, gamesInCarousel]);

  useEffect(() => {
    if (
      gamesInCarousel.length &&
      spinClickedCounterRef.current > 0 &&
      isAllImagesLoaded
    ) {
      handleSpin();
    }
  }, [gamesInCarousel, isAllImagesLoaded]);

  return (
    <Overlay
      onClick={closeRandomGamePopup}
      classNames={{ wrapperClass: styles.overlay }}
    >
      <Box
        onClick={(e) => e.stopPropagation()}
        className={clsx(styles.sheet)}
        direction="column"
        ref={containerRef}
      >
        <Box className={styles.modalHeader}>
          <Icon
            size="s"
            color="btn_close_dark_color"
            name="icons/general/action/close"
            className={styles.closeButton}
            onClick={closeRandomGamePopup}
          />
        </Box>
        <Box
          className={styles.modalTextBlock}
          direction="column"
          align="center"
          gap="xs"
        >
          <AText breed="BU" size="l" color="txt_color_1" align="center">
            {t('web.games.randomgame.pop-up.title')}
          </AText>
          <AText breed="R" size="m" color="txt_color_1" align="center">
            {t('web.games.randomgame.pop-up.description')}
          </AText>
        </Box>

        <Box direction="column" gap="lg">
          <Box className={styles.carouselViewport} ref={carouselViewPortRef}>
            {isSpinning || (isAllImagesLoaded && selectedGame) ? (
              <Box className={styles.centerFrame} />
            ) : null}
            <Box className={styles.carouselTrack} ref={trackRef}>
              {gamesInCarousel.map((game) => (
                <Box className={styles.carouselItem} key={game.gameId}>
                  {/* {isAllImagesLoaded ? (
                    <GameImage
                      game={game}
                      turnOffJackpotTickers={true}
                      dontShowGameNameOnPlaceholder={true}
                    />
                  ) : (
                    <GameSkelet />
                  )} */}
                  <GameImage
                    game={game}
                    turnOffJackpotTickers={true}
                    dontShowGameNameOnPlaceholder={true}
                    visibleByDefault={true}
                  />
                </Box>
              ))}
            </Box>
          </Box>

          {!!selectedGame && (
            <Box direction="column" align="center" gap="s">
              <AText breed="B" size="l" color="txt_color_1">
                {selectedGame.gameName}
              </AText>
              <AText breed="R" size="s" color="txt_color_1">
                {selectedGame.providerName}
              </AText>
            </Box>
          )}

          <Box className={styles.actions} direction="column" gap="m">
            {!!selectedGame && (
              <Controls
                game={selectedGame}
                className={styles.controlsWrapper}
                classNames={{ control: styles.controlButtonOverride }}
                casinoType={casinoType}
                isRealDisabled={!isAllImagesLoaded || isSpinning}
                onGameClick={playRandomGame}
              />
            )}
            <Button
              size="l"
              intent={getSpinButtonIntent(selectedGame, isDarkModeEnabled)}
              actionType={getSpinButtonActionType(
                selectedGame,
                isDarkModeEnabled
              )}
              onClick={() => {
                spinClickedCounterRef.current++;
                resetTrackToStart();
                if (spinClickedCounterRef.current === 1) {
                  handleSpin();
                } else {
                  prepareRandomCarouselGames();
                }
              }}
              processing={!isAllImagesLoaded || isSpinning}
            >
              {t(
                selectedGame
                  ? 'web.games.randomgame.pop-up.spin_again.button'
                  : 'web.games.randomgame.pop-up.spin.button'
              )}
            </Button>
          </Box>
        </Box>
      </Box>
    </Overlay>
  );
};

export default RandomGamePicker;
