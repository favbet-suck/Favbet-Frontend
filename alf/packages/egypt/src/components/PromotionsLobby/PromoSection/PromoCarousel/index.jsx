import { BatchCarousel, Box } from '@alf/uikit';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { PromotionsItemWrapper } from '@namespace/promotions';

import styles from './index.module.css';

export const PromoCarousel = ({ promosList = [], sectionName }) => {
  const { language } = useI18n();

  return (
    <Box className={styles.sliderContainer}>
      <BatchCarousel
        language={language}
        LocalizedLink={LocalizedLink}
        classNames={{ titleClassName: styles.titleTxt }}
        title={sectionName}
        slidesPerView="auto"
        spaceBetween={16}
        breakpoints={{
          320: { slidesPerView: 1 },
          480: { slidesPerView: 1.5 },
          720: { slidesPerView: 2 },
          992: { slidesPerView: 3 },
          1280: { slidesPerView: 4 }
        }}
        showDots={true}
      >
        {promosList.map((promo, index) => (
          <PromotionsItemWrapper
            key={promo.promoId}
            promo={promo}
            index={index + 1}
            tagPath="all"
            isNeedWideImage={false}
            isNeedLink={true}
          />
        ))}
      </BatchCarousel>
    </Box>
  );
};
