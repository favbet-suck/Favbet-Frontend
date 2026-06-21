import { AText, Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { gamesPlaceholder, useGetFeedName } from '@namespace/games';
import { useI18n } from '@namespace/i18n';
import {
  PROMO_TYPES,
  useGetActualServiceUrl,
  usePromotionGames
} from '@namespace/promotions';
import { useGetActivePromoType } from '@namespace/promotions/src/hooks';
import { SimpleGamesList, useGetGameTagsConfig } from '../../../libs/games';

import styles from './index.module.css';

export const PromotionGamesSection = ({
  defaultFeed,
  segmentedFeeds = [],
  actionLink,
  serviceUrl,
  promoLink
}) => {
  const { t } = useI18n();
  const { isMobile } = useDeviceStore();
  const activePromoType = useGetActivePromoType();
  const isTournamentPage = activePromoType === PROMO_TYPES.tournament;

  const feedName = useGetFeedName(null, { defaultFeed, segmentedFeeds });
  const gameTagsConfig = useGetGameTagsConfig();

  const actualServiceUrl = useGetActualServiceUrl(serviceUrl);

  const { onShowAllGames, isLoaded, games, isLoading } = usePromotionGames({
    feedNames: feedName,
    limit: 60
  });

  return (
    <Box className={styles.wrapper} direction="column">
      <Box
        className={styles.gamesContainer}
        gap={isMobile ? 'm' : 'ms'}
        direction="column"
      >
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
              {...(isTournamentPage && {
                rowsStep: isMobile ? 3 : 2,
                rowsPaginationLimit: isMobile ? 9 : 6,
                classNames: {
                  gameItemClassName: styles.gameItemClassName,
                  showMoreClassName: styles.showMoreClassName,
                  showMoreTextClassName: styles.showMoreTextClassName
                }
              })}
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
