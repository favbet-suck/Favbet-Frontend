import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from '../index.module.css';

export const PromotionsSmallCardTitle = ({ promo }) => {
  const { t } = useI18n();
  const { promoId, titleTranslationKey } = promo;

  return (
    <Box
      direction="column"
      justify="end"
      align="start"
      padding="s"
      className={styles.promotionTitle}
    >
      <Box padding="s 0 0 0" className={styles.promotionTitleTxtWrapper}>
        <AText
          breed="BU"
          size="xs"
          overflow="ellipsis"
          data-role="promotions-item-title"
        >
          {t(`${titleTranslationKey}`, promoId)}
        </AText>
      </Box>
    </Box>
  );
};
