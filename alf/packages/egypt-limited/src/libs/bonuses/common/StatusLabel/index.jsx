import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import {
  bonusSystemStates,
  bsBonusesAggregatedStatusesMap
} from '@namespace/bonuses';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

const StatusLabel = ({
  type = [],
  status,
  className = '',
  classNames = {},
  textSize,
  allRounded = false
}) => {
  const { t } = useI18n();
  const { labelContainer, labelText } = classNames;
  const statuses = [status, ...type];

  return (
    <Box className={className} gap="xs">
      {statuses.map((bonusStatus, index) => {
        return (
          <Box
            key={bonusStatus}
            align="center"
            className={clsx(
              styles[bonusStatus],
              (index !== 0 || allRounded) && styles.roundedContainer,
              index === 0 && !allRounded && styles.container,
              labelContainer
            )}
          >
            <AText breed="BU" size={textSize || 'xs'} className={labelText}>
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

export default StatusLabel;
