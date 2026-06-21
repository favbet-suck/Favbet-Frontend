import { useCallback } from 'react';
import { GuestContent } from '@namespace/auth';
import { useConfig, useGeneralRoutes } from '@namespace/cms';
import { useHistory } from '@namespace/router';
import { EmailChangeConfirmation } from './component/EmailChangeConfirmation';

import styles from './index.module.css';

const componentsMap = {
  'email-change-confirmation': EmailChangeConfirmation
};

export const ChangeBlockedEmailPending = ({ id }) => {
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
      type: 'email-change-confirmation',
      config
    }
  ];

  const onClose = useCallback(() => {
    push(home);
  }, [home, push]);

  return (
    <GuestContent
      classNames={{
        container: styles.container
      }}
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
      componentsMap={componentsMap}
      onClose={onClose}
    />
  );
};
