import { memo, useEffect, useMemo, useRef } from 'react';
import { isEmpty } from 'lodash-es';
import { AText, Box, Button, useOnClickOutside } from '@alf/uikit';
import {
  useCategory,
  useExcludedActiveBonusGamesList,
  useGetFeedCategoryGames,
  useGetFeedName,
  useGetGame
} from '@namespace/games';
import { CasinoTypeUnion, IGamesConfig } from '@namespace/games/src/types';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useAddSearchParams, useSearchParams } from '@namespace/router';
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
};

export const GamePreviewPopup = memo(
  ({ casinoType, config, lobbyPageUrl }: GamePreviewPopupProps) => {
    const { popupGamePreviewId } = useSearchParams();
    const isLoggedIn = useIsLoggedIn();
    const game = useGetGame(popupGamePreviewId);
    const { excludedBonusGamesList } = useExcludedActiveBonusGamesList();

    const popupWrapperRef = useRef(null);
    const popupContentRef = useRef<HTMLDivElement>(null);
    const { t } = useI18n();

    const addSearchParams = useAddSearchParams();

    const feedName = useGetFeedName(casinoType);
    const showGameCategoryId = useGetCasinoShowGameCategory(casinoType);

    const isShowPopup = Boolean(popupGamePreviewId);

    const handleClose = () =>
      addSearchParams({
        popupGamePreviewId: undefined
      });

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
      () => isLoggedIn && !!excludedBonusGamesList,
      [isLoggedIn, excludedBonusGamesList]
    );

    const isGameWagerExcluded = useMemo(
      () =>
        isWagerInfoShow &&
        excludedBonusGamesList?.includes(+game?.launchGameId),
      [isWagerInfoShow, excludedBonusGamesList, game?.launchGameId]
    );

    const category = useCategory(showGameCategoryId, feedName);
    const categoryGames = useGetFeedCategoryGames(showGameCategoryId, feedName);

    const { showTags = true } = config;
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
          <Box justify="between">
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
              className={styles.rightGameContent}
              padding="0 0 0 s"
              align="start"
              justify="between"
            >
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
              <Box direction="column" flex="1">
                <Box direction="column" padding="0 s 0 0">
                  <AText breed="B" size="l" color="txt_color_4">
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
                      <AText breed="B" size="m" color="txt_color_4">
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
                      <AText breed="B" size="m" color="txt_color_4">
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
                      <AText breed="B" size="m" color="txt_color_4">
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
                  <PreviewPopupControls casinoType={casinoType} game={game} />
                </Box>

                {isWagerInfoShow && (
                  <AText color="txt_color_1" size="xs" align="center">
                    {t(
                      `web.games.${isGameWagerExcluded ? t('nowager') : t('iswager')}`
                    )}
                  </AText>
                )}
              </Box>
              <Button
                className={styles.closeButton}
                intent="quaternary"
                onClick={handleClose}
                actionType="color2"
                size="s"
              >
                <Icon size="l" color="txt_color_2" name="icons/general/close" />
              </Button>
            </Box>
          </Box>
          {!isEmpty(categoryGames) && (
            <Box padding="m 0 0 0">
              <GamesSection
                config={config}
                title={t(category?.title || '')}
                games={categoryGames}
                kind={1}
                classNames={{ headerTitleClassName: styles.gamesSectionHeader }}
              />
            </Box>
          )}
        </Box>
      </Box>
    );
  }
);
