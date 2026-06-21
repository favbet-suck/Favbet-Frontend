import { useGeneralRoutes } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';

import styles from './index.module.css';

const FailRegister = ({ error }) => {
  const { t } = useI18n();
  const { home } = useGeneralRoutes();

  return (
    <div className={styles.wrapper}>
      <div className={styles.body}>
        <Image name="general/error" className={styles.icon} alt="" />
        <p className={styles.error}>{t('stepper.error')}</p>
        <p className={styles.createdMessage}>
          {t(`register.failScreen.${error}`)}
        </p>
        <p className={styles.home}>
          <LocalizedLink to={home}>{t('stepper.homeLink')}</LocalizedLink>
        </p>
      </div>
    </div>
  );
};

export default FailRegister;
