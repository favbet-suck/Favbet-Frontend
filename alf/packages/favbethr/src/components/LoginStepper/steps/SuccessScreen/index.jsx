import { useCallback } from 'react';
import { Button } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useStepperCtxStore } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';
import { useLogin } from '@namespace/user';

import baseStyles from '../index.module.css';
import styles from './index.module.css';

const SuccessScreen = () => {
  const { t } = useI18n();
  const formData = useStepperCtxStore('formData');
  const { username, password, nextPage } = formData;
  const { home } = useGeneralRoutes();
  const { login } = useLogin();
  const onLogin = useCallback(() => {
    if (username && password) {
      login({
        username,
        password,
        nextPage: nextPage || home
      });
    }
  }, [username, password, nextPage, home, login]);

  return (
    <div className={baseStyles.container}>
      <h1 className={baseStyles.title}>{t('login.userName.title')}</h1>
      <Image name="general/success" className={styles.icon} alt="" />
      <p className={`${baseStyles.subtitle} ${styles.subtitle}`}>
        {t('login.userName.userNameChanged')}
      </p>
      <Button onClick={onLogin} actionType="color1" intent="primary" size="m">
        {t('register.successScreen.playNow')}
      </Button>
    </div>
  );
};

export default SuccessScreen;
