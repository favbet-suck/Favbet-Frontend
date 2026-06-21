import { Box } from '@alf/uikit';
import { GuestContent } from '@namespace/auth';
import { useConfig } from '@namespace/cms';
import { Loader } from '@namespace/common';
import { ConfirmEmailContent } from './components/ConfirmEmailContent';
import { useConfirmEmail } from './hooks/useConfirmEmail';

import styles from './index.module.css';

const componentsMap = {
  'confirm-email-change': ConfirmEmailContent
};

export const ConfirmEmailChange = ({ id }) => {
  const { config } = useConfig(id);
  const {
    isShowSupport,
    isWithCloseButton = true,
    hideNeedHelpLabel,
    isShowNeedHelp,
    needHelpText
  } = config;

  const { isConfirmed, onClose } = useConfirmEmail();

  const defaultSteps = [
    {
      type: 'confirm-email-change',
      config
    }
  ];

  if (!isConfirmed) {
    return (
      <Box align="center" justify="center" className={styles.wrapper}>
        <Loader />
      </Box>
    );
  }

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
