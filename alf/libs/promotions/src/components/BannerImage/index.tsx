import { useState } from 'react';
import { AText, Box } from '@alf/uikit';
import { ResponsiveImage } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

type BannerImageProps = {
  isTournamentYouAreLabelInShown: boolean;
  defaultPromoImage: string;
  promoImage: string;
};

export const BannerImage = ({
  isTournamentYouAreLabelInShown,
  defaultPromoImage,
  promoImage
}: BannerImageProps) => {
  const [isError, setIsError] = useState(false);
  const { t } = useI18n();
  const { isMobile } = useDeviceStore();

  const imageSrc =
    (isError ? defaultPromoImage : promoImage) || defaultPromoImage;

  return (
    <Box>
      {isTournamentYouAreLabelInShown && (
        <Box
          className={styles.bannerImageYouAreInLabelWrapper}
          padding={isMobile ? 'xs s xs xs' : 's m s s'}
          align="center"
        >
          <Box margin={isMobile ? '0 s 0 0' : '0 m 0 0'}>
            <Icon
              name="icons/general/state/success"
              size={isMobile ? 'xs' : 'l'}
              color="txt_color_4"
            />
          </Box>
          <AText breed="BU" size={isMobile ? 'l' : '2xl'} color="txt_color_4">
            {t('web.promo.tag.youAreIn')}
          </AText>
        </Box>
      )}
      <ResponsiveImage
        src={imageSrc}
        onError={() => setIsError(true)}
        alt="promoImage"
        data-role="promotion-item-banner"
        className={styles.image}
        srcSetUnitsType="w"
        sizes="(max-width: 1355px): 100vw, 1355px"
        sizesRange="640-3840"
        fullWidth={true}
      />
    </Box>
  );
};
