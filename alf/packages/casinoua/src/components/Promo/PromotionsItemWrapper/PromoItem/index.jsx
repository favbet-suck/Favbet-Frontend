import { AText, Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { PROMOTION_ITEM_TYPES } from '@namespace/promotions';
import DateTime from '../../../../common/DateTime';
import Tags from '../../components/Tags';

import styles from './index.module.css';

export const PromoItem = ({ promo, promoTags }) => {
  const { isMobile, isDesktop } = useDeviceStore();
  const { t } = useI18n();

  const {
    promoId,
    titleTranslationKey,
    tags,
    showTimerInsteadPeriod,
    periodStart,
    periodEnd,
    showFrom,
    type
  } = promo;

  return (
    <>
      <Tags tags={tags} promoTagsConfig={promoTags} showFrom={showFrom} />
      <DateTime
        showTimerInsteadPeriod={showTimerInsteadPeriod}
        periodStart={periodStart}
        periodEnd={periodEnd}
        isPromoItem={true}
        dateTextColor="po_txt_color_2"
        dateLabelTextColor="po_txt_color_1"
        titleTextColor="txt_color_2"
        dateTextSize={isDesktop ? '2xl' : 'xl'}
        activePromoType={PROMOTION_ITEM_TYPES[type]}
        isMobile={isMobile}
      />
      <Box
        padding="s"
        align="end"
        justify="center"
        className={styles.promoTitle}
      >
        <Box
          direction="column"
          justify="between"
          className={styles.titleWrapper}
          gap="xs"
        >
          <AText
            breed="BU"
            size="s"
            color="txt_link"
            data-role="promotions-item-title"
            overflow="ellipsis"
          >
            {t(`${titleTranslationKey}`, promoId)}
          </AText>
          <AText
            size="xs"
            color="txt_color_1"
            data-role="promotions-item-title"
            overflow="ellipsis"
            className={styles.subTitle}
          >
            {t(`${titleTranslationKey}`, promoId)}
          </AText>
        </Box>
        <Icon size="m" name="icons/general/right_s" color="txt_link" />
      </Box>
    </>
  );
};
