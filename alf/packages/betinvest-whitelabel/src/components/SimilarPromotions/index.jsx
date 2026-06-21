import { useMemo } from 'react';
import { isEmpty, keyBy } from 'lodash-es';
import { BatchCarousel, Box } from '@alf/uikit';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import {
  PROMOTION_ITEM_TYPES,
  usePromotionsStore
} from '@namespace/promotions';
import { checkIsActivePromo } from '@namespace/promotions/src/utils';
import { PromotionsSmallCard } from '../Promo/PromotionsSmallCard';

import styles from './index.module.css';

export const SimilarPromotions = ({ isPromotionPage, mayBeInterestedIn }) => {
  const { t, language } = useI18n();
  const promotions = usePromotionsStore('promotions');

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

  if (isEmpty(activeSimilarPromos)) {
    return null;
  }

  return (
    <Box
      direction="column"
      className={styles.wrapper}
      data-role="recently-promotions-wrapper"
    >
      <Box
        data-role="recently-promotions-list-of-promos"
        direction="row"
        className={styles.sliderContainer}
      >
        <BatchCarousel
          language={language}
          LocalizedLink={LocalizedLink}
          showDots={true}
          classNames={{
            titleWrapper: styles.titleWrapper,
            titleClassName: styles.titleText
          }}
          title={t(`web.tournaments.maybeinterested`)}
          slidesPerView={6}
          spaceBetween={16}
          breakpoints={{
            0: { slidesPerView: 1 },
            500: { slidesPerView: 1.5 },
            650: { slidesPerView: 2 },
            820: { slidesPerView: 2.5 },
            1024: { slidesPerView: 3 },
            1200: { slidesPerView: 3.5 },
            1360: { slidesPerView: 4 }
          }}
        >
          {activeSimilarPromos.map((promo, index) => (
            <PromotionsSmallCard
              index={index + 1}
              promo={promo}
              isInterestedInView={true}
              showPromotionTags={isPromotionPage}
              key={`similar-promo-${promo.promoId}`}
            />
          ))}
        </BatchCarousel>
      </Box>
    </Box>
  );
};
