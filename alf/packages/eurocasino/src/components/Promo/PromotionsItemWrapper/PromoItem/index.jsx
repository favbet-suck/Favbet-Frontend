import { useState } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import DateTime from '../../../../common/DateTime';
import Tags from '../../components/Tags';

import styles from './index.module.css';

export const PromoItem = ({ promo, promoTags }) => {
  const { isMobile } = useDeviceStore();
  const { t } = useI18n();
  const [timerType, setTimerType] = useState(null);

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
        dateTextSize="l"
        activePromoType={type}
        isMobile={isMobile}
        onTimerTypeChange={setTimerType}
      />
      <Box
        direction="column"
        justify="between"
        className={clsx(styles.titleWrapper, {
          [styles.titleTimerWrapper]: showTimerInsteadPeriod
        })}
        gap="xs"
      >
        {showTimerInsteadPeriod && timerType && (
          <AText
            breed="R"
            size="xs"
            color="po_txt_color_1"
            data-role="promotions-timer-text"
            className={styles.timerText}
          >
            {t(`web.promo.timer.${timerType}`)}
          </AText>
        )}
        <Box align="center" gap="m" className={styles.promoTitle}>
          <AText
            breed="BU"
            size="m"
            color="po_txt_color_1"
            data-role="promotions-item-title"
            overflow="ellipsis"
          >
            {t(`${titleTranslationKey}`, promoId)}
          </AText>
          <Icon
            size="s"
            name="icons/general/nav/right"
            color="po_txt_color_1"
            className={styles.titleIcon}
          />
        </Box>
      </Box>
    </>
  );
};
