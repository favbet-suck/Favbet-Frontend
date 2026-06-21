import { useEffect, useMemo, useRef } from 'react';
import { clsx } from 'clsx';
import { isEmpty, isEqual, keyBy } from 'lodash-es';
import { AText, Box, SwiperCarousel } from '@alf/uikit';
import { useConfig } from '@namespace/cms';
import { useDeviceStore, useGetPlatform } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { useRouteParams } from '@namespace/router';
import { useUserSegmentsIncludes } from '@namespace/segments';
import { useGetThemeConfig, useThemeComponents } from '@namespace/themes';
import { useAccountStatuses } from '@namespace/user/src/store';
import { DEFAULT_PROMO_TYPE, PROMO_TYPES } from '../../constants';
import { useGetActivePromoType } from '../../hooks';
import { promotionsActions, usePromotionsStore } from '../../store';
import { parseRecentlyPromoConfig } from '../../store/normalize';
import checkIsActivePromo from '../../utils/checkIsActivePromo';
import { RecentlyPromoItem as RecentlyPromoItemDefault } from './RecentlyPromoItem';

import styles from './index.module.css';

const { FETCH_RECENTLY_COMPLETED_PROMOTIONS_PLEX } = promotionsActions;

const isUsePlex = import.meta.env.IS_USE_PLEX_API_GENERAL?.split(',').includes(
  'promotions'
);

const RecentlyCompletedPromotions = ({ id }: { id: string | number }) => {
  const prevRecentlyCompletedPromotionsIdsRef = useRef<string[]>([]);
  const { t, language } = useI18n();
  const platform = useGetPlatform();
  const { isDesktop } = useDeviceStore();
  const { isBonusHunter, isAddictedUser } = useAccountStatuses();
  const { config = {} } = useConfig(id);
  const filteredSegments = useUserSegmentsIncludes();
  const { promotions, recentlyCompletedPromotions } = usePromotionsStore([
    'promotions',
    'recentlyCompletedPromotions'
  ]);
  const currentRecentlyCompletedPromotions = isUsePlex
    ? recentlyCompletedPromotions
    : promotions;
  const { category: categoryPath, tag: pathTag } = useRouteParams(
    `/:promotions/:category/:tag`
  );
  const parsedConfig = useMemo(
    () => parseRecentlyPromoConfig(config),
    [config]
  );
  const parsedPromoApi = useMemo(
    () => keyBy(currentRecentlyCompletedPromotions, 'promoId'),
    [currentRecentlyCompletedPromotions]
  );

  const activePromoType = useGetActivePromoType();

  const { showRecentlyCompletedPromotions = false, list = {} } =
    parsedConfig[categoryPath || DEFAULT_PROMO_TYPE] || {};

  const filteredPromotions = Object.keys(list)
    .map((promoId) => parsedPromoApi[promoId] || false)
    .filter(Boolean);

  const activeRecentlyPromos = useMemo(
    () =>
      Object.values(filteredPromotions)?.filter(
        ({ promoId, enabled, showFrom, showTo, type }) => {
          const isActivePromo = checkIsActivePromo(showFrom, showTo, true);
          const isCorrectType =
            categoryPath === PROMO_TYPES[type as keyof typeof PROMO_TYPES];
          const promoItemSegments = list ? list[promoId]?.userSegments : [];
          const isPromoIncludedInSegments = filteredSegments(promoItemSegments);

          return (
            (isUsePlex || enabled) &&
            isPromoIncludedInSegments &&
            isActivePromo &&
            isCorrectType
          );
        }
      ),
    [filteredPromotions, categoryPath, list, filteredSegments]
  );

  useEffect(() => {
    if (
      isUsePlex &&
      list &&
      !isEqual(Object.keys(list), prevRecentlyCompletedPromotionsIdsRef.current)
    ) {
      FETCH_RECENTLY_COMPLETED_PROMOTIONS_PLEX({
        platform,
        language,
        promoIds: Object.keys(list),
        refetch: true
      });
      prevRecentlyCompletedPromotionsIdsRef.current = Object.keys(list);
    }
  }, [language, list, platform]);

  const {
    PromotionsSmallCard = RecentlyPromoItemDefault,
    RecentlyCompletedPromotions: PartnerRecentlyCompletedPromotions
  } = useThemeComponents();
  const { dotsConfig = {} } = useGetThemeConfig('RecentlyCompletedPromotions');

  if (
    !showRecentlyCompletedPromotions ||
    isEmpty(activeRecentlyPromos) ||
    isBonusHunter ||
    isAddictedUser
  ) {
    return null;
  }

  if (PartnerRecentlyCompletedPromotions) {
    return (
      <PartnerRecentlyCompletedPromotions
        activePromoType={activePromoType}
        activeRecentlyPromos={activeRecentlyPromos}
      />
    );
  }

  return (
    <Box
      direction="column"
      className={styles.wrapper}
      data-role="recently-promotions-wrapper"
    >
      <AText
        data-role="recently-promotions-title"
        className={styles.recentlyTitle}
        breed="B"
        color="txt_color_1"
      >
        {t(`web.${activePromoType}.recentlycompleted.title`)}
      </AText>
      <Box
        data-role="recently-promotions-list-of-promos"
        direction="row"
        className={clsx(styles.sliderContainer, styles.sliderContainerWrapper)}
      >
        <SwiperCarousel
          className={styles.sliderContainer}
          navigation={{
            arrows: isDesktop,
            ...dotsConfig
          }}
          autoPlay={false}
          animationDuration={500}
          spaceBetween={8}
          slidesPerView="auto"
          arrow={
            isDesktop
              ? {
                  name: 'icons/general/nav/back',
                  leftClass: styles.sliderArrow,
                  rightClass: `${styles.sliderArrow} ${styles.sliderArrowRight}`,
                  background: `${styles.sliderArrowBackground}`,
                  isHideAtEdge: true
                }
              : undefined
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

export default RecentlyCompletedPromotions;
