import { AText, Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { PROMOTION_ITEM_TYPES } from '../../../../constants';
import { PromoTags, PromotionType } from '../../../../store/types';
import DateTime from '../../../DateTime';
import Tags from '../../../Tags';

import styles from './index.module.css';

const isUsePlex = import.meta.env.IS_USE_PLEX_API_GENERAL?.split(',').includes(
  'promotions'
);

type PromoItemProps = {
  promo: PromotionType;
  isSimilarPromo: boolean;
  promoTags: PromoTags;
};

export const PromoItem = ({
  promo,
  isSimilarPromo,
  promoTags
}: PromoItemProps) => {
  const { isMobile } = useDeviceStore();
  const { t } = useI18n();

  const {
    promoId,
    titleTranslationKey,
    tags,
    showTimerInsteadPeriod,
    showFrom,
    type,
    title
  } = promo;

  return (
    <Box
      gap="s"
      direction="column"
      align="center"
      className={styles.container}
      data-role="promo-item-container"
    >
      <Tags tags={tags} promoTagsConfig={promoTags} showFrom={showFrom} />
      <Box
        padding="0 s"
        justify="center"
        className={styles.promoTitle}
        data-role="promo-item-title-wrapper"
      >
        <AText
          breed="BU"
          size="l"
          color="txt_color_3"
          data-role="promotions-item-title"
          align="center"
          overflow={isMobile && !isSimilarPromo ? 'hidden' : 'ellipsis'}
        >
          {isUsePlex ? title || promoId : t(`${titleTranslationKey}`, promoId)}
        </AText>
      </Box>
      <DateTime
        showTimerInsteadPeriod={showTimerInsteadPeriod}
        promoData={promo}
        dateTextColor="po_txt_color_1"
        dateTextSize="xl"
        activePromoType={
          PROMOTION_ITEM_TYPES[type as keyof typeof PROMOTION_ITEM_TYPES]
        }
        isRecentlyPromo={false}
        isPromoDetailsPage={false}
      />
    </Box>
  );
};
