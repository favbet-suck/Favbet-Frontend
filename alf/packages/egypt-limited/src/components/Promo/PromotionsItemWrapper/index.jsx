import { forwardRef, useContext, useState } from 'react';
import { Box } from '@alf/uikit';
import { SiteSettingsContext } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { getPromoImage } from '@namespace/promotions';
import { useGetPromoImageByTheme } from '../utils/useGetPromoImageByTheme';
import { PromoItem } from './PromoItem';

import styles from './index.module.css';

export const PromotionsItemWrapper = forwardRef(
  (
    {
      promo = {},
      handleClickPromo,
      link,
      currentDefaultImageLink,
      currentDefaultImageLinkDark,
      currentImagesPerLanguage,
      realPageType,
      currentCurrency,
      isNeedWideImage = false
    },
    ref
  ) => {
    const [isError, setIsError] = useState(false);
    const [settings] = useContext(SiteSettingsContext);
    const { promoTags } = settings;
    const { settingsPerCurrency = [] } = promo;
    const { language } = useI18n();

    const getPromoImageByTheme = useGetPromoImageByTheme({ isNeedWideImage });

    const defaultPromoImage = getPromoImageByTheme(
      currentDefaultImageLink,
      currentDefaultImageLinkDark
    );

    const promoImage = getPromoImage(
      settingsPerCurrency,
      currentImagesPerLanguage,
      language,
      realPageType,
      currentCurrency,
      getPromoImageByTheme
    );

    return (
      <Box
        component={LocalizedLink}
        ref={ref}
        className={styles.promotionsItemContainer}
        direction="column"
        justify="start"
        align="center"
        onClick={handleClickPromo}
        data-role="promotions-item"
        to={link}
      >
        <Box className={styles.promotionsItemWrapper} justify="center">
          <img
            src={
              (isError ? defaultPromoImage : promoImage) || defaultPromoImage
            }
            className={styles.promoImage}
            onError={() => setIsError(true)}
            alt="promoImage"
            data-role="promotions-item-image"
          />
        </Box>
        <PromoItem promo={promo} promoTags={promoTags} />
      </Box>
    );
  }
);
