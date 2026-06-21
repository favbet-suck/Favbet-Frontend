import { useI18n } from '@namespace/i18n';
import { ModalLayout } from '../../common/ModalLayout';
import Welcome from './components/Welcome';

import styles from './index.module.css';

export const LoginModal = () => {
  const { t } = useI18n();

  return (
    <ModalLayout header={t('login.title')} modalType="sign-in">
      <Welcome
        showSections={{
          showForgotPasswordSection: true,
          showRegisterSection: true
        }}
        classNames={{
          formClassName: styles.form
        }}
        onStepSuccess={undefined}
        onExternalError={undefined}
      />
    </ModalLayout>
  );
};
