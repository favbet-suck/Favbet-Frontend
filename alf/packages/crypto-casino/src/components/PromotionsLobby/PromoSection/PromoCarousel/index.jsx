import { BatchCarousel, Box } from '@alf/uikit';
import { LocalizedLink } from '@namespace/i18n';
import { PromotionsItemWrapper } from '@namespace/promotions';

import styles from './index.module.css';

export const PromoCarousel = ({ promosList = [], sectionName }) => {
  return (
    <Box className={styles.sliderContainer}>
      <BatchCarousel
        LocalizedLink={LocalizedLink}
        classNames={{
          titleWrapper: styles.titleWrapper,
          titleClassName: styles.titleTxt,
          slideClassName: styles.slideClassName
        }}
        title={sectionName}
        slidesPerView="auto"
        spaceBetween={16}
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
