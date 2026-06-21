import { AText, Box, Button } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { PROMO_TYPES } from '../../../../../constants';
import { PromoConfig } from '../../../../../store/normalize/types';

import styles from './index.module.css';

type PromotionsEmptyStateProps = {
  activePromoType: string;
  promotionTabs: PromoConfig;
  withPlayButton?: boolean;
  title?: string;
  // eslint-disable-next-line react/no-unused-prop-types
  enabledTypes?: string[];
};

export const PromotionsEmptyState = ({
  activePromoType,
  promotionTabs,
  withPlayButton = false,
  title = ''
}: PromotionsEmptyStateProps) => {
  const { isDesktop } = useDeviceStore();
  const { t } = useI18n();

  const { games } = useGeneralRoutes();

  return (
    <Box
      className={styles.wrapper}
      justify="center"
      align="center"
      direction="column"
      data-role="promotions-empty-state"
    >
      <img
        className={styles.placeholderImage}
        src={
          promotionTabs[
            activePromoType as (typeof PROMO_TYPES)[keyof typeof PROMO_TYPES]
          ]?.placeholderImage
        }
        alt="placeholderImage"
        data-role="promotions-empty-state-image"
      />
      <AText
        className={styles.placeholderText}
        breed="BU"
        size={isDesktop ? '3xl' : '2xl'}
        color="txt_color_7"
        align="center"
        data-role="promotions-empty-state-title"
      >
        {title || t(`web.${activePromoType}.placeholder`)}
      </AText>
      {withPlayButton && (
        <Button
          component={LocalizedLink}
          to={games}
          className={styles.buttonPlay}
          isNextButton={true}
          size="xl"
          data-role="promotions-empty-state-play-button"
        >
          <AText
            className={styles.buttonText}
            size="xl"
            breed="R"
            data-role="promotions-empty-state-play-button-text"
          >
            {t(`web.${activePromoType}.lobby.buttonplay`)}
          </AText>
        </Button>
      )}
    </Box>
  );
};
