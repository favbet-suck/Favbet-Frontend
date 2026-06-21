import { AText, Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { gamesPlaceholder, useGetFeedName } from '@namespace/games';
import { useI18n } from '@namespace/i18n';
import {
  useGetActualServiceUrl,
  usePromotionGames
} from '@namespace/promotions';
import { SimpleGamesList, useGetGameTagsConfig } from '../../../libs/games';

import styles from './index.module.css';

export const PromotionGamesSection = ({
  defaultFeed,
  segmentedFeeds = [],
  actionLink,
  serviceUrl,
  promoLink,
  category
}) => {
  const { t } = useI18n();
  const { isMobile } = useDeviceStore();

  const feedName = useGetFeedName(null, { defaultFeed, segmentedFeeds });
  const gameTagsConfig = useGetGameTagsConfig();

  const actualServiceUrl = useGetActualServiceUrl(serviceUrl);

  const { onShowAllGames, isLoaded, games, isLoading } = usePromotionGames({
    feedNames: feedName,
    limit: 60,
    feedCategory: category
  });

  return (
    <Box className={styles.wrapper} direction="column">
      <Box gap="ms" direction="column">
        <Box
          className={styles.sectionTitleWrapper}
          align="center"
          data-role="promotion-item-title"
        >
          <AText size="2xl" breed="RU" color="txt_color_1">
            {t('web.tournaments.games.title')}
          </AText>
        </Box>
        <Box
          className={styles.sectionContent}
          justify="center"
          align="center"
          direction="column"
        >
          <Box className={styles.gamesListWrapper}>
            <SimpleGamesList
              games={!isLoaded ? gamesPlaceholder : games}
              showMoreUrl={actionLink}
              showTags={true}
              gameTags={gameTagsConfig}
              serviceUrl={actualServiceUrl}
              gameBackTo={actionLink || promoLink}
              onShowAllGames={onShowAllGames}
              isLoading={isLoading}
              rowsStep={isMobile ? 3 : 2}
              rowsPaginationLimit={isMobile ? 9 : 6}
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
