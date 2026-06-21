import React, { memo, useEffect, useMemo, useState } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useDeviceStore, useScreenSize } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useNativeAppStore } from '@namespace/native-app';
import { useHistory } from '@namespace/router';
import { useIsLoggedIn } from '@namespace/user/src/store';
import {
  GamesControlsZustandProvider,
  useGamesControlsZustandCtxActions
} from '../../gamesControlsStore';
import { useBlockPlayGameModal } from '../../hooks';
import { useExcludedActiveBonusGamesList } from '../../store';
import { getGamesPerRowByScreenSize } from '../../utils';
import { GameWrapperExternal } from '../GameWrapperExternal';
import { ISimpleGamesListProps } from './types';

import styles from './index.module.css';

const SimpleGamesList: React.FC<ISimpleGamesListProps> = memo(
  ({
    games = [],
    showMoreUrl,
    serviceUrl,
    classNames = {},
    rowsStep = 3,
    rowsPaginationLimit = 9, // redirect to showMoreUrl or show all games after thins rows amount
    onShowAllGames,
    isLoading = false,
    gameBackTo
  }) => {
    const { SET_GAMES_CONTROLS_STATE } = useGamesControlsZustandCtxActions();
    const { t } = useI18n();
    const { isDesktop }: { isDesktop: boolean } = useDeviceStore();
    const isLoggedIn = useIsLoggedIn();

    const [rowsAmount, setRowsAmount] = useState<number | undefined>(rowsStep);
    const rowsClassName = rowsAmount && styles[`rows_${rowsAmount}`];
    const { gameItemClassName = '', gamesListClassName = '' } = classNames;
    const { push } = useHistory();
    const { excludedBonusGamesList } = useExcludedActiveBonusGamesList();

    const screenSize = useScreenSize(true);
    const { isNativeApp } = useNativeAppStore();
    // TODO: remove isNativeApp / isMobileAppRedirect logic after new app redirects logic

    const { BlockGameModalNode } = useBlockPlayGameModal();

    const gamesPerRow = getGamesPerRowByScreenSize({ screenSize });
    const currentShowGamesAmount = rowsAmount
      ? (gamesPerRow ?? 0) * rowsAmount
      : games.length;

    const isReachedPaginationLimit =
      (rowsAmount ?? 0) >= rowsPaginationLimit ||
      ((rowsAmount ?? 0) < rowsPaginationLimit &&
        games.length - currentShowGamesAmount < (gamesPerRow ?? 0) * rowsStep);

    const showMoreTranslationKey = isReachedPaginationLimit
      ? 'web.tournaments.games.showall'
      : 'web.tournaments.games.showmore';

    const handleShowMoreClick = async () => {
      if (isLoading) {
        return;
      }
      if (isReachedPaginationLimit) {
        if (showMoreUrl && !isNativeApp) {
          push(showMoreUrl);
        } else {
          if (onShowAllGames) {
            await onShowAllGames();
          }
          setRowsAmount(undefined); // show all games
        }

        return;
      }

      setRowsAmount((currentRowsAmount) => (currentRowsAmount ?? 0) + rowsStep);
    };

    const isShowAllBtnVisible =
      rowsAmount && games.length > (gamesPerRow ?? 0) * rowsAmount;

    const controls = useMemo(
      () => ({
        serviceURL: serviceUrl,
        hasFavoriteButton: false,
        backTo: gameBackTo,
        isMobileAppRedirect: isNativeApp,
        isNativeApp
      }),
      [serviceUrl, gameBackTo, isNativeApp]
    );

    useEffect(() => {
      SET_GAMES_CONTROLS_STATE(controls);
    }, [controls, SET_GAMES_CONTROLS_STATE]);

    return (
      <>
        {BlockGameModalNode}
        <Box
          className={clsx([
            styles.gamesList,
            rowsClassName,
            gamesListClassName
          ])}
          data-role="simple-games-list-container"
        >
          {games.map((game, index) => (
            <GameWrapperExternal
              game={game}
              className={clsx([styles.cardItem, gameItemClassName])}
              index={index}
              isDesktop={isDesktop}
              isLoggedInUser={isLoggedIn}
              serviceUrl={serviceUrl}
              gameBackTo={gameBackTo}
              isLaunchOnTap={!isDesktop}
              excludedBonusGamesList={excludedBonusGamesList}
              key={
                game.isPlaceholder ? index : `${game.provider}/${game.gameCode}`
              }
            />
          ))}

          {isShowAllBtnVisible && (
            <Box
              className={styles.showMoreBlock}
              style={{ gridRow: rowsAmount }}
              onClick={handleShowMoreClick}
              align="center"
              justify="center"
              {...(isNativeApp && showMoreUrl && isReachedPaginationLimit
                ? { component: 'a', href: showMoreUrl }
                : {})}
              data-role="simple-games-list-show-more-button-container"
            >
              {isLoading ? (
                <Box
                  className={styles.processingIconContainer}
                  data-role="show-more-loading-container"
                >
                  <Icon
                    size="m"
                    className={styles.processingIcon}
                    name="icons/general/state/loader"
                    data-role="show-more-loading-icon"
                  />
                </Box>
              ) : (
                <AText
                  breed="BU"
                  size="l"
                  color="btn_primary_txt_color_3"
                  data-role="show-more-text"
                >
                  {t(showMoreTranslationKey)}
                </AText>
              )}
            </Box>
          )}
        </Box>
      </>
    );
  }
);

const SimpleGamesListWrappedWithProvider = (props: ISimpleGamesListProps) => (
  <GamesControlsZustandProvider>
    <SimpleGamesList {...props} />
  </GamesControlsZustandProvider>
);

export default SimpleGamesListWrappedWithProvider;
