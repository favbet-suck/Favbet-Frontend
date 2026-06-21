import { useEffect } from 'react';
import clsx from 'clsx';
import { AText, Box, Button } from '@alf/uikit';
import { Support } from '@namespace/auth';
import { useGeneralRoutes } from '@namespace/cms';
import { Close } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { userActions } from '@namespace/user/src/store';

import styles from './index.module.css';

const { FETCH_USER_DATA } = userActions;

export const EmailConfirmation = ({
  isSuccessPage,
  pageConfig,
  title,
  path
}) => {
  const { t } = useI18n();
  const { push } = useHistory();
  const { home } = useGeneralRoutes();
  const { hideNeedHelpLabel = false, hideSupportChat = false } = pageConfig;

  useEffect(() => {
    FETCH_USER_DATA();
  }, []);

  return (
    <>
      <Box
        justify="center"
        align="center"
        className={clsx(
          styles.wrapper,
          hideSupportChat && styles.wrapperWhenHideSupportChat
        )}
      >
        <Close
          data-role="email-verification-page-close"
          {...(path ? { onClose: () => push(path) } : {})}
        />
        <Box direction="column" className={styles.container}>
          <AText
            breed="B"
            size="3xl"
            color="po_txt_color_1"
            align="center"
            data-role="email-verification-page-title"
          >
            {t(
              title ||
                `email.verification.title.${
                  isSuccessPage ? 'verified' : 'unverified'
                }`
            )}
          </AText>
          <AText
            size="xl"
            color="po_txt_color_1"
            align="center"
            className={styles.info}
            data-role="email-verification-page-subtitle"
          >
            {t(
              `email.verification.subtitle.${
                isSuccessPage ? 'verified' : 'unverified'
              }`
            )}
          </AText>
          <Button
            onClick={() => push(path || home)}
            fullWidth={true}
            intent="primary"
            actionType="color1"
            size="xl"
            data-role="email-verification-page-button"
          >
            {t('email.verification.button')}
          </Button>
        </Box>
      </Box>
      {!hideSupportChat && (
        <Support
          hideNeedHelpLabel={hideNeedHelpLabel}
          className={styles.chatContainer}
        />
      )}
    </>
  );
};
