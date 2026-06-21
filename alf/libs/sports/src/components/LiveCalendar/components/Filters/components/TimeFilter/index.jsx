import { Select } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { COLOR_SCHEME } from '@namespace/themes';
import { TIME_FILTER_DATA } from '../../../../constants';

import styles from '../../index.module.css';

export const TimeFilter = ({
  selectHours,
  selectedHours,
  'data-role': dataRole,
  intentType = COLOR_SCHEME.SECONDARY
}) => {
  const { isDesktopDevice, isDesktop } = useDeviceStore();

  return (
    <Select
      value={selectedHours.value}
      options={TIME_FILTER_DATA}
      onChange={selectHours}
      isDesktop={isDesktop}
      isDesktopDevice={isDesktopDevice}
      className={styles.timeFilter}
      intentType={intentType}
      data-role={dataRole}
    />
  );
};
