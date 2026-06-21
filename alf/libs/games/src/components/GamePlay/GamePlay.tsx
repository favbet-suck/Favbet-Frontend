import { useEffect, useMemo } from 'react';
import { useParams } from 'react-router';
import { isEmpty } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { useConfig, useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { FORM_FACTORS_MAP, useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { ErrorPage as DefaultErrorPage } from '@namespace/layout/src/components/Page/ErrorPage/connector';
import { LangRoutes, useRouteParams, useSearchParams } from '@namespace/router';
import { HTMLSnippet } from '@namespace/snippets';
import { GameCanonicalHead } from '../../common/GameCanonicalHead';
import {
  CASINO_TYPE,
  DEMO_MODE,
  LAUNCHED_FROM_BONUS,
  LAUNCHED_FROM_INHOUSE_JACKPOT,
  REAL_MODE
} from '../../constants';
import {
  GamesControlsZustandProvider,
  useGamesControlsZustandCtxActions
} from '../../gamesControlsStore';
import {
  useBlockPlayGameModal,
  useGetFeedName,
  useInHouseJackpot,
  useLoadCasinoSingleGameData
} from '../../hooks';
import useMandatoryDepositLimitRedirect from '../../hooks/useMandatoryDepositLimitRedirect';
import {
  useGamesFeed,
  useGetGame,
  useIsFeedDataLoaded,
  useProvider
} from '../../store';
import type { PlatformType } from '../../types';
import CasinoPlay from './components/CasinoPlay/CasinoPlay';
import { GamePlayCasinoBreadCrumbs } from './components/GamePlayCasinoBreadCrumbs';
import {
  ProviderGamesSection,
  WorthAttentionGamesSection
} from './components/GamePlayGamesList';
import GamePreview from './components/GamePreview/GamePreview';
import { GamePlayConfigType } from './types';

import styles from './index.module.css';

type GamePlayProps = {
  id: string;
};

const GamePlay = ({ id }: GamePlayProps) => {
  const {
    config
  }: {
    config: GamePlayConfigType;
  } = useConfig(id);
  const { areProviderGamesShownOnShowGamePage = false, page404Config } =
    useOtherSettings();
  const page404Type = page404Config?.casino;

  const { isDesktop } = useDeviceStore();
  const {
    casinoType,
    showBackgroundImage,
    showBackgroundColor,
    showDescriptionTranslation,
    showDescriptionSnippet,
    tournamentsURL,
    promotionsURL,
    showInhouseJackpot,
    seoGamesFeed
  } = config;
  const havePromoLinks = tournamentsURL || promotionsURL;
  const { home } = useGeneralRoutes();
  const feedName = useGetFeedName(casinoType);
  const { SET_GAMES_CONTROLS_STATE } = useGamesControlsZustandCtxActions();

  const { gameCode, provider } = useParams<{
    gameCode?: string;
    provider?: string;
  }>();
  const gameCodeStr = gameCode ?? '';
  const providerStr = provider ?? '';
  const { launchInfo, playMode = DEMO_MODE } = useSearchParams();

  const { isSingleGameDataLoaded, platform: singleGameLoadPlatform } =
    useLoadCasinoSingleGameData({
      gameId: gameCodeStr,
      providerId: providerStr,
      casinoType,
      feedName
    });
  const { id: providerId } = useProvider(providerStr);

  useInHouseJackpot(showInhouseJackpot);
  const game = useGetGame(gameCodeStr) || {};
  const gamesFeed = useGamesFeed(feedName);
  const isFeedDataLoaded = useIsFeedDataLoaded(feedName);

  const { t } = useI18n();

  const {
    checkIfAvailableToPlayRealAndHandleBlockerModal,
    BlockGameModalNode
  } = useBlockPlayGameModal();

  const controls = useMemo(
    () => ({
      checkIfAvailableToPlayRealAndHandleBlockerModal
    }),
    [checkIfAvailableToPlayRealAndHandleBlockerModal]
  );

  useEffect(() => {
    SET_GAMES_CONTROLS_STATE(controls);
  }, [controls, SET_GAMES_CONTROLS_STATE]);

  const isRedirect =
    launchInfo === LAUNCHED_FROM_INHOUSE_JACKPOT ||
    launchInfo === LAUNCHED_FROM_BONUS;

  // FYI: loaded feed doesn't guarantee that game is loaded, for example game opened from bonuses, and game wasn't loaded yet in scope of feed, but feed is loaded already
  const isGameLoadingFinished = isRedirect
    ? !isEmpty(game) || isSingleGameDataLoaded
    : (isFeedDataLoaded && !isEmpty(game)) || isSingleGameDataLoaded;

  const platform: PlatformType | undefined =
    gamesFeed?.platform || singleGameLoadPlatform;

  const gamePageBgImage =
    platform === FORM_FACTORS_MAP.DESKTOP
      ? (game?.gamePageBgImage ?? null)
      : null;
  const gamePageBgColor =
    platform === FORM_FACTORS_MAP.DESKTOP
      ? (game?.gamePageBgColor ?? null)
      : null;

  const { description, snippetId, image, pageImage, gameName } = game;

  if (isGameLoadingFinished && (!game || !providerId)) {
    return (
      <DefaultErrorPage
        errorCode="404"
        image={page404Type?.images}
        text={t(page404Type?.text) || t('404page.pageNotFound')}
        link={page404Type?.buttonLink || home}
        buttonText={t(page404Type?.buttonText) || t('404page.home')}
      />
    );
  }

  return (
    <>
      {BlockGameModalNode}
      <Box
        className={styles.wrapper}
        direction="column"
        data-role="game-play-wrapper"
      >
        {gamePageBgColor && showBackgroundColor && (
          <Box
            style={{ background: gamePageBgColor }}
            className={`${styles.gamePageBgColor} ${
              havePromoLinks ? styles.havePromoLinks : ''
            }`}
            data-role="game-play-bg"
          />
        )}
        {gamePageBgImage && showBackgroundImage && (
          <img
            src={gamePageBgImage}
            className={styles.gamePageBgImage}
            alt=""
            data-role="game-play-bg-img"
          />
        )}
        {!isDesktop && (
          <GamePreview
            config={config}
            gameImage={image}
            gamePageGameImage={pageImage}
            game={game}
            casinoType={casinoType}
          />
        )}
        {isDesktop && (
          <CasinoPlay
            config={config}
            game={game}
            casinoType={casinoType}
            showInhouseJackpot={Boolean(showInhouseJackpot)}
          />
        )}
        {seoGamesFeed && playMode === DEMO_MODE && game && (
          <WorthAttentionGamesSection
            game={game}
            seoGamesFeed={seoGamesFeed}
            casinoType={casinoType}
          />
        )}
        {areProviderGamesShownOnShowGamePage &&
          playMode === DEMO_MODE &&
          game &&
          casinoType === CASINO_TYPE.CASINO && (
            <ProviderGamesSection game={game} casinoType={casinoType} />
          )}
        {description && showDescriptionTranslation && (
          <AText size="m" className={styles.description} color="txt_color_7">
            {t(description)}
          </AText>
        )}
        {snippetId &&
          showDescriptionSnippet &&
          (!description || (description && !showDescriptionTranslation)) && (
            <HTMLSnippet snippetId={snippetId} className={styles.snippet} />
          )}
        <GamePlayCasinoBreadCrumbs
          playMode={playMode}
          casinoType={casinoType}
          provider={providerStr}
          gameName={gameName}
        />
      </Box>
    </>
  );
};

const GamePlayWrappedWithProvider = (props: GamePlayProps) => (
  <GamesControlsZustandProvider>
    <GamePlay {...props} />
  </GamesControlsZustandProvider>
);

const GamePlayPage = ({ id }: GamePlayProps) => {
  const { isCheckingRestrictions } = useMandatoryDepositLimitRedirect();
  const { gamePreview } = useGeneralRoutes();
  const path = `/:service${gamePreview}/:provider/:gameCode/*`;
  const { gameCode } = useRouteParams(path);
  const settings: { enableLaunchCanonical?: boolean } =
    useOtherSettings() || {};
  const searchParams = useSearchParams();

  const enableCanonicalRedirect =
    (settings?.enableLaunchCanonical ?? false) &&
    !(searchParams.playMode === REAL_MODE);

  return (
    !isCheckingRestrictions && (
      <LangRoutes
        path={path}
        element={
          <>
            <GameCanonicalHead
              enableCanonicalRedirect={enableCanonicalRedirect}
            />
            <GamePlayWrappedWithProvider id={id} key={gameCode} />
          </>
        }
      />
    )
  );
};

export default GamePlayPage;
