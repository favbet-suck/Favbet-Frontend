import { FC } from 'react';
import clsx from 'clsx';
import { AText, ATextSizeProps, Box } from '@alf/uikit';
import {
  bonusSystemStates,
  bsBonusesAggregatedStatusesMap
} from '@namespace/bonuses';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

type StatusLabelType = {
  status: string;
  className?: string;
  allRounded?: boolean;
  textSize?: ATextSizeProps;
};

const StatusLabel: FC<StatusLabelType> = ({
  status,
  className,
  allRounded,
  textSize
}) => {
  const { t } = useI18n();

  return (
    <Box
      align="center"
      className={clsx(
        styles[status],
        styles.container,
        className,
        allRounded && styles.allRounded
      )}
    >
      <AText breed="BU" size={textSize || 'xs'} className={styles.text}>
        {t(
          `web.personaloffice.bonuses.status.${
            status ===
            bsBonusesAggregatedStatusesMap[bonusSystemStates.COMPLETED]
              ? 'completed'
              : status
          }`
        )}
      </AText>
    </Box>
  );
};

export default StatusLabel;
