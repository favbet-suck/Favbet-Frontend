import { useCallback } from 'react';
import clsx from 'clsx';
import { useValidationSettings } from '@namespace/cms';
import { useStepperCtxStore } from '@namespace/common';
import { setNewPassword } from '@namespace/user';
import CancelButton from '../CancelButton';
import NewPassword from '../NewPassword';

import styles from './index.module.css';

const SetNewPasswordRecovery = ({
  onStepSuccess,
  onStepError,
  onGoFirst,
  classNames = {},
  stepWrapperClassName = '',
  isNeedCancelButton = true,
  submitButtonTitle = '',
  ...rest
}) => {
  const { formData, errorCode } = useStepperCtxStore(['formData', 'errorCode']);
  const { token = '', rulesList } = formData;
  const { isStandardRulesEnabled = false } = useValidationSettings();
  const { cancelButtonClassNames = '', submitButtonClassName = '' } =
    classNames;

  const handleSubmit = useCallback(
    async ({ newPassword }) => {
      await setNewPassword({
        token,
        password: newPassword
      })
        .then(() => onStepSuccess())
        .catch((error) => {
          const pds = 'pds_-';
          const responseErrorCode = error.errorCode?.startsWith(pds)
            ? error.errorCode.replace(pds, '')
            : error.errorCode;
          onStepError({
            errorCode: Math.abs(responseErrorCode)
          });
        });
    },
    [token, onStepSuccess]
  );

  return (
    <div className={clsx(styles.step, stepWrapperClassName)}>
      <NewPassword
        onSuccess={handleSubmit}
        errorCode={errorCode}
        rulesList={rulesList}
        submitButtonClassName={submitButtonClassName}
        isStandardRulesEnabled={isStandardRulesEnabled}
        isOnChangeValidation={true}
        submitButtonTitle={submitButtonTitle}
        {...rest}
      />
      {isNeedCancelButton && (
        <CancelButton
          className={clsx(styles.backButton, cancelButtonClassNames)}
          onCancel={onGoFirst}
          {...rest}
        />
      )}
    </div>
  );
};

export default SetNewPasswordRecovery;
