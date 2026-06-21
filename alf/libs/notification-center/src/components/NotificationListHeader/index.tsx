import clsx from 'clsx';
import { not } from 'ramda';
import { AText, ATextBreedProps, Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { notificationCenterActions } from '../../store';

import styles from './index.module.css';

const { SET_IS_NOTIFICATIONS_LIST_OPENED } = notificationCenterActions;

export const NotificationListHeader = ({
  classNames,
  isNeedNotificationCounter = false,
  count,
  headerBreed
}: {
  classNames?: { headerClass: string; counterClass?: string };
  isNeedNotificationCounter?: boolean;
  count: number;
  headerBreed?: ATextBreedProps;
}) => {
  const { t } = useI18n();
  const { isMobile } = useDeviceStore();

  const { headerClass, counterClass = '' } = classNames || {};

  return (
    <Box
      data-role="notifications-list-header"
      className={clsx(styles.root, headerClass)}
      align="center"
      gap="s"
    >
      {isMobile && (
        <Box onClick={() => SET_IS_NOTIFICATIONS_LIST_OPENED(not)}>
          <Icon
            data-role="notifications-list-header"
            name="icons/general/nav/back"
            size="s"
            color="txt_color_1"
            className={styles.backIcon}
          />
        </Box>
      )}
      <AText
        data-role="notifications-list-header-title"
        breed={headerBreed || 'BU'}
        size={isMobile ? 'xl' : 'm'}
        color={isMobile ? 'txt_color_1' : 'txt_color_4'}
      >
        {t('web.notifications.header')}
      </AText>
      {isNeedNotificationCounter && count > 0 && (
        <Box className={styles.notificationCounter} padding="xxs xs">
          <AText
            data-role="notifications-list-header-title"
            size="s"
            color="po_txt_color_2"
            className={counterClass}
          >
            {count}
          </AText>
        </Box>
      )}
    </Box>
  );
};
