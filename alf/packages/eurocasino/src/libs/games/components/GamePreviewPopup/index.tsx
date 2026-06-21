import { memo, useEffect, useMemo, useRef } from 'react';
import { isEmpty } from 'lodash-es';
import { AText, Box, Button, useOnClickOutside } from '@alf/uikit';
import {
  useCasinoSettings,
  useCategory,
  useExcludedActiveBonusGamesList,
  useGamesData,
  useGetFeedCategoryGames,
  useGetFeedName,
  useGetGame,
  useGetRecommendedGamesIds,
  useQueryParamsObserver
} from '@namespace/games';
import {
  CasinoTypeUnion,
  IGamesConfig,
  OnGameClick
} from '@namespace/games/src/types';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { replaceRouterState } from '@namespace/router';
import { useIsLoggedIn } from '@namespace/user/src/store';
import {
  useGetCasinoShowGameCategory,
  useGetGameTagsConfig
} from '../../hooks';
import { GameItem } from '../GameItem';
import { FavoriteButton } from '../GameItem/FavoriteButton';
import { GamesSection } from '../GamesSection';
import { PreviewPopupControls } from './PreviewPopupControls';

import styles from './index.module.css';

type GamePreviewPopupProps = {
  casinoType: CasinoTypeUnion;
  config: IGamesConfig;
  lobbyPageUrl: string;
  onGameLaunch?: OnGameClick;
};

