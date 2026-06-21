import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import {
  BONUS_STATUSES,
  bonusSystemStates,
  bsBonusesAggregatedStatusesMap
} from '@namespace/bonuses';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

const STATUSES_WITH_EXPIRED_COLOR = [
  BONUS_STATUSES.EXPIRED,
  BONUS_STATUSES.COMPLETED,
  BONUS_STATUSES.COMPLETED_BS,
  BONUS_STATUSES.CANCELED
];

export const StatusLabel = ({
  type = [],
  status,
  className = '',
  classNames = {},
  textSize,
  alternativeColorsSetEnabled = false
}) => {
  const { t } = useI18n();
  const { labelContainer, labelText } = classNames;
  const statuses = [status, ...type];

  const shouldApplyExpiredColorToOtherLabels =
    alternativeColorsSetEnabled && STATUSES_WITH_EXPIRED_COLOR.includes(status);

  return (
    <Box className={className} gap="xs">
      {statuses.map((bonusStatus) => {
        const shouldApplyExpiredColor =
          shouldApplyExpiredColorToOtherLabels &&
          bonusStatus !== BONUS_STATUSES.CANCELED;

        return (
          <Box
            key={bonusStatus}
            align="center"
            className={clsx(
              styles.container,
              styles[bonusStatus],
              alternativeColorsSetEnabled && styles.alternativeColors,
              shouldApplyExpiredColor && styles.expiredOrCompleted,
              labelContainer
            )}
          >
            <AText
              breed="BU"
              size={textSize || 'xs'}
              className={`${styles.status} ${labelText}`}
            >
              {t(
                `web.personaloffice.bonuses.status.${
                  bonusStatus ===
                  bsBonusesAggregatedStatusesMap[bonusSystemStates.COMPLETED]
                    ? 'completed'
                    : bonusStatus
                }`
              )}
            </AText>
          </Box>
        );
      })}
    </Box>
  );
};
