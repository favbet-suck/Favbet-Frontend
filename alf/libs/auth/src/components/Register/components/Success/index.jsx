import { useCallback } from 'react';
import { Button } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';
import { useHistory } from '@namespace/router';
import { SUCCESS_REGISTER_ACTIONS } from '../../../../constants';

import styles from './index.module.css';

const SuccessRegister = ({ email, afterSuccessAction }) => {
  const { t } = useI18n();
  const { home, login } = useGeneralRoutes();
  const { push } = useHistory();
  const isRedirectToLogin =
    afterSuccessAction === SUCCESS_REGISTER_ACTIONS.REDIRECT_TO_LOGIN;
  const redirect = useCallback(
    () => push(isRedirectToLogin ? login : home),
    [isRedirectToLogin]
  );

  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        <div className={styles.body}>
          <Image name="general/success" className={styles.icon} alt="" />
          <p className={styles.congrats}>
            {t('register.successScreen.congrats')}
          </p>
          <p className={styles.createdMessage}>
            {`${email} `}
            {t('register.successScreen.accountCreated')}
          </p>
          <Button
            actionType="color1"
            intent="primary"
            size="m"
            onClick={redirect}
          >
            {t('register.successScreen.playNow')}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SuccessRegister;
