import { useCallback, useEffect } from 'react';
import { Button } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useGeneralRoutes } from '@namespace/cms';
import { scrollTo } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useHistory } from '@namespace/router';
import { useLogin } from '@namespace/user';
import { SUCCESS_REGISTER_ACTIONS } from '../../../../constants';

import styles from './index.module.css';

const SuccessScreen = ({ afterSuccessAction }) => {
  const { t } = useI18n();
  const { push } = useHistory();
  const { password = '', email = '' } = {};
  const { home, login: loginPage } = useGeneralRoutes();
  const { login } = useLogin();
  const playNow = useCallback(() => {
    const isRedirectToLogin =
      afterSuccessAction === SUCCESS_REGISTER_ACTIONS.REDIRECT_TO_LOGIN;

    if (isRedirectToLogin) {
      return push(loginPage);
    }

    login({
      username: email,
      password,
      nextPage: home
    });

    return null;
  }, [afterSuccessAction, loginPage, login, home]);

  useEffect(() => scrollTo(), []);

  useEffect(() => logAction(LOG_ACTIONS.REGISTRATION_SUCCESS_SCREEN), []);

  return (
    <div className={styles.container}>
      <Icon
        name="icons/general/state/success"
        size="xl"
        className={styles.icon}
        color="accent_color_5"
      />
      <p className={styles.congrats}>{t('register.successScreen.congrats')}</p>
      <p className={styles.createdMessage}>
        {`${email} `}
        {t('register.successScreen.accountCreated')}
      </p>
      <Button
        onClick={playNow}
        intent="primary"
        actionType="color1"
        size="s"
        className={styles.playButton}
      >
        {t('register.successScreen.playNow')}
      </Button>
    </div>
  );
};

export default SuccessScreen;
