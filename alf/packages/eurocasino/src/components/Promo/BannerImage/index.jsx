import { Box } from '@alf/uikit';
import { ResponsiveImage } from '@namespace/common';

import styles from './index.module.css';

export const BannerImage = ({ imageSrc, setIsError }) => {
  return (
    <Box className={styles.bannerImageWrapper}>
      <ResponsiveImage
        src={imageSrc}
        onError={() => setIsError(true)}
        alt="promoImage"
        data-role="promotion-item-banner"
        className={styles.image}
        srcSetUnitsType="w"
        sizes="(min-width: 1440px): 1400px, 98vw"
        sizesRange="640-3840"
        fullWidth={true}
      />
    </Box>
  );
};
