import React, { useMemo } from 'react';
import { Box } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { LocalizedRedirect } from '@namespace/i18n';
import { LIVE_RTP_CATEGORY_SECTIONS, ROWS_WITH_GAMES } from '../../constants';
import { useGetLobbyPageUrl } from '../../hooks';
import {
  useGetIsEmptyLiveRtpCategory,
  useGetLiveRtpCategory
} from '../../store';
import { OnGameClick } from '../../types';
import GamesList from '../GamesList';
import GamesSectionHeader from '../GamesSectionHeader';
import { GameSectionTitle } from './GameSectionTitle';
import { ICasinoLiveRtpSectionProps } from './types';

import styles from './index.module.css';

const CasinoLiveRtpSection: React.FC<ICasinoLiveRtpSectionProps> = ({
  config,
  categoryName,
  title,
  gamesSections = [],
  excludedBonusGamesList,
  feedName
}) => {
  const { casinoType } = config;
  const { isMobile }: { isMobile: boolean } = useDeviceStore();
  const { casinoDynamicCategoriesIds = {} } = useOtherSettings();
  const liveRtpCategory = useGetLiveRtpCategory();
  const { liveRtp: liveRtpCategoryId } = casinoDynamicCategoriesIds;
  const isLiveRtpCategory = categoryName === liveRtpCategoryId;
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
  const isEmptyLiveRtpCategory = useGetIsEmptyLiveRtpCategory(feedName);

  const onGameClick: OnGameClick = (dataArg) => {
    const data = dataArg || {};
    const gameRtp = liveRtpCategory?.data?.[+data.launchGameId]?.rtp;

    logAction(LOG_ACTIONS.CASINO_LAUNCH_LIVE_RTP_GAME_CATEGORY, {
      ...data,
      subcategory: data.sectionId,
      rtp: gameRtp
    });
  };

  const handleShowMoreClick = (sectionId: string) => {
    logAction(LOG_ACTIONS.CASINO_LOAD_MORE_GAMES, {
      category: categoryName,
      subcategory: sectionId
    });
  };

  const categorySectionsInfo = useMemo<
    Record<
      string,
      {
        title: string;
        tooltipTitle: string;
      }
    >
  >(() => {
    if (isLiveRtpCategory) {
      return LIVE_RTP_CATEGORY_SECTIONS;
    }

    return {};
  }, [isLiveRtpCategory]);

  if (isEmptyLiveRtpCategory) {
    return <LocalizedRedirect to={lobbyPageUrl} />;
  }

  return (
    <Box
      direction="column"
      className={styles.container}
      data-role="games-list-wrapper"
    >
      {title && (
        <GamesSectionHeader
          title={title}
          classNames={{ title: styles.sectionHeaderTitle }}
        />
      )}
      <Box
        gap="l"
        direction="column"
        data-role="games-list-subsections-container"
      >
        {gamesSections.map((gamesSection) => (
          <Box
            direction="column"
            key={categorySectionsInfo[gamesSection.sectionId]?.title}
            data-role="games-list-subsection"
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
              kind={ROWS_WITH_GAMES.ALL}
              excludedBonusGamesList={excludedBonusGamesList}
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
