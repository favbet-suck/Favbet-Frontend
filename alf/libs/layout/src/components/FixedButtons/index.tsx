import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { FixedChatButton } from '@namespace/chats';
import { FixedWebInboxButton } from '@namespace/optimove/src';
import { useMatchPathsWithQuery } from '@namespace/router';
import { useSupportSettings } from '../../hooks/useSupportSettings';

import styles from './index.module.css';

export const FixedButtons = ({
  isFixedWebInboxButton
}: {
  isFixedWebInboxButton: boolean;
}) => {
  const { isFixedChatButton, mobileSupportPages = [] } = useSupportSettings();

  const isChatButtonSupported = useMatchPathsWithQuery(mobileSupportPages);

  return (
    <>
      {(isFixedChatButton || isFixedWebInboxButton) && (
        <Box className={clsx(styles.fixedButtonsContainer)}>
          {isFixedWebInboxButton && (
            <Box className={styles.buttonWrapper}>
              <FixedWebInboxButton />
            </Box>
          )}
          {isFixedChatButton && (
            <Box
              className={clsx(
                styles.buttonWrapper,
                isChatButtonSupported && styles.chatButtonSupportedMobile
              )}
            >
              <FixedChatButton />
            </Box>
          )}
        </Box>
      )}
    </>
  );
};
