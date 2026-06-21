import clsx from 'clsx';
import { AText, ATextSizeProps, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import {
  bonusSystemStates,
  bsBonusesAggregatedStatusesMap
} from '../../constants';

import styles from './index.module.css';

const StatusLabel = ({
  status,
  className = '',
  classNames = {},
  textSize
}: {
  status: string;
  className: string;
  classNames?: Record<string, string>;
  textSize?: ATextSizeProps;
}) => {
  const { t } = useI18n();
  const { labelContainer, labelText } = classNames;

  return (
    <Box
      align="center"
      className={clsx(
        styles[status as keyof typeof styles],
        styles.container,
        className,
        labelContainer
      )}
      data-role="status-block"
    >
      <AText
        breed="BU"
        size={textSize || 'xs'}
        className={clsx(styles.text, labelText)}
        data-testid="status-label"
        data-role="status-label"
      >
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
