import { useParams } from 'react-router';
import { isEmpty } from 'lodash-es';
import { Box } from '@alf/uikit';
import { useConfig, useGeneralRoutes } from '@namespace/cms';
import { FORM_FACTORS_MAP } from '@namespace/device';
import {
  GamesControlsZustandProvider,
  useGamesFeed,
  useGetFeedName,
  useIsFeedDataLoaded,
  useLoadCasinoSingleGameData,
  useSingleGameData
} from '@namespace/games';
import { ErrorPage } from '@namespace/layout/src/components/Page/ErrorPage/connector';
import { LangRoutes } from '@namespace/router';
import CasinoPlay from './CasinoPlay';

import styles from './index.module.css';

const GamePlay = ({ id }) => {
  const { config } = useConfig(id);
  const {
    casinoType,
    showBackgroundImage,
    showBackgroundColor,
    tournamentsURL,
    promotionsURL
  } = config;
  const havePromoLinks = tournamentsURL || promotionsURL;
  const feedName = useGetFeedName(casinoType);

  const { gameCode, provider } = useParams();

  const {
    isSingleGameDataLoaded,
    platform: singleGameLoadPlatform,
    isGameDataLoading
  } = useLoadCasinoSingleGameData({
    gameId: gameCode,
    providerId: provider,
    casinoType,
    feedName
  });

  const gamesFeed = useGamesFeed(feedName);
  const isFeedDataLoaded = useIsFeedDataLoaded(feedName);

  const game = useSingleGameData(gameCode);
  // FYI: loaded feed doesn't guarantee that game is loaded, for example game opened from bonuses, and game wasn't loaded yet in scope of feed, but feed is loaded already
  const isGameLoadingFinished =
    (isFeedDataLoaded && !isEmpty(game)) || isSingleGameDataLoaded;

  const platform = gamesFeed?.platform || singleGameLoadPlatform;

  const gamePageBgImage =
    platform === FORM_FACTORS_MAP.DESKTOP
      ? game?.[FORM_FACTORS_MAP.DESKTOP]?.gamePageBgImage
      : null;
  const gamePageBgColor =
    platform === FORM_FACTORS_MAP.DESKTOP
      ? game?.[FORM_FACTORS_MAP.DESKTOP]?.gamePageBgColor
      : null;

  if (isGameLoadingFinished && !game && !isGameDataLoading) {
    return (
      <ErrorPage
        errorCode="404"
        classNames={{
          pageWrapper: styles.pageWrapper
        }}
      />
    );
  }

  return (
    <Box className={styles.wrapper} direction="column">
      {gamePageBgColor && showBackgroundColor && (
        <Box
          style={{ background: gamePageBgColor }}
          className={`${styles.gamePageBgColor} ${
            havePromoLinks ? styles.havePromoLinks : ''
          }`}
        />
      )}
      {gamePageBgImage && showBackgroundImage && (
        <img src={gamePageBgImage} className={styles.gamePageBgImage} alt="" />
      )}
      <CasinoPlay config={config} game={game} casinoType={casinoType} />
    </Box>
  );
};

const GamePlayWithProvider = (props) => (
  <GamesControlsZustandProvider>
    <GamePlay {...props} />
  </GamesControlsZustandProvider>
);

const GamePlayV2 = ({ id }) => {
  const { gamePreview } = useGeneralRoutes();
  return (
    <LangRoutes
      path={`/:service${gamePreview}/:provider/:gameCode/*`}
      element={<GamePlayWithProvider id={id} />}
    />
  );
};

export default GamePlayV2;
