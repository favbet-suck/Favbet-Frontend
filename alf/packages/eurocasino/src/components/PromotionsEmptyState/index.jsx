import { AText, Box, Button } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';
import { PROMO_TYPES } from '@namespace/promotions';

import styles from './index.module.css';

const promoTypeToPlaceholderImage = {
  [PROMO_TYPES.promotion]: 'general/fire',
  [PROMO_TYPES.tournament]: 'general/cup'
};
const promoTypeToTranslationRoot = {
  [PROMO_TYPES.promotion]: 'web.promo.nopromo',
  [PROMO_TYPES.tournament]: 'web.tournaments.notournaments'
};

const promoTypeToTitleKey = {
  [PROMO_TYPES.promotion]: 'web.promotions.customTitle',
  [PROMO_TYPES.tournament]: 'web.tournaments.lobby.title'
};

export const PromotionsEmptyState = ({ activePromoType }) => {
  const { t } = useI18n();
  const { home } = useGeneralRoutes();
  const { isDesktop } = useDeviceStore();

  return (
    <>
      {!isDesktop && (
        <AText
          breed="B"
          color="txt_color_1"
          size="xl"
          className={styles.titleClass}
        >
          {t(promoTypeToTitleKey[activePromoType])}
        </AText>
      )}
      <Box
        className={styles.wrapper}
        align="center"
        direction="column"
        gap="lg"
      >
        <Image
          className={styles.placeholderImage}
          name={promoTypeToPlaceholderImage[activePromoType]}
          alt="placeholderImage"
        />
        <Box direction="column" align="center" gap="s">
          <AText
            component="span"
            breed="BU"
            align="center"
            size="xl"
            className={styles.infoText}
            color="txt_color_1"
          >
            {t(`${promoTypeToTranslationRoot[activePromoType]}.1`)}
          </AText>
          <AText
            className={styles.textInfo}
            breed="R"
            align="center"
            size="m"
            color="po_txt_color_1"
          >
            {t(`${promoTypeToTranslationRoot[activePromoType]}.2`)}
          </AText>
        </Box>
        <Button
          component={LocalizedLink}
          to={home}
          className={styles.button}
          size="m"
          intent="secondary"
        >
          {t(`${promoTypeToTranslationRoot[activePromoType]}.button`)}
        </Button>
      </Box>
    </>
  );
};
