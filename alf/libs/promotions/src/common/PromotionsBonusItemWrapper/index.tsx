import { Box } from '@alf/uikit';
import { PromoItemWrapperProps } from '../../store/types';
import { BonusItem } from './BonusItem';

import styles from './index.module.css';

export const PromotionsBonusItemWrapper = ({
  promo,
  promoItemActiveId,
  togglePromoItem,
  activeTag
}: PromoItemWrapperProps) => (
  <Box
    className={styles.bonusItemWrapper}
    data-role="bonus-item-wrapper"
    direction="column"
    align="center"
  >
    <BonusItem
      promo={promo}
      togglePromoItem={togglePromoItem}
      promoItemActiveId={promoItemActiveId}
      activeTag={activeTag}
    />
  </Box>
);
