import { useMemo } from 'react';
import { Box } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import {
  LIVE_RTP_CATEGORY_SECTIONS,
  MULTICATEGORY_SUBCATEGORY_MAX_GAMES,
  ROWS_WITH_GAMES,
  useGetIsEmptyLiveRtpCategory,
  useGetLiveRtpCategory,
  useGetLobbyPageUrl,
  useScrollToPrevGamesPosition
} from '@namespace/games';
import {
  IGamesConfig,
  IGameWithPlaceholder,
  OnGameClick
} from '@namespace/games/src/types';
import { LocalizedRedirect } from '@namespace/i18n';
import { GamesList } from '../GamesList';
import { GamesHeader } from '../GamesSection/GamesHeader';
import { GameSectionTitle } from './GameSectionTitle';

import styles from './index.module.css';

type CasinoLiveRtpSectionProps = {
  config: IGamesConfig;
  categoryName: string;
  title?: string;
  gamesSections: { sectionId: string; games: IGameWithPlaceholder[] }[];
  excludedBonusGamesList?: number[] | null;
  feedName: string;
  logo?: string;
};

const CasinoLiveRtpSection: React.FC<CasinoLiveRtpSectionProps> = ({
  config,
  categoryName,
  title,
  logo,
  gamesSections = [],
  excludedBonusGamesList,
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

  const onGameClick: OnGameClick = (dataArg) => {
    const data = dataArg || {};
    const gameRtp =
      liveRtpCategory?.data?.[Number(data?.launchGameId || 0)]?.rtp;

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
    Record<string, { title?: string; tooltipTitle?: string }>
  >(() => {
    if (isLiveRtpCategory) {
      return LIVE_RTP_CATEGORY_SECTIONS;
    }

    return {};
  }, [isLiveRtpCategory]);

  const gamesListId = 'gamesList_liveRtp_category';

  useScrollToPrevGamesPosition(gamesListId, true, casinoType);

  if (isEmptyLiveRtpCategory) {
    return <LocalizedRedirect to={lobbyPageUrl} />;
  }

  return (
    <Box direction="column" className={styles.container}>
      <GamesHeader
        title={title}
        logo={logo}
        classNames={{ headerTitleWrapperClassName: styles.headerTitleWrapper }}
      />
      <Box gap="l" direction="column" id={gamesListId}>
        {gamesSections.map((gamesSection) => (
          <Box
            direction="column"
            key={categorySectionsInfo[gamesSection.sectionId]?.title}
          >
            <GameSectionTitle
              title={categorySectionsInfo[gamesSection.sectionId]?.title || ''}
              tooltipTitle={
                categorySectionsInfo[gamesSection.sectionId]?.tooltipTitle || ''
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
              isWithLiveRtpInfo={isLiveRtpCategory}
              pageSize={isMobile ? 6 : MULTICATEGORY_SUBCATEGORY_MAX_GAMES}
              onShowMoreClick={() =>
                handleShowMoreClick(gamesSection.sectionId)
              }
              isShowJackpotTicker={true}
            />
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default CasinoLiveRtpSection;
