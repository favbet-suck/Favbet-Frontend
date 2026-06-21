import { ReactElement } from 'react';
import { get } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms';
import { useThemeComponents } from '@namespace/themes';
import { useIsLoggedIn } from '@namespace/user/src/store';
import NotificationBanner from '../../common/NotificationBanner';

import styles from './index.module.css';
import newStyles from './indexNew.module.css';

const MaintenanceNotification = (): ReactElement | null => {
  const otherSettings = useOtherSettings();
  const maintenanceConfig = get(otherSettings, 'maintenanceNotification', {});

  const isLoggedIn = useIsLoggedIn();

  const { MaintenancePopup: PartnerMaintenancePopup } = useThemeComponents();

  const {
    snippetId = '',
    expires,
    startDate,
    endDate,
    isNewPopup = false,
    loginRequired = false
  } = maintenanceConfig;

  const configNewPopup = {
    closeIconClass: newStyles.closeIcon,
    iconPositionClass: newStyles.iconPosition,
    overlayClass: newStyles.wrapper,
    colorCloseBtn: 'txt_color_1',
    iconName: 'icons/general/close',
    customStyle: newStyles.overlay
  };

  if (
    (!snippetId && !PartnerMaintenancePopup) ||
    (startDate && startDate > Date.now()) ||
    (endDate && endDate < Date.now()) ||
    (loginRequired && !isLoggedIn)
  ) {
    return null;
  }

  if (PartnerMaintenancePopup) {
    return <PartnerMaintenancePopup {...maintenanceConfig} />;
  }

  return (
    <NotificationBanner
      snippetId={snippetId}
      expires={expires}
      customStyle={styles.overlay}
      {...(isNewPopup && configNewPopup)}
    />
  );
};

export default MaintenanceNotification;
