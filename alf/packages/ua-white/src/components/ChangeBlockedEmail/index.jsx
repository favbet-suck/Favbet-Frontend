import { useCallback } from 'react';
import { GuestContent } from '@namespace/auth';
import { useConfig, useGeneralRoutes } from '@namespace/cms';
import { useHistory } from '@namespace/router';
import { ChangeBlockedEmailContent } from './components/ChangeBlockedEmailContent';

import styles from './index.module.css';

const componentsMap = {
  'change-blocked-email': ChangeBlockedEmailContent
};

export const ChangeBlockedEmail = ({ id }) => {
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
      type: 'change-blocked-email',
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
