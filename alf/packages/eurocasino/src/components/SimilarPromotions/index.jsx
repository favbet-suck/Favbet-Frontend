import { useMemo } from 'react';
import { keyBy } from 'lodash-es';
import { AText, Box, SwiperCarousel } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import {
  PROMOTION_ITEM_TYPES,
  usePromotionsStore
} from '@namespace/promotions';
import { checkIsActivePromo } from '@namespace/promotions/src/utils';
import { PromotionsSmallCard } from '../Promo/PromotionsSmallCard';

import styles from './index.module.css';

export const SimilarPromotions = ({ mayBeInterestedIn }) => {
  const { t } = useI18n();
  const promotions = usePromotionsStore('promotions');
  const { isDesktop } = useDeviceStore();

  const parsedPromotions = useMemo(
    () => keyBy(promotions, 'promoId'),
    [promotions]
  );

  const similarPromotions = mayBeInterestedIn
    .map(({ promoId }) => parsedPromotions[promoId])
    .filter(Boolean);

  const activeSimilarPromos = useMemo(
    () =>
      similarPromotions?.filter(({ enabled, type, showFrom, showTo }) => {
        const isCorrectType =
          Object.values(PROMOTION_ITEM_TYPES).includes(type);
        const isActivePromo = checkIsActivePromo(showFrom, showTo, false);
        const isEnabledPromo = enabled;

        return isEnabledPromo && isActivePromo && isCorrectType;
      }),
    [similarPromotions]
  );

  return activeSimilarPromos.length ? (
    <Box className={styles.wrapper} direction="column">
      <Box className={styles.carouselContainer}>
        <SwiperCarousel
          className={styles.sliderContainer}
          headerComponent={
            <Box
              gap="s"
              direction="row"
              align="center"
              className={styles.similarPromosTitle}
            >
              <Icon size="l" name="icons/categories/dice_games" />

              <AText size="xl" breed="B">
                {t('web.tournaments.maybeinterested')}
              </AText>
            </Box>
          }
          spaceBetween={8}
          navigation={{
            arrows: isDesktop
          }}
          breakpoints={{
            0: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1366: { slidesPerView: 3 }
          }}
          arrow={{
            leftClass: styles.sliderArrow,
            rightClass: styles.sliderArrow,
            isHideAtEdge: true
          }}
          autoPlay={false}
          animationDuration={200}
        >
          {activeSimilarPromos.map((promo, index) => (
            <PromotionsSmallCard
              index={index + 1}
              promo={promo}
              isInterestedInView={true}
              key={`similar-promo-${promo.promoId}`}
            />
          ))}
        </SwiperCarousel>
      </Box>
    </Box>
  ) : null;
};
