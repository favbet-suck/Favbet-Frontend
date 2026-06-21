import { useMemo } from 'react';
import { keyBy } from 'lodash-es';
import { Box, SwiperCarousel } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import {
  PROMOTION_ITEM_TYPES,
  usePromotionsStore
} from '@namespace/promotions';
import { checkIsActivePromo } from '@namespace/promotions/src/utils';
import { GamesHeader } from '../../libs/games';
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

  return activeSimilarPromos.length > 0 ? (
    <Box className={styles.wrapper} direction="column">
      <Box className={styles.carouselContainer}>
        <SwiperCarousel
          headerComponent={
            <GamesHeader
              title={t('web.tournaments.maybeinterested')}
              withSliderArrow={true}
              classNames={{
                headerTitleWrapperClassName: styles.gamesHeader
              }}
            />
          }
          spaceBetween={8}
          navigation={{
            arrows: isDesktop
          }}
          slidesPerView="auto"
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
