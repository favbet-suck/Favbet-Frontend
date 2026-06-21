import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import {
  gamesPlaceholder,
  SimpleGamesList,
  useGetFeedName
} from '@namespace/games';
import { useI18n } from '@namespace/i18n';
import { usePromotionGames } from '../../hooks';
import { SegmentedFeed } from '../../store/types';
import { useGetActualServiceUrl } from './utils/useGetActualServiceUrl';
import { usePromotionGamesResolvedCategory } from './utils/usePromotionGamesResolvedCategory';

import styles from './index.module.css';

type PromotionGamesSectionProps = {
  className?: string;
  defaultFeed?: string;
  segmentedFeeds: SegmentedFeed[] | [];
  actionLink: string;
  serviceUrl: string;
  promoLink: string;
  defaultFeedCategory?: string;
};

export const PromotionGamesSection = ({
  className,
  defaultFeed,
  segmentedFeeds = [],
  actionLink,
  serviceUrl,
  promoLink,
  defaultFeedCategory
}: PromotionGamesSectionProps) => {
  const { t } = useI18n();

  const feedName = useGetFeedName(null, { defaultFeed, segmentedFeeds });

  const feedCategory = usePromotionGamesResolvedCategory({
    segmentedFeeds,
    defaultFeedCategory
  });

  const { onShowAllGames, isLoaded, games, isLoading } = usePromotionGames({
    feedNames: feedName,
    limit: 60,
    feedCategory: feedCategory || ''
  });

  const actualServiceUrl = useGetActualServiceUrl(serviceUrl);

  if (isLoaded && games.length === 0) {
    return null;
  }

  return (
    <Box
      className={clsx([styles.wrapper, className])}
      direction="column"
      data-role="promotion-games-section-wrapper"
    >
      <Box
        className={styles.sectionTitleWrapper}
        align="center"
        data-role="promotion-item-title"
      >
        <AText
          className={styles.sectionTitle}
          breed="BU"
          color="txt_color_1"
          data-role="promotion-item-title"
        >
          {t(`web.tournaments.games.title`)}
        </AText>
      </Box>
      <Box
        className={styles.sectionContent}
        justify="center"
        align="center"
        direction="column"
        data-role="promotion-games-section"
      >
        <Box
          className={styles.gamesListWrapper}
          data-role="promotion-games-list-wrapper"
        >
          <SimpleGamesList
            games={!isLoaded ? gamesPlaceholder : games}
            showMoreUrl={actionLink}
            serviceUrl={actualServiceUrl}
            gameBackTo={actionLink || promoLink}
            onShowAllGames={onShowAllGames}
            isLoading={isLoading}
          />
        </Box>
      </Box>
    </Box>
  );
};
