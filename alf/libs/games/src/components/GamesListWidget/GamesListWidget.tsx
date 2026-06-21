import { useEffect, useMemo } from 'react';
import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import { Box } from '@alf/uikit';
import { useComponentConfig } from '@namespace/cms';
import GamesSection from '../../common/GamesSection';
import {
  GamesControlsZustandProvider,
  useGamesControlsZustandCtxActions
} from '../../gamesControlsStore';
import { useBlockPlayGameModal } from '../../hooks';
import { IGamesConfig, INormalizedGame } from '../../types';
import { gamesPlaceholder } from '../../utils';
import { useGamesListWidgetData } from './useGamesListWidgetData';
import { useGamesListWidgetLogger } from './useGamesListWidgetLogger';

import styles from './index.module.css';

type GamesListWidgetProps = {
  className?: string;
  getGameUrl?: (game: INormalizedGame) => string;
  isExternal?: boolean;
};

const GamesListWidget = ({
  className,
  getGameUrl,
  isExternal
}: GamesListWidgetProps) => {
  const config: IGamesConfig = useComponentConfig();
  const { SET_GAMES_CONTROLS_STATE } = useGamesControlsZustandCtxActions();

  const { rowsType = 1, dontShowGameLiveData } = config;

  const {
    areGamesLoading,
    areGamesLoaded,
    widgetGames,
    categoryTranslationKey,
    viewAllUrl,
    categoryId,
    categoryName
  } = useGamesListWidgetData();

  const { onGameClick, onViewAllClick } = useGamesListWidgetLogger({
    categoryId,
    categoryName
  });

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

  if (areGamesLoaded && isEmpty(widgetGames)) {
    console.error(
      `GamesListWidget: no games found in ${categoryId} and recently category`
    );

    return null;
  }

  return (
    <>
      {BlockGameModalNode}
      <Box
        data-role={`games-list-widget-${categoryId?.replace(/_/g, '-')}`}
        className={clsx([styles.wrapper, className])}
      >
        <GamesSection
          config={config}
          title={categoryTranslationKey}
          categoryName={categoryName}
          games={areGamesLoading ? gamesPlaceholder : widgetGames}
          viewAll={viewAllUrl}
          kind={rowsType}
          classNames={{
            sectionClassName: styles.gamesSection,
            gamesHeaderClassName: styles.gamesSectionHeader
          }}
          isPopularGamesList={true}
          getGameUrl={getGameUrl}
          isExternal={isExternal}
          onViewAllClick={onViewAllClick}
          dontShowGameLiveData={dontShowGameLiveData}
          onTapGameClick={onGameClick}
        />
      </Box>
    </>
  );
};

const GamesListWidgetWrappedWithProvider = (props: GamesListWidgetProps) => (
  <GamesControlsZustandProvider>
    <GamesListWidget {...props} />
  </GamesControlsZustandProvider>
);

export default GamesListWidgetWrappedWithProvider;
