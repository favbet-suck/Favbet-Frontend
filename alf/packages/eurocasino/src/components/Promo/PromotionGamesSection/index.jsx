import { AText, Box, Button } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { gamesPlaceholder, useGetFeedName } from '@namespace/games';
import { useI18n } from '@namespace/i18n';
import {
  PROMO_TYPES,
  useGetActivePromoType,
  useGetActualServiceUrl,
  usePromotionGames,
  usePromotionGamesResolvedCategory
} from '@namespace/promotions';
import { useHistory } from '@namespace/router';
import { SimpleGamesList, useGetGameTagsConfig } from '../../../libs/games';

import styles from './index.module.css';

export const PromotionGamesSection = ({
  defaultFeed,
  segmentedFeeds = [],
  actionLink,
  serviceUrl,
  promoLink,
  defaultFeedCategory = null
}) => {
  const { t } = useI18n();
  const { push } = useHistory();
  const { isMobile } = useDeviceStore();
  const activePromoType = useGetActivePromoType();
  const isTournamentPage = activePromoType === PROMO_TYPES.tournament;
  const feedName = useGetFeedName(null, { defaultFeed, segmentedFeeds });
  const gameTagsConfig = useGetGameTagsConfig();
  const actualServiceUrl = useGetActualServiceUrl(serviceUrl);

  const feedCategory = usePromotionGamesResolvedCategory({
    segmentedFeeds,
    defaultFeedCategory
  });

  const { onShowAllGames, isLoaded, games, isLoading } = usePromotionGames({
    feedNames: feedName,
    feedCategory,
    limit: 60
  });

  const onClick = () => {
    push(actionLink);
  };

  if (isLoaded && games.length === 0) {
    return null;
  }

  return (
    <Box className={styles.wrapper} direction="column">
      <Box className={styles.gamesContainer} gap="ms" direction="column">
        <Box
          className={styles.sectionTitleWrapper}
          align="center"
          data-role="promotion-item-title"
        >
          <AText
            breed="R"
            size="2xl"
            color="txt_color_1"
            className={styles.sectionTitle}
          >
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
                rowsStep: isMobile ? 4 : 2,
                rowsPaginationLimit: isMobile ? 12 : 6
              })}
              classNames={{
                gamesListClassName: styles.gamesListClass,
                gameItemClassName: styles.gameItemClass,
                showMoreClassName: styles.showMoreClass,
                showMoreTextClassName: styles.showMoreTextClass
              }}
            />
          </Box>
        </Box>
      </Box>

      {actionLink && (
        <Box
          className={styles.wrapperTakePartButton}
          justify="center"
          padding="ms 0 0 0"
        >
          <Button
            className={styles.takePartButton}
            onClick={onClick}
            actionType="color1"
            intent="primary"
            size="l"
            justify="center"
          >
            {t('web.tournaments.games.play')}
          </Button>
        </Box>
      )}
    </Box>
  );
};
