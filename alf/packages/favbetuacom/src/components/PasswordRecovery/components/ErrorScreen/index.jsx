import { useCallback, useEffect } from 'react';
import { isNumber } from 'lodash-es';
import { Button } from '@alf/uikit';
import { ErrorScreen as ErrorScreenOriginal } from '@namespace/auth';
import { useGeneralRoutes } from '@namespace/cms';
import { useStepperCtxStore } from '@namespace/common';
import { scrollTo } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { AttemptsExceeded } from './components/AttemptsExceeded';

import styles from './index.module.css';

export const ErrorScreen = () => {
  const { t } = useI18n();
  const rawErrorCode = useStepperCtxStore('errorCode');
  const { login } = useGeneralRoutes();
  const { push } = useHistory();

  const isEmailRecoveryError = isNumber(rawErrorCode);

  const [errorCode, errorSource] = isEmailRecoveryError
    ? ['', '']
    : String(rawErrorCode || '').split(':');

  useEffect(() => {
    scrollTo();
  }, []);

  const handleLogin = useCallback(() => {
    push(login);
  }, [login, push]);

  if (isEmailRecoveryError) {
    return (
      <ErrorScreenOriginal
        itemClassNames={{
          headerClassName: styles.errorScreenHeader,
          stepperWrapperClassName: styles.errorScreen,
          contentContainer: styles.contentContainer,
          title: styles.errorScreenTitle,
          errorMessage: styles.errorScreenErrorMessage
        }}
        header={t('passwordRecovery.header')}
      />
    );
  }

  if (errorCode === 'pds_1805') {
    return errorSource === 'password' ? (
      <ErrorScreenOriginal
        itemClassNames={{
          headerClassName: styles.errorScreenHeader,
          stepperWrapperClassName: styles.errorScreen,
          contentContainer: styles.contentContainer,
          title: styles.errorScreenTitle,
          errorMessage: styles.errorScreenErrorMessage
        }}
        header={t('passwordRecovery.header')}
        message={t('web.forgotpassword.phone.errorinternalpass')}
        submitBtn={
          <Button onClick={handleLogin} className={styles.errorScreenSubmit}>
            {t('web.forgotpassword.phone.buttonlogin')}
          </Button>
        }
      />
    ) : (
      <AttemptsExceeded />
    );
  }

  return null;
};
