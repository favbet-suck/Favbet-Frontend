import { useParams } from 'react-router';
import { isEmpty } from 'lodash-es';
import { Box } from '@alf/uikit';
import { useComponentConfig, useGeneralRoutes } from '@namespace/cms';
import { FORM_FACTORS_MAP } from '@namespace/device';
import {
  DEMO_MODE,
  useGamesFeed,
  useGetFeedName,
  useGetLobbyPageUrl,
  useIsFeedDataLoaded,
  useLoadCasinoSingleGameData,
  useShowDepositPopupOnGamePage,
  useSingleGameData
} from '@namespace/games';
import { LangRoutes, useSearchParams } from '@namespace/router';
import {
  useIsAddictedUser,
  useIsFreeToPlayUser
} from '@namespace/user/src/store';
import { ErrorPage } from '../../../../components/ErrorPage';
import { NotAllowedPlayInfo } from '../NotAllowedPlayInfo';
import { PlayHeader } from './CasinoPlay/PlayHeader';
import CasinoPlay from './CasinoPlay';
import { GamePlayConfig } from './types';

import styles from './index.module.css';

const GamePlay = () => {
  const config: GamePlayConfig = useComponentConfig();
  const {
    casinoType,
    showBackgroundImage,
    showBackgroundColor,
    tournamentsURL,
    promotionsURL
  } = config;
  const havePromoLinks = tournamentsURL || promotionsURL;
  const feedName = useGetFeedName(casinoType);
  const isAddictedUser = useIsAddictedUser();

  const { gameCode = '', provider = '' } = useParams();

  const { isSingleGameDataLoaded, platform: singleGameLoadPlatform } =
    useLoadCasinoSingleGameData({
      gameId: gameCode,
      providerId: provider,
      casinoType,
      feedName
    });

  const gamesFeed = useGamesFeed(feedName);

  // TODO: check if isNeedSetupLimits in useIsFreeToPlayUser() do not affect on this logic
  const isFreeToPlayUser = useIsFreeToPlayUser();
  const { playMode = DEMO_MODE } = useSearchParams();

  const game = useSingleGameData(gameCode);
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
  const isFeedDataLoaded = useIsFeedDataLoaded(feedName);

  // FYI: loaded feed doesn't guarantee that game is loaded, for example game opened from bonuses, and game wasn't loaded yet in scope of feed, but feed is loaded already
  const isGameLoadingFinished =
    (isFeedDataLoaded && !isEmpty(game)) || isSingleGameDataLoaded;

  const isInvalidGame = isGameLoadingFinished && !game;
  const isInvalidProvider =
    isGameLoadingFinished && provider !== game?.providerId;

  const platform = gamesFeed?.platform || singleGameLoadPlatform;
  const gamePageBgImage =
    platform === FORM_FACTORS_MAP.DESKTOP ? game?.gamePageBgImage : null;
  const gamePageBgColor =
    platform === FORM_FACTORS_MAP.DESKTOP ? game?.gamePageBgColor : null;

  useShowDepositPopupOnGamePage(playMode);

  if (isInvalidGame || isInvalidProvider) {
    return (
      <ErrorPage
        errorCode="404"
        classNames={{
          pageWrapper: styles.pageWrapper
        }}
      />
    );
  }

  if (isAddictedUser || (!isFreeToPlayUser && playMode !== DEMO_MODE)) {
    return (
      <NotAllowedPlayInfo
        header={
          <PlayHeader
            casinoType={casinoType}
            game={game || {}}
            serviceURL={lobbyPageUrl}
          />
        }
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

      {/* {descriptionTranslationKey && showDescriptionTranslation && (
        <AText size="m" className={styles.description} color="txt_color_7">
          {t(descriptionTranslationKey)}
        </AText>
      )}
      {descriptionSnippetId &&
        showDescriptionSnippet &&
        (!descriptionTranslationKey ||
          (descriptionTranslationKey && !showDescriptionTranslation)) && (
          <HTMLSnippet
            snippetId={descriptionSnippetId}
            className={styles.snippet}
          />
        )} */}
    </Box>
  );
};

const GamePlayV2 = () => {
  const { gamePreview } = useGeneralRoutes();

  return (
    <LangRoutes
      path={`/:service${gamePreview}/:provider/:gameCode/*`}
      element={<GamePlay />}
    />
  );
};

export default GamePlayV2;
