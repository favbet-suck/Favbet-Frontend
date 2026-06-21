import { useEffect, useMemo } from 'react';
import { keyBy } from 'lodash-es';
import { isEmpty } from 'ramda';
import { AText, Box, SwiperCarousel } from '@alf/uikit';
import { useDeviceStore, useGetPlatform } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { PromotionsItemWrapper } from '../../common/PromotionsItemWrapper';
import { PROMO_TYPES, PROMOTION_ITEM_TYPES } from '../../constants';
import { promotionsActions, usePromotionsStore } from '../../store';
import checkIsActivePromo from '../../utils/checkIsActivePromo';

import styles from './index.module.css';

type mayBeInterestedInItem = {
  promoId: string;
};

type SimilarPromotionsProps = {
  currentPromo: string;
  mayBeInterestedIn: mayBeInterestedInItem[];
};

const { FETCH_SIMILAR_PROMOTIONS_PLEX } = promotionsActions;

const isUsePlex = import.meta.env.IS_USE_PLEX_API_GENERAL?.split(',').includes(
  'promotions'
);

const SimilarPromotions = ({
  currentPromo,
  mayBeInterestedIn
}: SimilarPromotionsProps) => {
  const { t, language } = useI18n();
  const { isDesktop } = useDeviceStore();
  const similarPromotions = usePromotionsStore('similarPromotions');
  const promotions = usePromotionsStore('promotions');
  const platform = useGetPlatform();
  const mayBeInterestedInPromos = useMemo(
    () => mayBeInterestedIn?.map(({ promoId }) => promoId),
    [mayBeInterestedIn]
  );
  const parsedPromotions = useMemo(
    () => keyBy(isUsePlex ? similarPromotions : promotions, 'promoId'),
    [promotions, similarPromotions]
  );

  const parsedSimilarPromotions = mayBeInterestedIn
    .map(({ promoId }) => parsedPromotions[promoId])
    .filter(Boolean);

  const activeSimilarPromos = useMemo(
    () =>
      parsedSimilarPromotions?.filter(({ enabled, type, showFrom, showTo }) => {
        const isCorrectType = Object.values(PROMOTION_ITEM_TYPES).includes(
          type as keyof typeof PROMO_TYPES
        );
        const isActivePromo = checkIsActivePromo(showFrom, showTo, false);

        return (isUsePlex || enabled) && isActivePromo && isCorrectType;
      }),
    [parsedSimilarPromotions]
  );

  useEffect(() => {
    if (isUsePlex && !isEmpty(mayBeInterestedInPromos)) {
      FETCH_SIMILAR_PROMOTIONS_PLEX({
        language,
        platform,
        promoIds: mayBeInterestedInPromos
      });
    }
  }, [language, platform, mayBeInterestedInPromos]);

  return activeSimilarPromos.length > 0 ? (
    <Box
      className={styles.wrapper}
      direction="column"
      data-role="promotions-similar-wrapper"
    >
      <Box
        className={styles.title}
        align="center"
        justify="center"
        data-role="promotions-similar"
      >
        <AText
          breed="BU"
          size="l"
          color="txt_color_4"
          data-role="promotions-similar-title"
        >
          {t('web.promo.insterestedin.title')}
        </AText>
      </Box>
      <Box direction="row" margin="0 xs 0 0" className={styles.sliderContainer}>
        <SwiperCarousel
          className={styles.sliderContainer}
          navigation={{
            arrows: true
          }}
          autoPlay={false}
          animationDuration={500}
          arrow={
            isDesktop
              ? {
                  name: 'icons/general/nav/back',
                  leftClass: styles.sliderArrow,
                  rightClass: `${styles.sliderArrow} ${styles.sliderArrowRight}`,
                  isHideAtEdge: true
                }
              : undefined
          }
          slidesPerView="auto"
          spaceBetween={8}
        >
          {activeSimilarPromos.map((promo, index) => (
            <PromotionsItemWrapper
              index={index + 1}
              promo={promo}
              isSimilarPromo={true}
              currentPromo={currentPromo}
              key={`similar-promo-${promo.promoId}`}
            />
          ))}
        </SwiperCarousel>
      </Box>
    </Box>
  ) : null;
};

export default SimilarPromotions;
