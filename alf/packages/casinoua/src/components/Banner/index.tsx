import { DOTS_TYPE } from '@alf/uikit';
import { Banner as CoreBanner } from '@namespace/layout';

import styles from './index.module.css';

const Banner = ({ id }: { id: string }) => {
  return (
    <CoreBanner
      id={id}
      isCustomDots={true}
      isSlideDraggable={false}
      isTwoSlidesPerView={true}
      dotsConfig={{
        type: DOTS_TYPE.SMALL,
        color: 'accent_color_6',
        classNames: {
          general: styles.dotsWrapper,
          dot: styles.dot,
          activeDot: styles.activeDot,
          dotWrapper: styles.dotWrapper
        }
      }}
      isIgnoreHeightFromCMSConfig={true}
      classNames={{
        container: styles.slideIsNotFullScreenImgContainer
      }}
      slideClassNames={{
        slideImg: styles.slideIsNotFullScreenImg,
        slideSkeleton: styles.slideIsNotFullScreenSkelet,
        slideLinkClassName: styles.slideLinkClassName
      }}
      carouselProps={{
        className: styles.carouselClassName,
        spaceBetween: 8
      }}
    />
  );
};

export default Banner;
