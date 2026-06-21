import { AText } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from '../index.module.css';

export const PromotionsSmallCardTitle = ({ promo }) => {
  const { t } = useI18n();
  const { promoId, titleTranslationKey } = promo;

  return (
    <AText
      breed="B"
      size="xs"
      color="txt_color_1"
      transform="uppercase"
      data-role="promotions-item-title"
      overflow="ellipsis"
      className={styles.recentlyPromoTitle}
    >
      {t(`${titleTranslationKey}`, promoId)}
    </AText>
  );
};
