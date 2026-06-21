import { useState } from 'react';
import {
  PASSWORD_RECOVERY_STEP_TYPES,
  PasswordRecovery as CorePasswordRecovery
} from '@namespace/auth';
import { useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { getPasswordRulesList } from '../../../../constants/forms';
import { ModalLayout } from '../../common/ModalLayout';
import { MobileTitle } from '../MobileTitle';
import { passwordRecoveryStepsMap } from './components/passwordRecoveryStepsMap';

import styles from './index.module.css';

export const PasswordRecoveryModal = () => {
  const { t } = useI18n();
  const { minMaxUserPasswordLength } = useOtherSettings();

  const {
    SEND_CHANGE_PASSWORD_LINK,
    CHECK_CHANGE_PASSWORD_LINK,
    SET_NEW_PASSWORD_RECOVERY,
    SUCCESS_SCREEN
  } = PASSWORD_RECOVERY_STEP_TYPES;

  const [activeStep, setActiveStep] = useState(SEND_CHANGE_PASSWORD_LINK);

  const headerMap: Record<string, string> = {
    [SEND_CHANGE_PASSWORD_LINK]: 'passwordrecovery.header',
    [CHECK_CHANGE_PASSWORD_LINK]: 'passwordrecovery.header',
    [SET_NEW_PASSWORD_RECOVERY]: 'passwordrecovery.createnewpassword',
    [SUCCESS_SCREEN]: 'passwordrecovery.newpasswordcreated'
  };

  return (
    <ModalLayout
      header={t(headerMap[activeStep] || 'passwordrecovery.header')}
      modalType="password-recovery"
    >
      <MobileTitle
        title={t(headerMap[activeStep] || 'passwordrecovery.header')}
        className={
          activeStep === 'success'
            ? styles.successMobileTitle
            : styles.mobileTitle
        }
      />
      <CorePasswordRecovery
        customConfig={{
          hideNeedHelpLabel: false,
          isNewFinalTitle: true,
          isShowStepLine: false,
          isShowStepLineOnSuccess: false,
          hideGuestContentHeader: true,
          steps: [
            {
              type: SEND_CHANGE_PASSWORD_LINK,
              config: {
                variant: 'compact',
                iconEmail: <Icon name="icons/general/item/email" />,
                iconCaptcha: <Icon name="icons/general/item/captcha" />
              }
            },
            { type: CHECK_CHANGE_PASSWORD_LINK },
            {
              type: SET_NEW_PASSWORD_RECOVERY,
              config: {
                variant: 'compact',
                iconPassword: <Icon name="icons/general/item/lock" />,
                iconRepeatPassword: <Icon name="icons/general/item/lock" />
              }
            }
          ]
        }}
        isHeader={false}
        className={styles.wrapper}
        customWrapperClassName={styles.wrapperClassName}
        classNames={{
          container: styles.container,
          stepperWrapperClassName: styles.stepperWrapper,
          headerClassName: styles.header,
          formClassName: styles.form,
          wrapperClassName: styles.wrapper,
          registerClassName: styles.register,
          submitButtonClassName: styles.submitButtonClassName,
          cancelButtonClassNames: styles.cancelButtonClassNames,
          stepWrapper: styles.stepWrapper
        }}
        showCloseSection={true}
        showSupportSection={true}
        componentsMap={passwordRecoveryStepsMap}
        isPageInPopup={true}
        rulesList={getPasswordRulesList(minMaxUserPasswordLength)}
        setActiveStep={setActiveStep}
      />
    </ModalLayout>
  );
};
