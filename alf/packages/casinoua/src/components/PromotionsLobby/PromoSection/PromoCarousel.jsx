import { SwiperCarousel } from '@alf/uikit';
import { PromotionsItemWrapper } from '@namespace/promotions';

import styles from './index.module.css';

const PromoCarousel = ({ promosList = [] }) => (
  <SwiperCarousel
    spaceBetween={8}
    slidesPerView="auto"
    navigation={{
      arrows: false
    }}
    className={styles.slider}
    autoPlay={false}
    animationDuration={200}
  >
    {promosList.map((promo) => (
      <PromotionsItemWrapper promo={promo} key={promo.promoId} tagPath="all" />
    ))}
  </SwiperCarousel>
);

export default PromoCarousel;
