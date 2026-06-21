import { omit } from 'lodash-es';
import { AText, Box, Button } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { formatAsUriParameters } from '@namespace/helpers';
import { useI18n, useLocation } from '@namespace/i18n';
import { useAuthorizationModal } from '@namespace/page-in-modal';
import { useHistory, useURLParams } from '@namespace/router';
import { useAccountStatuses, useUserStore } from '@namespace/user/src/store';

import styles from './index.module.css';

const getMessageKey = ({
  email,
  phoneNumber,
  isEmailVerified,
  isPhoneVerified
}) => {
  const hasEmail = Boolean(email);
  const hasPhone = Boolean(phoneNumber);
  const needsEmail = hasEmail && !isEmailVerified;
  const needsPhone = hasPhone && !isPhoneVerified;

  if (isEmailVerified || isPhoneVerified) {
    return null;
  }

  if (!needsEmail || !needsPhone) {
    if (needsEmail) {
      return 'web.withdrawal.verify.email';
    }

    if (needsPhone) {
      return 'web.withdrawal.verify.phone';
    }
  }

  return 'web.withdrawal.verify.emailorphone';
};

export const VerificationWrapper = ({
  setTitle,
  isDesktop,
  type,
  children
}) => {
  const { t } = useI18n();

  const { push } = useHistory();
  const { profilePage } = useGeneralRoutes();
  const { pathname } = useLocation();

  const { close } = useAuthorizationModal();
  const { isPhoneVerified, isEmailVerified } = useAccountStatuses();
  const { phoneNumber, email } = useUserStore(['phoneNumber', 'email']);
  const urlParams = useURLParams();

  const onButtonClick = () => {
    if (!pathname.includes(profilePage)) {
      push(profilePage);
      return;
    }

    if (isDesktop) {
      close();
      return;
    }

    const newParams = formatAsUriParameters(omit(['popup'], urlParams));
    const profileUrl = newParams ? `${pathname}?${newParams}` : pathname;

    push(profileUrl);
  };

  const messageKey = getMessageKey({
    email,
    phoneNumber,
    isEmailVerified,
    isPhoneVerified
  });

  if (messageKey && type === 'withdraw') {
    setTitle(t('web.withdrawal.verify.title'));

    return (
      <Box direction="column" gap="l" flexGrow={!isDesktop ? 1 : 0}>
        <AText color="po_txt_color_3" size="l" className={styles.text}>
          {t(messageKey)}
        </AText>
        <Button
          onClick={onButtonClick}
          intent="primary"
          actionType="color1"
          breed="BU"
          size={isDesktop ? 'l' : 'xl'}
        >
          {t('web.withdrawal.cta')}
        </Button>
      </Box>
    );
  }

  setTitle(null);

  return <>{children}</>;
};
