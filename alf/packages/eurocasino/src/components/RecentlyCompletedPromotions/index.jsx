import { clsx } from 'clsx';
import { AText, Box, SwiperCarousel } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { PROMO_TYPES, PROMOTION_ITEM_TYPES } from '@namespace/promotions';
import { useRouteParams } from '@namespace/router';
import { useGetThemeConfig } from '@namespace/themes';
import { PromotionsSmallCard } from '../Promo/PromotionsSmallCard';

import styles from './index.module.css';

const promoTypeToWrapperClass = {
  [PROMOTION_ITEM_TYPES.PROMOTION]: styles.wrapperPromotion,
  [PROMOTION_ITEM_TYPES.TOURNAMENT]: styles.wrapperTournament
};

export const RecentlyCompletedPromotions = ({
  activePromoType,
  activeRecentlyPromos
}) => {
  const { t } = useI18n();
  const { tag: pathTag } = useRouteParams(`/:promotions/:category/:tag`);
  const { isDesktop } = useDeviceStore();
  const { dotsConfig = {} } = useGetThemeConfig('RecentlyCompletedPromotions');
  const promoType = activeRecentlyPromos?.[0]?.type;

  return (
    <Box
      direction="column"
      gap="m"
      className={clsx(styles.wrapper, promoTypeToWrapperClass[promoType])}
      data-role="recently-promotions-wrapper"
    >
      <Box gap="s" direction="row" align="center">
        <Icon size="l" name="icons/categories/dice_games" />

        <AText size="xl" breed="B">
          {t(`web.${activePromoType}.recentlycompleted.title`)}
        </AText>
      </Box>
      <Box
        data-role="recently-promotions-list-of-promos"
        direction="row"
        className={clsx(styles.sliderContainer, styles.sliderContainerWrapper)}
      >
        <SwiperCarousel
          className={styles.sliderContainer}
          navigation={{
            arrows: false,
            ...dotsConfig
          }}
          autoPlay={false}
          animationDuration={500}
          spaceBetween={isDesktop ? 16 : 8}
          breakpoints={
            activePromoType === PROMO_TYPES.tournament
              ? {
                  0: { slidesPerView: 1 },
                  768: { slidesPerView: 2 },
                  1366: { slidesPerView: 3 }
                }
              : {
                  0: { slidesPerView: 'auto' },
                  768: { slidesPerView: 4 },
                  1366: { slidesPerView: 5 }
                }
          }
        >
          {activeRecentlyPromos.map((promo, index) => {
            const key = `recently-promo-${pathTag}-${index}`;

            return (
              <PromotionsSmallCard
                index={index + 1}
                pathTag={pathTag}
                promo={promo}
                key={key}
              />
            );
          })}
        </SwiperCarousel>
      </Box>
    </Box>
  );
};
