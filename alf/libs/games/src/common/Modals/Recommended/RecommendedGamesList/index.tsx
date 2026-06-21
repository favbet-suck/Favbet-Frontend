import { memo, useContext, useMemo } from 'react';
import { Box } from '@alf/uikit';
import { SiteSettingsContext } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useGameListCommonProps } from '../../../../components/CasinoGamesSearch/useGameListCommonProps';
import { REAL_MODE } from '../../../../constants';
import { useGetGameURL, useGetLobbyPageUrl } from '../../../../hooks';
import { RecommendedCategory } from '../../../../hooks/useFetchRecommendedGamesDataInLaunchedGame';
import { IGameTagConfig, IGameWithPlaceholder } from '../../../../types';
import { gamesPlaceholder } from '../../../../utils';
import Game from '../../../Game';
import { IGamesListProps } from '../../../GamesList/types';

import styles from './index.module.css';

type RecommendedGamesListParams = {
  recommendedCategory: RecommendedCategory | null;
  onCloseNoRedirect: () => void;
};

const RecommendedGamesList = ({
  recommendedCategory,
  onCloseNoRedirect
}: RecommendedGamesListParams) => {
  const amountToShow = 4;
  const { isDesktop } = useDeviceStore();
  const [settings]: [{ gameTags?: IGameTagConfig[] }] =
    useContext(SiteSettingsContext);
  const { gameTags = [] } = settings;
  // todo remove type cast when useExcludedActiveBonusGamesList will be converted to TS
  const gameCommonProps =
    useGameListCommonProps() as unknown as IGamesListProps;
  const getGameURL = useGetGameURL();
  const lobbyPageUrl = useGetLobbyPageUrl(gameCommonProps.config?.casinoType);

  // todo refactor TS GAMES TYPES AND REMOVE TYPE CAST (as)
  const gamesToShow = gamesPlaceholder.slice(
    0,
    amountToShow
  ) as IGameWithPlaceholder[];
  const actualGames = recommendedCategory?.categoryGames?.slice(
    0,
    amountToShow
  ) as IGameWithPlaceholder[];

  const games = recommendedCategory?.isCategoryLoading
    ? gamesToShow
    : actualGames;

  const gameTagsConfig = useMemo(
    () => gameTags.reduce((acc, i) => ({ ...acc, [i.tagId]: i }), {}),
    [gameTags]
  );

  return (
    <Box className={styles.gameListRecommendedWrapper}>
      <Box className={styles.recommendedModalGamesList4x4}>
        {games.map((game, index) => (
          <Game
            game={game}
            casinoType={gameCommonProps.config?.casinoType}
            isDesktop={isDesktop}
            showTags={gameCommonProps.config?.showTags}
            showGameNames={gameCommonProps.config?.showGameNames}
            gameTags={gameTagsConfig}
            key={`${game.providerId}-${game.gameId}`}
            index={index}
            isGameCardMinimised={!isDesktop}
            isLaunchOnTap={true}
            link={getGameURL({
              gameCode: game.gameId,
              gameProvider: game.providerId,
              playMode: REAL_MODE,
              serviceURL: lobbyPageUrl,
              type: 'launch'
            })}
            onTapGameClick={onCloseNoRedirect}
          />
        ))}
      </Box>
    </Box>
  );
};

export default memo(RecommendedGamesList);
