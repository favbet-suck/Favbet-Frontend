import { memo, useEffect, useMemo, useState } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useDeviceStore, useScreenSize } from '@namespace/device';
import {
  GamesControlsZustandProvider,
  useExcludedActiveBonusGamesList,
  useGamesControlsZustandCtxActions
} from '@namespace/games';
import { GameTagsType, IGameWithPlaceholder } from '@namespace/games/src/types';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useNativeAppStore } from '@namespace/native-app';
import { useHistory } from '@namespace/router';
import { useIsLoggedIn } from '@namespace/user/src/store';
import { GameWrapperExternal } from '../GameWrapperExternal';
import { getGamesPerRowByScreenSizeForPromo } from './getGamesPerRowByScreenSizeForPromo';

import styles from './index.module.css';

type SimpleGamesListProps = {
  games?: IGameWithPlaceholder[];
  showMoreUrl?: string;
  serviceUrl?: string;
  classNames?: {
    gameItemClassName?: string;
    gamesListClassName?: string;
    showMoreClassName?: string;
    showMoreTextClassName?: string;
  };
  rowsStep?: number;
  rowsPaginationLimit?: number;
  gameBackTo?: string;
  showTags?: boolean;
  gameTags?: GameTagsType;
  onShowAllGames?: () => Promise<void>;
  isLoading?: boolean;
};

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
  }: SimpleGamesListProps) => {
    const { SET_GAMES_CONTROLS_STATE } = useGamesControlsZustandCtxActions();

    const { t } = useI18n();
    const { isDesktop } = useDeviceStore();
    const isLoggedInUser = useIsLoggedIn();
    const { isNativeApp } = useNativeAppStore();
    const { excludedBonusGamesList } = useExcludedActiveBonusGamesList();

    const [rowsAmount, setRowsAmount] = useState<number | undefined>(rowsStep);
    const rowsClassName =
      rowsAmount && styles[`rows_${rowsAmount}` as keyof typeof styles];
    const {
      gameItemClassName = '',
      gamesListClassName = '',
      showMoreClassName = '',
      showMoreTextClassName = ''
    } = classNames;
    const { push } = useHistory();
    // const { role } = user;
    const screenSize = useScreenSize(true);
    // const isLoggedInUser = role === USER_ROLES.USER;
    const { gamePreview } = useGeneralRoutes();

    const generateUlrToLaunchGame = (game: IGameWithPlaceholder) => {
      const { providerId, gameId } = game;

      return `${serviceUrl}${gamePreview}/${providerId}/${gameId}/?playMode=real&backTo=${gameBackTo}`;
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

    const gamesPerRow = getGamesPerRowByScreenSizeForPromo(screenSize) ?? 0;
    const currentShowGamesAmount = rowsAmount
      ? gamesPerRow * rowsAmount
      : games.length;

    const isReachedPaginationLimit =
      (rowsAmount ?? 0) >= rowsPaginationLimit ||
      ((rowsAmount ?? 0) < rowsPaginationLimit &&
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
      rowsAmount && games.length > gamesPerRow * rowsAmount;

    return (
      <Box
        className={clsx([styles.gamesList, rowsClassName, gamesListClassName])}
      >
        {games.map((game, index) => (
          <GameWrapperExternal
            game={game}
            className={clsx([styles.gameItem, gameItemClassName])}
            index={index}
            isLaunchOnTap={!isDesktop}
            link={!isDesktop ? generateUlrToLaunchGame(game) : ''}
            isDesktop={isDesktop}
            isLoggedInUser={isLoggedInUser}
            excludedBonusGamesList={excludedBonusGamesList}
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
            {...(isNativeApp && showMoreUrl && isReachedPaginationLimit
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
                color="btn_primary_txt_color_3"
                className={clsx([styles.showMoreText, showMoreTextClassName])}
              >
                {t(showMoreTranslationKey)}
              </AText>
            )}
          </Box>
        )}
      </Box>
    );
  }
);

const SimpleGamesListWrappedWithProvider = (props: SimpleGamesListProps) => (
  <GamesControlsZustandProvider>
    <SimpleGamesList {...props} />
  </GamesControlsZustandProvider>
);

export default SimpleGamesListWrappedWithProvider;
