import { BatchCarousel, Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { useRouteParams } from '@namespace/router';
import { PromotionsSmallCard } from '../Promo/PromotionsSmallCard';
import { PromoSection } from '../PromotionsLobby/PromoSection';

import styles from './index.module.css';

export const RecentlyCompletedPromotions = ({
  activePromoType,
  activeRecentlyPromos
}) => {
  const { t } = useI18n();
  const { isMobile } = useDeviceStore();
  const { category: categoryPath, tag: pathTag } = useRouteParams(
    `/:promotions/:category/:tag`
  );

  return (
    <Box
      direction="column"
      className={styles.wrapper}
      data-role="recently-promotions-wrapper"
    >
      {isMobile ? (
        <Box
          gap="m"
          direction="column"
          padding="m 0"
          data-role="recently-promotions-list-of-promos"
        >
          <PromoSection
            promos={activeRecentlyPromos}
            isUseShowMoreSplitButton={true}
            Component={PromotionsSmallCard}
            customTitleKey={`web.${activePromoType}.recentlycompleted.title`}
            componentClassName={styles.listItem}
            name="recentlycompleted"
            showConfig={{
              recentlycompleted: 1
            }}
          />
        </Box>
      ) : (
        <Box
          data-role="recently-promotions-list-of-promos"
          direction="row"
          className={styles.sliderContainer}
        >
          <BatchCarousel
            classNames={{
              titleWrapper: styles.titleWrapper,
              titleClassName: styles.titleText,
              slideClassName: styles.slideClassName
            }}
            LocalizedLink={LocalizedLink}
            title={t(`web.${activePromoType}.recentlycompleted.title`)}
            spaceBetween={16}
            slidesPerView="auto"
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
      )}
    </Box>
  );
};
