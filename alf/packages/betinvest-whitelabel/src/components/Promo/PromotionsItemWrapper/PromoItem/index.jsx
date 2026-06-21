import { AText, Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { PROMOTION_ITEM_TYPE_TO_PROMO_TYPE } from '@namespace/promotions';
import DateTime from '../../components/DateTime';
import Tags from '../../components/Tags';

import styles from './index.module.css';

export const PromoItem = ({ promo, promoTags }) => {
  const { isMobile } = useDeviceStore();
  const { t } = useI18n();
  const { splitCategories = [] } = useOtherSettings();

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

  const currentDate = new Date();
  const periodEndDate = new Date(periodEnd);
  const isPromotionFinished = periodEndDate <= currentDate;

  const filteredTags = tags.filter((tag) => !splitCategories.includes(tag));

  return (
    <>
      <Tags
        className={styles.tags}
        tags={filteredTags}
        promoTagsConfig={promoTags}
        showFrom={showFrom}
      />
      <Box
        justify="end"
        align="center"
        direction="column"
        className={styles.wrapper}
      >
        <Box className={styles.cardBg} />
        <DateTime
          showTimerInsteadPeriod={
            showTimerInsteadPeriod && !isPromotionFinished
          }
          periodStart={periodStart}
          periodEnd={periodEnd}
          isPromoItem={true}
          dateTextColor="po_txt_color_1"
          dateLabelTextColor="po_txt_color_1"
          titleTextColor="txt_color_1"
          dateTextSize="m"
          activePromoType={PROMOTION_ITEM_TYPE_TO_PROMO_TYPE[type]}
          isMobile={isMobile}
          isTimerLabelVisible={true}
          isPeriodLabelVisible={false}
          classNames={{
            wrapperRow: styles.dateTimeWrapperRow
          }}
          classNamesTimer={{
            wrapperColumn: styles.dateTimeWrapperColumn,
            timerWrapper: styles.dateTimeTimerWrapper,
            timerText: styles.dateTimeTimerText
          }}
        />
        <Box justify="between" className={styles.titleWrapper} gap="xs">
          <AText
            breed="BU"
            size="m"
            color="po_txt_color_1"
            data-role="promotions-item-title"
            overflow="ellipsis"
          >
            {t(`${titleTranslationKey}`, promoId)}
          </AText>
          <Box>
            <Icon
              size="s"
              name="icons/general/nav/right_bonus"
              color="po_txt_color_1"
              className={styles.icon}
            />
          </Box>
        </Box>
      </Box>
    </>
  );
};
