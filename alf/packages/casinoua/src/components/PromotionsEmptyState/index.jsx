import { AText, Box, Button } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';
import { PROMO_TYPES } from '@namespace/promotions';

import styles from './index.module.css';

const promoTypeToPlaceholderImage = {
  [PROMO_TYPES.promotion]: 'general/not_bonus_found',
  [PROMO_TYPES.tournament]: 'general/tournaments'
};
const promoTypeToTranslationRoot = {
  [PROMO_TYPES.promotion]: 'web.promo.nopromo',
  [PROMO_TYPES.tournament]: 'web.tournaments.notournaments'
};

export const PromotionsEmptyState = ({ activePromoType }) => {
  const { t } = useI18n();
  const { home } = useGeneralRoutes();
  const isTournamentPage = activePromoType === PROMO_TYPES.tournament;

  return (
    <Box
      className={styles.wrapper}
      align="center"
      direction="column"
      style={
        isTournamentPage
          ? {}
          : {
              background: 'url(/images/promos/promo-bg.png)',
              backgroundRepeat: 'no-repeat',
              backgroundSize: 'cover'
            }
      }
    >
      <Box className={styles.emptyImageBG} />
      <Image
        className={styles.placeholderImage}
        name={promoTypeToPlaceholderImage[activePromoType]}
        alt="placeholderImage"
      />
      <AText
        component="span"
        className={styles.placeholderText}
        breed="BU"
        color="txt_color_1"
        align="center"
      >
        {t(`${promoTypeToTranslationRoot[activePromoType]}.1`)}
        <AText
          className={styles.placeholderText}
          breed="BU"
          color="accent_color_4"
          align="center"
        >
          {t(`${promoTypeToTranslationRoot[activePromoType]}.2`)}
        </AText>
        <AText
          className={styles.placeholderText}
          breed="BU"
          color="txt_color_1"
          align="center"
        >
          {t(`${promoTypeToTranslationRoot[activePromoType]}.3`)}
        </AText>
      </AText>
      <Button
        component={LocalizedLink}
        to={home}
        className={styles.button}
        isNextButton={true}
        size="xl"
      >
        <AText className={styles.buttonText} size="xl" breed="R">
          {t(`${promoTypeToTranslationRoot[activePromoType]}.button`)}
        </AText>
      </Button>
    </Box>
  );
};
