import { useCallback, useEffect } from 'react';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { GuestContent } from '@namespace/auth';
import { useConfig, useGeneralRoutes } from '@namespace/cms';
import { useHistory } from '@namespace/router';
import { MANDATORY_LIMIT_TYPES } from './constants';
import MandatoryLimitStep from './MandatoryLimitStep';

import styles from './index.module.css';

type MandatoryLimitProps = {
  id: string;
};

const MandatoryLimit = ({ id }: MandatoryLimitProps) => {
  const { push } = useHistory();
  const { config } = useConfig(id);
  const { home } = useGeneralRoutes();
  const {
    isShowSupport = true,
    isWithCloseButton = true,
    hideNeedHelpLabel,
    isShowNeedHelp,
    needHelpText
  } = config;

  const defaultSteps = [
    {
      type: MANDATORY_LIMIT_TYPES.MANDATORY_LIMIT,
      config
    }
  ];

  const onClose = useCallback(() => {
    push(home);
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
        [MANDATORY_LIMIT_TYPES.MANDATORY_LIMIT]: MandatoryLimitStep
      }}
      onClose={onClose}
      data-role="mandatory-limits-page"
    />
  );
};

export default MandatoryLimit;
