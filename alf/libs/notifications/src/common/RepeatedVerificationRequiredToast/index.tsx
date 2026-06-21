import clsx from 'clsx';
import { AText, Box, Button } from '@alf/uikit';
import { useGeneralRoutes, useNotificationsSettings } from '@namespace/cms';
import { useIsNavMenuVisible } from '@namespace/common';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { useUserOptions } from '@namespace/user/src/store';
import VerificationStatusNotification from '../VerificationStatusNotification';

import styles from './index.module.css';

type RepeatedVerificationRequiredToastProps = {
  onClose: () => void;
};

const RepeatedVerificationRequiredToast = ({
  onClose
}: RepeatedVerificationRequiredToastProps) => {
  const { reverificationDueDate } = useUserOptions(['reverificationDueDate']);
  const navMenuVisible = useIsNavMenuVisible();
  const { repeatedVerificationRequired = {} } = useNotificationsSettings();
  const { t, f } = useI18n();

  const DATE_FORMATS_TYPES = f.getFormats();

  const endDate = f
    .getDateTime({ date: reverificationDueDate })
    .toFormat(DATE_FORMATS_TYPES.dd_MM_yyyy);

  const redirectRoute =
    repeatedVerificationRequired.redirectRoute ?? 'profilePage';
  const generalRoutes = useGeneralRoutes();
  const redirectTo = generalRoutes[redirectRoute];

  const message = (
    <Box align="center" justify="center" className={styles.wrapper}>
      <AText size="l" align="center">
        {t('web.notification.verification.repeated.message', [endDate])}
      </AText>
      <Button
        onClick={onClose}
        component={LocalizedLink}
        to={redirectTo}
        size="s"
        intent="secondary"
        actionType="color4"
        className={styles.button}
      >
        {t('web.notification.verification.repeated.button')}
      </Button>
    </Box>
  );

  return (
    <VerificationStatusNotification
      onClose={onClose}
      message={message}
      customClassName={clsx([
        styles.verificationStatusNotification,
        navMenuVisible && styles.navMenuEnabled
      ])}
    />
  );
};

export default RepeatedVerificationRequiredToast;
