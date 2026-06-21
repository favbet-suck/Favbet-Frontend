import { useCallback, useState } from 'react';
import { Banner as CoreBanner } from '@namespace/layout';
import { QuickRegistrationModalWrapper } from './QuickRegistrationModal';

import styles from './index.module.css';

const Banner = ({ id }: { id: string }) => {
  const [showQuickRegistration, setShowQuickRegistration] = useState(false);

  const handleAnyBannerImageLoad = useCallback(() => {
    setShowQuickRegistration(true);
  }, []);

  return (
    <CoreBanner
      id={id}
      isSlideDraggable={false}
      isTwoSlidesPerView={true}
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
        spaceBetween: 8,
        navigation: {
          arrows: false,
          dots: false
        },
        ...(showQuickRegistration
          ? {
              headerComponent: <QuickRegistrationModalWrapper />
            }
          : {})
      }}
      onAnyBannerImageLoad={handleAnyBannerImageLoad}
    />
  );
};

export default Banner;