export const GamePreviewPopup = memo(
  ({
    casinoType,
    config,
    lobbyPageUrl,
    onGameLaunch
  }: GamePreviewPopupProps) => {
    const params = useQueryParamsObserver();
    const popupGamePreviewId = params.get('popupGamePreviewId');
    const isLoggedInUser = useIsLoggedIn();
    const game = useGetGame(popupGamePreviewId || '');

    const { excludedBonusGamesList } = useExcludedActiveBonusGamesList();

    const popupWrapperRef = useRef(null);
    const popupContentRef = useRef<HTMLDivElement>(null);
    const { t } = useI18n();

    const feedName = useGetFeedName(casinoType);
    const showGameCategoryId = useGetCasinoShowGameCategory(casinoType);

    const isShowPopup = Boolean(popupGamePreviewId);

    const handleClose = () => {
      const url = new URL(window.location.href);
      url.search = '';
      replaceRouterState({}, '', url);
    };

    useEffect(() => {
      if (isShowPopup) {
        document.body.style.overflow = 'hidden';
      }

      return () => {
        document.body.style.overflow = 'auto';
      };
    }, [isShowPopup]);

    useOnClickOutside(
      (e) => {
        e.preventDefault();

        handleClose();
      },
      popupContentRef,
      { passive: false }
    );

    const isWagerInfoShow = useMemo(
      () => isLoggedInUser && !!excludedBonusGamesList,
      [isLoggedInUser, excludedBonusGamesList]
    );

    const isGameWagerExcluded = useMemo(() => {
      const launchId = Number(game?.launchGameId);
      return (
        isWagerInfoShow &&
        Number.isFinite(launchId) &&
        excludedBonusGamesList?.includes(launchId)
      );
    }, [isWagerInfoShow, excludedBonusGamesList, game?.launchGameId]);

    const { suggesterServiceEntityName } = useCasinoSettings(casinoType);

    const gamesData = useGamesData();

    const recommendedGamesIds: string[] = useGetRecommendedGamesIds(
      suggesterServiceEntityName,
      feedName
    );

    const recommendedGames = useMemo(
      () => recommendedGamesIds.map((gameId) => gamesData[gameId]),
      [gamesData, recommendedGamesIds]
    );

    const category = useCategory(showGameCategoryId, feedName);
    const categoryGames = useGetFeedCategoryGames(showGameCategoryId, feedName);
    const { showTags = true, categoryLogos } = config;

    const categoryLogo = recommendedGames.length
      ? categoryLogos?.recommended
      : category?.logo;
    const games = recommendedGames.length ? recommendedGames : categoryGames;
    const title = recommendedGames.length
      ? t('content.games.category.recommended')
      : category?.title;

    const gameTagsConfig = useGetGameTagsConfig();

    if (!isShowPopup || !game) {
      return null;
    }

    return (
      <Box
        className={styles.wrapper}
        ref={popupWrapperRef}
        direction="column"
        align="center"
        justify="end"
      >
        <Box
          className={styles.contentWrapper}
          ref={popupContentRef}
          direction="column"
        >
          <Box gap="m">
            <GameItem
              className={styles.gameItemWrapper}
              game={game}
              showTags={showTags}
              gameTags={gameTagsConfig}
              isNonInteractive={true}
              key={game?.gameId}
              isShowJackpotTicker={true}
            />
            <Box
              direction="column"
              flexGrow={1}
              className={styles.textTruncate}
            >
              <Box direction="column" gap="s">
                <Box justify="between">
                  <Box padding="0 s 0 0">
                    <FavoriteButton
                      iconSize="l"
                      game={game}
                      casinoType={casinoType}
                      className={styles.favoriteButton}
                      serviceURL={lobbyPageUrl}
                      redirectToPlay={true}
                    />
                  </Box>
                  <Button
                    className={styles.closeButton}
                    intent="quaternary"
                    onClick={handleClose}
                    actionType="color2"
                    size="s"
                  >
                    <Icon
                      size="m"
                      color="txt_color_2"
                      name="icons/general/close"
                    />
                  </Button>
                </Box>
                <Box align="start" justify="between">
                  <Box
                    direction="column"
                    className={styles.textTruncate}
                    flexGrow={1}
                  >
                    <Box direction="column">
                      <AText
                        breed="B"
                        size="l"
                        color="txt_color_4"
                        overflow="ellipsis"
                        breakWord="keep-all"
                      >
                        {game.gameName}
                      </AText>
                      <Box padding="xs 0 0 0">
                        <AText breed="R" size="m" color="txt_color_4">
                          {game?.providerName}
                        </AText>
                      </Box>
                      {game?.instaType && (
                        <Box padding="xs 0 0 0">
                          <Box padding="0 xxs 0 0">
                            <AText size="m" color="txt_color_4">
                              {`${t('web.casino.instant.parameter.type')}:`}
                            </AText>
                          </Box>
                          <AText breed="R" size="m" color="txt_color_4">
                            {game?.instaType}
                          </AText>
                        </Box>
                      )}
                      {game?.maxMultiplier && (
                        <Box padding="xs 0 0 0">
                          <Box padding="0 xxs 0 0">
                            <AText size="m" color="txt_color_4">
                              {`${t('web.casino.instant.parameter.max_multiplier')}:`}
                            </AText>
                          </Box>
                          <AText breed="R" size="m" color="txt_color_4">
                            {game?.maxMultiplier}
                          </AText>
                        </Box>
                      )}
                      {game?.gameRTP && (
                        <Box padding="xs 0 0 0">
                          <Box padding="0 xxs 0 0">
                            <AText size="m" color="txt_color_4">
                              {`${t('web.casino.instant.parameter.rtp')}:`}
                            </AText>
                          </Box>
                          <AText breed="R" size="m" color="txt_color_4">
                            {game?.gameRTP}
                          </AText>
                        </Box>
                      )}
                    </Box>

                    <Box
                      className={styles.controlsWrapper}
                      direction="column"
                      align="center"
                    >
                      <PreviewPopupControls
                        casinoType={casinoType}
                        game={game}
                        onGameLaunch={onGameLaunch}
                      />
                    </Box>

                    {isWagerInfoShow && (
                      <AText color="txt_color_4" align="center">
                        {t(
                          `web.games.${
                            isGameWagerExcluded ? t('nowager') : t('iswager')
                          }`
                        )}
                      </AText>
                    )}
                  </Box>
                </Box>
              </Box>
            </Box>
          </Box>
          {!isEmpty(games) && (
            <Box padding="l 0 0 0">
              <GamesSection
                config={config}
                title={title}
                games={games}
                logo={categoryLogo}
                shouldModifyBrowserHistoryEntry={true}
                kind={1}
                classNames={{
                  headerTitleClassName: styles.gamesSectionHeader,
                  cardItemClassName: styles.cardItem,
                  gamesListClassName: styles.gameList
                }}
              />
            </Box>
          )}
        </Box>
      </Box>
    );
  }
);
