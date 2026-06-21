import { forwardRef, useContext, useState } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { SiteSettingsContext } from '@namespace/cms';
import { ResponsiveImage } from '@namespace/common';
import { PromoItem } from './PromoItem';

import styles from './index.module.css';

export const PromotionsItemWrapper = forwardRef(
  (
    { promo = {}, handleClickPromo, defaultPromoImage, promoImage, className },
    ref
  ) => {
    const [isError, setIsError] = useState(false);
    const [settings] = useContext(SiteSettingsContext);
    const { promoTags } = settings;

    return (
      <Box
        ref={ref}
        className={clsx(styles.promotionsItemContainer, className)}
        direction="column"
        justify="start"
        align="center"
        onClick={handleClickPromo}
        data-role="promotions-item"
      >
        <Box className={styles.promotionsItemWrapper} justify="center">
          <ResponsiveImage
            src={
              (isError ? defaultPromoImage : promoImage) || defaultPromoImage
            }
            className={styles.promoImage}
            onError={() => setIsError(true)}
            alt="promoImage"
            fullWidth={true}
            data-role="promotions-item-image"
            srcSetUnitsType="w"
            sizes="(max-width: 1024px) 350px, (max-width: 1366px) 46vw, 32vw"
            sizesRange="384-1920"
          />
        </Box>
        <PromoItem promo={promo} promoTags={promoTags} />
      </Box>
    );
  }
);
