import { AText, Box, StatusIconWithText } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { STATUS_TYPES } from '../../../constants';

import styles from '../index.module.css';

const STATUS_LABELS = {
  [STATUS_TYPES.PENDING]: 'web.transaction_history.status.pending',
  [STATUS_TYPES.COMPLETED]: 'web.transaction_history.status.completed',
  [STATUS_TYPES.CANCELED]: 'web.transaction_history.status.canceled'
};

export const StatusColumn = ({ status, type }) => {
  const { t } = useI18n();
  const { isDesktop } = useDeviceStore();
  return (
    <Box align="center" className={styles.statusColumn}>
      <StatusIconWithText
        fontStatusConfig={{
          fontStatusSize: isDesktop ? 'm' : 's',
          fontStatusWeight: isDesktop ? 'R' : 'B'
        }}
        label={t(STATUS_LABELS[status])}
        status={status}
      />
      &nbsp;
      {!!type && <AText size={isDesktop ? 'm' : 's'}>{`| ${type}`}</AText>}
    </Box>
  );
};
