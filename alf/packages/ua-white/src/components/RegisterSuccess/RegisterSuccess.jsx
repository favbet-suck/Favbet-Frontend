import { useCallback, useEffect } from 'react';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { GuestContent } from '@namespace/auth';
import { useConfig, useGeneralRoutes } from '@namespace/cms';
import { clearRedirectAction } from '@namespace/common';
import { useHistory } from '@namespace/router';
import { REGISTER_STEP_TYPES } from './constants';
import SuccessStep from './SuccessStep';

import styles from './index.module.css';

const RegisterSuccess = ({ id }) => {
  const { push } = useHistory();
  const { config } = useConfig(id);
  const {
    isShowSupport = true,
    isWithCloseButton = true,
    hideNeedHelpLabel,
    isShowNeedHelp,
    needHelpText
  } = config;
  const { home } = useGeneralRoutes();
  const defaultSteps = [
    {
      type: REGISTER_STEP_TYPES.SUCCESS,
      config
    }
  ];

  const onClose = useCallback(() => {
    const redirectURL = clearRedirectAction();
    push(redirectURL || home);
  }, [home, push]);

  useEffect(() => logAction(LOG_ACTIONS.REGISTRATION_SUCCESS_SCREEN), []);

  return (
    <GuestContent
      classNames={{ stepperWrapperClassName: styles.stepperContainer }}
      config={{
        isShowSupport,
        isWithCloseButton,
        hideNeedHelpLabel,
        isShowNeedHelp,
        needHelpText,
        isShowStepLine: false,
        isShowStepLineOnSuccess: false,
        steps: defaultSteps
      }}
      componentsMap={{
        [REGISTER_STEP_TYPES.SUCCESS]: SuccessStep
      }}
      onClose={onClose}
      data-role="register-success-page"
    />
  );
};

export default RegisterSuccess;
