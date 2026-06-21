import { useCallback, useEffect } from 'react';
import clsx from 'clsx';
import { AText, Box, Button } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useConfig, useGeneralRoutes } from '@namespace/cms';
import { clearRedirectAction } from '@namespace/common';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';
import { useHistory } from '@namespace/router';
import { HTMLSnippet } from '@namespace/snippets';
import PrivateContentLoader from '@namespace/user/src/common/PrivateContentLoader';
import { useUserInfoLoaded } from '@namespace/user/src/store/selectors/userInfoLoaded';
import GuestContent from '../../common/GuestContent';
import { REGISTER_STEP_TYPES } from './constants';

import styles from './index.module.css';

const Success = ({
  snippetId,
  replenishBalanceLink,
  snippetIdPaymentIcons = '',
  showTopUpButton = true,
  isNextButton = false,
  depositRedirectConfig,
  isNeedPSIcons = true
}) => {
  const { t } = useI18n();
  const { push } = useHistory();
  const { createWallet } = useGeneralRoutes();
  const { userInfoLoaded } = useUserInfoLoaded();

  useEffect(() => {
    if (userInfoLoaded && depositRedirectConfig?.isNeedDepRedirect) {
      const timeoutId = setTimeout(() => {
        push(replenishBalanceLink || createWallet);
      }, depositRedirectConfig?.redirectDelay || 3000);

      return () => clearTimeout(timeoutId);
    }
    return undefined;
  }, [depositRedirectConfig, userInfoLoaded]);

  useEffect(() => {
    let timeoutId;
    if (depositRedirectConfig?.isNeedDepRedirect) {
      timeoutId = setTimeout(() => {
        push(replenishBalanceLink || createWallet);
      }, depositRedirectConfig?.redirectDelay || 3000);
    }

    return () => clearTimeout(timeoutId);
  }, [depositRedirectConfig]);

  return (
    <PrivateContentLoader>
      <Box
        direction="column"
        gap="m"
        className={styles.wrapper}
        data-role="register-success-screen"
      >
        {snippetId && <HTMLSnippet snippetId={snippetId} />}
        {showTopUpButton && (
          <Button
            size="xl"
            isNextButton={isNextButton}
            contentClass={clsx([styles.fullWidth, styles.buttonLink])}
            component={LocalizedLink}
            to={replenishBalanceLink || createWallet}
          >
            <AText
              breed={!isNextButton && 'BU'}
              semibold={isNextButton}
              size="xl"
            >
              {t('shortReg.createWallet')}
            </AText>
            {!isNextButton && isNeedPSIcons && (
              <Image
                name="payments/visa_mastercard_goriz"
                className={styles.visaMasterCard}
                alt=""
              />
            )}
          </Button>
        )}
        {snippetIdPaymentIcons && (
          <HTMLSnippet snippetId={snippetIdPaymentIcons} />
        )}
      </Box>
    </PrivateContentLoader>
  );
};

const RegisterSuccess = ({ id }) => {
  const { push } = useHistory();
  const { config } = useConfig(id);
  const {
    needHelpText,
    isShowNeedHelp,
    isShowSupport = true,
    isWithCloseButton = true,
    isNeedPSIcons = true,
    hideNeedHelpLabel = false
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
  }, [home]);

  useEffect(() => logAction(LOG_ACTIONS.REGISTRATION_SUCCESS_SCREEN), []);

  return (
    <GuestContent
      config={{
        hideNeedHelpLabel,
        isShowSupport,
        isShowNeedHelp,
        isNeedPSIcons,
        isWithCloseButton,
        needHelpText,
        isShowStepLine: false,
        isShowStepLineOnSuccess: false,
        steps: defaultSteps
      }}
      componentsMap={{ [REGISTER_STEP_TYPES.SUCCESS]: Success }}
      onClose={onClose}
      data-role="register-success-page"
      classNames={{ stepperWrapperClassName: styles.stepperWrapperClassName }}
    />
  );
};

export default RegisterSuccess;
