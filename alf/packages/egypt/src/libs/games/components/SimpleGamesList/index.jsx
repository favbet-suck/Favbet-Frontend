import { memo, useEffect, useMemo, useState } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useIsNavMenuPopupOpen } from '@namespace/common';
import { useDeviceStore, useScreenSize } from '@namespace/device';
import {
  GamesControlsZustandProvider,
  useGamesControlsZustandCtxActions
} from '@namespace/games';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useHistory } from '@namespace/router';
import { useIsLoggedIn } from '@namespace/user/src/store';
import { GamePreviewPopup } from '../GamePreviewPopup';
import { GameWrapperExternal } from '../GameWrapperExternal';
import { getGamesPerRowByScreenSizeForPromo } from './getGamesPerRowByScreenSizeForPromo';

import styles from './index.module.css';

const SimpleGamesList = memo(
  ({
    games = [],
    showMoreUrl,
    serviceUrl,
    classNames = {},
    rowsStep = 3,
    rowsPaginationLimit = 9, // redirect to showMoreUrl or show all games after thins rows amount
    gameBackTo,
    showTags,
    gameTags,
    onShowAllGames,
    isLoading = false
  }) => {
    const { SET_GAMES_CONTROLS_STATE } = useGamesControlsZustandCtxActions();

    const { t } = useI18n();
    const { isDesktop } = useDeviceStore();
    const isLoggedIn = useIsLoggedIn();
    const [rowsAmount, setRowsAmount] = useState(rowsStep);
    const rowsClassName = rowsAmount && styles[`rows_${rowsAmount}`];
    const {
      gameItemClassName = '',
      gamesListClassName = '',
      showMoreClassName = '',
      showMoreTextClassName = ''
    } = classNames;
    const isNavMenuPopupOpen = useIsNavMenuPopupOpen();
    const { push } = useHistory();
    const screenSize = useScreenSize(true);
    const { gamePreview } = useGeneralRoutes();

    const generateUlrToLaunchGame = (game) => {
      const { providerId, gameId } = game;

      return `${serviceUrl}${gamePreview}/${providerId}/${gameId}`;
    };

    const controls = useMemo(
      () => ({
        serviceURL: serviceUrl,
        hasFavoriteButton: false,
        backTo: gameBackTo
      }),
      [serviceUrl, gameBackTo]
    );

    useEffect(() => {
      SET_GAMES_CONTROLS_STATE(controls);
    }, [controls, SET_GAMES_CONTROLS_STATE]);

    const gamesPerRow = getGamesPerRowByScreenSizeForPromo(screenSize);
    const currentShowGamesAmount = rowsAmount
      ? gamesPerRow * rowsAmount
      : games.length;

    const isReachedPaginationLimit =
      rowsAmount >= rowsPaginationLimit ||
      (rowsAmount < rowsPaginationLimit &&
        games.length - currentShowGamesAmount < gamesPerRow * rowsStep);

    const showMoreTranslationKey = isReachedPaginationLimit
      ? 'web.tournaments.games.showall'
      : 'web.tournaments.games.showmore';

    const handleShowMoreClick = async () => {
      if (isLoading) {
        return;
      }
      if (isReachedPaginationLimit) {
        if (showMoreUrl) {
          push(showMoreUrl);
        } else {
          onShowAllGames && (await onShowAllGames());
          setRowsAmount(undefined); // show all games
        }

        return;
      }

      setRowsAmount((currentRowsAmount) => currentRowsAmount + rowsStep);
    };

    const isShowAllBtnVisible =
      rowsAmount && games.length > gamesPerRow * rowsAmount;

    return (
      <>
        <Box
          className={clsx([
            styles.gamesList,
            rowsClassName,
            gamesListClassName
          ])}
        >
          {games.map((game, index) => (
            <GameWrapperExternal
              game={game}
              className={clsx([styles.gameItem, gameItemClassName])}
              index={index}
              isLaunchOnTap={!isDesktop}
              link={generateUlrToLaunchGame(game)}
              isDesktop={isDesktop}
              isLoggedInUser={isLoggedIn}
              gameTags={gameTags}
              showTags={showTags}
              key={
                game.isPlaceholder ? index : `${game.provider}/${game.gameCode}`
              }
            />
          ))}
          {isShowAllBtnVisible && (
            <Box
              className={clsx([styles.showMoreBlock, showMoreClassName])}
              style={{ gridRow: rowsAmount }}
              onClick={handleShowMoreClick}
              align="center"
              justify="center"
              {...(showMoreUrl && isReachedPaginationLimit
                ? { component: 'a', href: showMoreUrl }
                : {})}
            >
              {isLoading ? (
                <Box className={styles.processingIconContainer}>
                  <Icon
                    size="m"
                    className={styles.processingIcon}
                    name="icons/general/state/loader"
                  />
                </Box>
              ) : (
                <AText
                  breed="BU"
                  size="l"
                  color="accent_color_2"
                  className={clsx([styles.showMoreText, showMoreTextClassName])}
                >
                  {t(showMoreTranslationKey)}
                </AText>
              )}
            </Box>
          )}
        </Box>
        {!isDesktop && !isNavMenuPopupOpen && (
          <GamePreviewPopup games={games} />
        )}
      </>
    );
  }
);

const SimpleGamesListWrappedWithProvider = (props) => (
  <GamesControlsZustandProvider>
    <SimpleGamesList {...props} />
  </GamesControlsZustandProvider>
);

export default SimpleGamesListWrappedWithProvider;
