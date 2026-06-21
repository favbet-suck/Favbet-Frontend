import { useConfig, useOtherSettings } from '@namespace/cms';
import { useReferenceState } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import GuestContent from '../../../../common/GuestContent';
import { loginStepsMap } from './constants';

import styles from './index.module.css';

const Login = ({
  id,
  componentsMap = {},
  classNames = {},
  onClose,
  overStepperComponent = null,
  isPageInPopup = false
}) => {
  const { t } = useI18n();
  const { config = {} } = useConfig(id);

  const { loginWithPhoneNumber } = useOtherSettings();
  const headerClassNameDefault = loginWithPhoneNumber?.isEnabled
    ? styles.headerWithTabs
    : styles.header;

  useReferenceState();

  return (
    <GuestContent
      header={t('login.title')}
      data-role="login-page"
      config={config}
      overStepperComponent={overStepperComponent}
      classNames={{
        ...classNames,
        headerClassNameDefault
      }}
      componentsMap={{
        ...loginStepsMap,
        ...componentsMap
      }}
      onClose={onClose}
      isPageInPopup={isPageInPopup}
    />
  );
};

export default Login;
