import { forwardRef, useContext, useState } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { OPTIMOVE_EVENTS } from '@namespace/analytics';
import { SiteSettingsContext } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { getPromoImage } from '@namespace/promotions';
import { useGetPromoImageByTheme } from '../utils/useGetPromoImageByTheme';
import { useLogPromoOptimove } from '../utils/useLogPromoOptimove';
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
      isNeedWideImage = false,
      className
    },
    ref
  ) => {
    const [isError, setIsError] = useState(false);
    const [settings] = useContext(SiteSettingsContext);
    const { promoTags } = settings;
    const { settingsPerCurrency = [], promoId } = promo;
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

    const onOptimoveLog = useLogPromoOptimove({
      eventName: OPTIMOVE_EVENTS.PROMOTION_CHECK,
      promoId
    });

    const onPromoClick = () => {
      onOptimoveLog();
      handleClickPromo();
    };

    return (
      <Box
        component={LocalizedLink}
        ref={ref}
        className={clsx(styles.promotionsItemContainer, className)}
        direction="column"
        justify="start"
        align="center"
        onClick={onPromoClick}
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
