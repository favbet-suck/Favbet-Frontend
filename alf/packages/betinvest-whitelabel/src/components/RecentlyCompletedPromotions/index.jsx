import { BatchCarousel, Box } from '@alf/uikit';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { useRouteParams } from '@namespace/router';
import { PROMO_TYPES } from '../Promo/constants';
import { PromotionsSmallCard } from '../Promo/PromotionsSmallCard';

import styles from './index.module.css';

export const RecentlyCompletedPromotions = ({
  activePromoType,
  activeRecentlyPromos
}) => {
  const { t, language } = useI18n();
  const { category: categoryPath, tag: pathTag } = useRouteParams(
    `/:promotions/:category/:tag`
  );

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
          classNames={{
            titleWrapper: styles.titleWrapper,
            titleClassName: styles.titleText
          }}
          showDots={true}
          title={t(`web.${activePromoType}.recentlycompleted.title`)}
          spaceBetween={16}
          slidesPerView="auto"
          breakpoints={{
            0: { slidesPerView: 1 },
            540: { slidesPerView: 2 },
            720: { slidesPerView: 2 },
            992: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
            1280: {
              slidesPerView: activePromoType === PROMO_TYPES.tournament ? 4 : 5
            }
          }}
        >
          {activeRecentlyPromos.map((promo, index) => {
            const key = `recently-promo-${categoryPath}-${pathTag}-${index}`;

            return (
              <PromotionsSmallCard
                index={index + 1}
                pathTag={pathTag}
                promo={promo}
                key={key}
              />
            );
          })}
        </BatchCarousel>
      </Box>
    </Box>
  );
};
