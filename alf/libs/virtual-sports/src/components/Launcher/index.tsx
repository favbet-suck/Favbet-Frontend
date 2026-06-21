import { isEmpty } from 'lodash-es';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { REDIRECT_PARAM } from '@namespace/common';
import { DEMO_MODE, PureLauncher, REAL_MODE } from '@namespace/games';
import { LocalizedRedirect, useI18n, useLocation } from '@namespace/i18n';
import { useRouteOptionalParams } from '@namespace/router';
import { EmptyState404 } from '@namespace/sports';
import { useUserInfoLoaded } from '@namespace/user/src/store';
import { useVirtualSportsStore } from '../../store';
import { ProviderType, RouteOptionalParams } from './types';

import styles from './index.module.css';

const classes: Record<ProviderType, string> = {
  '1x2-bet-virtual-sports': styles['x2-bet-virtual-sports']
};

const Launcher = () => {
  const { pathname } = useLocation();
  const { t } = useI18n();
  const { isLoggedIn, userInfoLoaded } = useUserInfoLoaded();
  const { virtualSportsFrame, virtualSports, login } = useGeneralRoutes();
  const { emptyScreenConfig } = useOtherSettings();
  const screenType = emptyScreenConfig?.virtualSports;
  const { feed } = useVirtualSportsStore(['feed']);
  const { provider, optional = [] } = useRouteOptionalParams(
    `${virtualSportsFrame}/:provider/*`
  ) as RouteOptionalParams;

  const [gameCode] = optional;
  const { games, isLoaded = false } = feed;
  const game = games.data?.[gameCode];

  if (!isLoaded) {
    return null;
  }
  if (isLoaded && isEmpty(game)) {
    return (
      <EmptyState404
        imageType={screenType?.images}
        text={t(screenType?.text) || t('virtualSports.notFound')}
        linkPath={screenType?.linkPath || ''}
        linkText={t(screenType?.linkText) || ''}
      />
    );
  }

  const {
    launchGameId: gameId,
    hasDemoSupport,
    gameCode: gameCodeFeed,
    gameId: gameIdFeed,
    providerId
  } = game;

  const playMode = hasDemoSupport && !isLoggedIn ? DEMO_MODE : REAL_MODE;

  if (userInfoLoaded && !isEmpty(game) && !hasDemoSupport && !isLoggedIn) {
    return <LocalizedRedirect to={`${login}/?${REDIRECT_PARAM}${pathname}`} />;
  }

  if (
    !gameId ||
    (game && (gameCodeFeed !== gameIdFeed || providerId !== provider))
  ) {
    return (
      <EmptyState404
        imageType={screenType?.images}
        text={t(screenType?.text) || t('virtualSports.notFound')}
        linkPath={screenType?.linkPath || ''}
        linkText={t(screenType?.linkText) || ''}
      />
    );
  }

  return (
    <PureLauncher
      key={gameId}
      provider={provider}
      gameId={gameId}
      className={`${styles.iframe} ${
        styles[provider] || classes[provider as ProviderType]
      }`}
      playMode={playMode}
      scrolling="yes"
      isService={true}
      lobbyUrl={`${window.location.origin}${virtualSports}`}
    />
  );
};

export default Launcher;
