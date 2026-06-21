import { useCallback, useEffect, useState } from 'react';
import { xor } from 'lodash-es';
import { AText, Box, Checkbox, InfoMessage } from '@alf/uikit';
import { useComponentConfig } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { userActions, useUserOptions } from '@namespace/user/src/store';
import { PersonalOfficeWrapper } from '../../common';

import styles from './index.module.css';

const { UPDATE_NOTIFICATIONS } = userActions;

const UserNotifications = () => {
  const { notificationsList } = useComponentConfig();
  const { t } = useI18n();
  const { errorNotification, successNotification } = useNotifications();
  const { sourceOfNotifications } = useUserOptions(['sourceOfNotifications']);
  const [selectedNotifications, setSelectedNotifications] = useState(
    sourceOfNotifications
  );

  const saveButtonHandler = useCallback(
    async (newSelectedNotifications) => {
      try {
        await UPDATE_NOTIFICATIONS(newSelectedNotifications);
        successNotification(
          t('personalOffice.profile.userNotifications.successMessage')
        );
      } catch ({ errorCode }) {
        errorNotification(t(`accountingMessages.${errorCode}`));
      }
    },
    [successNotification, t, errorNotification]
  );

  useEffect(() => {
    setSelectedNotifications(sourceOfNotifications);
  }, [sourceOfNotifications]);

  const selectNotification = (value) => {
    const newSelectedNotifications = xor(selectedNotifications, [value]);
    setSelectedNotifications(newSelectedNotifications);
    saveButtonHandler(newSelectedNotifications);
  };

  const notifications = notificationsList || [
    {
      value: 'email',
      label: t('personalOffice.profile.userNotifications.email')
    },
    {
      value: 'text_message',
      label: t('personalOffice.profile.userNotifications.textMessages')
    },
    {
      value: 'voice_call',
      label: t('personalOffice.profile.userNotifications.voiceCalls')
    }
  ];

  return (
    <Box align="start">
      <Box
        component={PersonalOfficeWrapper}
        className={styles.notificationsContainer}
        direction="column"
      >
        <InfoMessage>
          <Box className={styles.notificationsText}>
            <AText color="po_txt_color_1" size="m">
              {t(
                'personalOffice.profile.userNotifications.notificationsText_1'
              )}
            </AText>
          </Box>
          <Box className={styles.notificationsText}>
            <AText color="po_txt_color_1" size="m">
              {t(
                'personalOffice.profile.userNotifications.notificationsText_2'
              )}
            </AText>
          </Box>
        </InfoMessage>
        <Box
          component="ul"
          className={styles.notificationsList}
          top="ms"
          direction="column"
        >
          {notifications.map((notification) => (
            <Box
              component="li"
              key={notification.value}
              className={styles.notificationItem}
            >
              <Checkbox
                label={notification.label}
                onChange={() => {
                  selectNotification(notification.value);
                }}
                checked={selectedNotifications?.includes(notification.value)}
              />
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default UserNotifications;
