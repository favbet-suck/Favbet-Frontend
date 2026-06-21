import { FC } from 'react';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { periodsByType } from '../../../../constants';
import { ICurrentLimit, IFutureLimit } from '../../types';

import styles from './index.module.css';

type ActiveLimitsProps = {
  type: string;
  currentLimit: ICurrentLimit;
  futureLimit: IFutureLimit | null;
  currency: string;
  startDate: string;
};

export const ActiveLimits: FC<ActiveLimitsProps> = ({
  type = '',
  currentLimit,
  futureLimit,
  startDate,
  currency
}) => {
  const { t } = useI18n();

  return (
    <Box direction="column" gap="s">
      <Box className={styles.grid}>
        <AText color="txt_color_2" size="l" breed="R">
          {t('responsibleGambling.limits.form.period')}
        </AText>
        <AText color="txt_color_2" size="l" breed="R">
          {t(`responsibleGambling.limits.form.${type}`)}
        </AText>
      </Box>
      {currentLimit && currentLimit?.period && (
        <Box direction="column" className={styles.cardWrapper}>
          <Box
            className={`${styles.activeLimitsItem} ${styles.grid}`}
            padding="s"
          >
            <AText color="txt_color_1" size="m" breed="R">
              {t(
                `responsibleGambling.limits.form.${
                  periodsByType[
                    currentLimit.period as keyof typeof periodsByType
                  ]
                }`
              )}
            </AText>
            <AText color="txt_color_1" size="m" breed="B">
              {`${currentLimit.amount} ${currency}`}
            </AText>
          </Box>
          {startDate && !futureLimit?.period && (
            <Box
              direction="column"
              className={styles.futureLimitInfo}
              padding="xs s"
            >
              <AText color="po_txt_color_1" size="s" breed="R">
                {t('responsibleGambling.limits.popup.confirmation.off.title')}
              </AText>
              <AText color="po_txt_color_1" size="s" breed="R">
                {t('responsibleGambling.limits.popup.confirmation.off', [
                  startDate
                ])}
              </AText>
            </Box>
          )}
        </Box>
      )}
      {futureLimit && futureLimit.period && (
        <Box direction="column" className={styles.cardWrapper} gap="xs">
          <Box
            className={`${styles.activeLimitsItem} ${styles.grid}`}
            padding="s"
          >
            <AText color="txt_color_1" size="m" breed="R">
              {t(
                `responsibleGambling.limits.form.${
                  periodsByType[
                    futureLimit.period as keyof typeof periodsByType
                  ]
                }`
              )}
            </AText>
            <AText color="txt_color_1" size="m" breed="B">
              {`${futureLimit.amount} ${currency}`}
            </AText>
          </Box>
          <Box className={styles.futureLimitInfo} padding="xs s" gap="s">
            <AText color="po_txt_color_1" size="s" breed="R">
              {t('responsibleGambling.limits.form.takeEffectFrom')}
            </AText>
            <AText color="po_txt_color_1" size="s" breed="R">
              {futureLimit.activeSince}
            </AText>
          </Box>
        </Box>
      )}
    </Box>
  );
};
