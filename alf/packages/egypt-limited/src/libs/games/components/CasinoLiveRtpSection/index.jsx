import { useMemo } from 'react';
import { Box } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import {
  LIVE_RTP_CATEGORY_SECTIONS,
  ROWS_WITH_GAMES,
  useGetIsEmptyLiveRtpCategory,
  useGetLiveRtpCategory,
  useGetLobbyPageUrl
} from '@namespace/games';
import { LocalizedRedirect } from '@namespace/i18n';
import { GamesList } from '../GamesList';
import { GamesHeader } from '../GamesSection/GamesHeader';
import { GameSectionTitle } from './GameSectionTitle';

import styles from './index.module.css';

const CasinoLiveRtpSection = ({
  config,
  categoryName,
  title,
  gamesSections = [],
  feedName
}) => {
  const { casinoType } = config;
  const { isMobile } = useDeviceStore();
  const { casinoDynamicCategoriesIds = {} } = useOtherSettings();
  const liveRtpCategory = useGetLiveRtpCategory();
  const { liveRtp: liveRtpCategoryId } = casinoDynamicCategoriesIds;
  const isLiveRtpCategory = categoryName === liveRtpCategoryId;
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
  const isEmptyLiveRtpCategory = useGetIsEmptyLiveRtpCategory(feedName);

  const onGameClick = (data = {}) => {
    const gameRtp = liveRtpCategory?.data[data.launchGameId]?.rtp;

    logAction(LOG_ACTIONS.CASINO_LAUNCH_LIVE_RTP_GAME_CATEGORY, {
      ...data,
      subcategory: data.sectionId,
      rtp: gameRtp
    });
  };

  const handleShowMoreClick = (sectionId) => {
    logAction(LOG_ACTIONS.CASINO_LOAD_MORE_GAMES, {
      category: categoryName,
      subcategory: sectionId
    });
  };

  const categorySectionsInfo = useMemo(() => {
    if (isLiveRtpCategory) {
      return LIVE_RTP_CATEGORY_SECTIONS;
    }

    return {};
  }, [isLiveRtpCategory]);

  if (isEmptyLiveRtpCategory) {
    return <LocalizedRedirect to={lobbyPageUrl} />;
  }

  return (
    <Box direction="column" className={styles.container}>
      <GamesHeader
        title={title}
        classNames={{ headerTitleWrapperClassName: styles.headerTitleWrapper }}
      />
      <Box gap="l" direction="column">
        {gamesSections.map((gamesSection) => (
          <Box
            direction="column"
            key={categorySectionsInfo[gamesSection.sectionId]?.title}
          >
            <GameSectionTitle
              title={categorySectionsInfo[gamesSection.sectionId]?.title}
              tooltipTitle={
                categorySectionsInfo[gamesSection.sectionId]?.tooltipTitle
              }
            />
            <GamesList
              casinoType={casinoType}
              games={gamesSection.games}
              onGameClick={(data) =>
                onGameClick({ ...data, sectionId: gamesSection?.sectionId })
              }
              config={config}
              kind={ROWS_WITH_GAMES.ALL_WITH_PLEX_PAGINATION}
              isWithLiveRtpInfo={isLiveRtpCategory}
              pageSize={isMobile ? 6 : 14}
              onShowMoreClick={() =>
                handleShowMoreClick(gamesSection.sectionId)
              }
            />
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default CasinoLiveRtpSection;
