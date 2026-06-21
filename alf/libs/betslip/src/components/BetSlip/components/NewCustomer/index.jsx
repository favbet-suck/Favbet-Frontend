import { useCallback } from 'react';
import { get } from 'lodash-es';
import { AText, Box, Button, Link } from '@alf/uikit';
import {
  ACTION_LOCATIONS,
  LOG_ACTIONS,
  useLogAmplitude
} from '@namespace/analytics';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import {
  IS_WIDGET,
  POST_MESSAGE_TYPES,
  usePostMessage
} from '@namespace/widget';
import {
  betslipActions,
  useBasketField,
  useBetslipStore
} from '../../../../store';
import PreOrderButton from '../PreOrderButton';

import styles from './index.module.css';

const { LOGIN, REGISTER } = POST_MESSAGE_TYPES;
const { SET_BETSLIP_OPEN } = betslipActions;

const NewCustomer = ({
  isPreorderOnly = false,
  showNewCustomerQuestion = true
}) => {
  const otherSettings = useOtherSettings();
  const showBetSlipRegBtn = get(
    otherSettings,
    'guestUser.showBetSlipRegBtn',
    true
  );
  const showBetSlipLoginBtn = get(
    otherSettings,
    'guestUser.showBetSlipLoginBtn',
    true
  );
  const isLandBase = get(otherSettings, 'isLandBase', false);

  const fastBet = useBetslipStore('fastBet');
  const preorder = useBasketField('preorder');
  const { t } = useI18n();
  const { login, register } = useGeneralRoutes();
  const { postMessage } = usePostMessage();
  const { isDesktop } = useDeviceStore();
  const logAmplitude = useLogAmplitude();

  const onCloseBetslip = useCallback(() => {
    SET_BETSLIP_OPEN(false);
  }, []);

  return (
    <Box
      data-role="betslip-new-customer-wrapper"
      direction="column"
      className={styles.container}
    >
      {showBetSlipRegBtn && (
        <>
          {showNewCustomerQuestion && !isLandBase && (
            <Box direction="column" padding="0 s">
              <AText
                data-role="betslip-new-customer-title"
                size="m"
                breed="B"
                color="txt_color_1"
                className={styles.title}
              >
                {t('betslip.newCustomerQuestion')}
              </AText>
              <AText
                data-role="betslip-new-customer-subtitle"
                size="m"
                color="betslip_txt_color_4"
                className={styles.subtitle}
              >
                {t('betslip.registerToPlaceBet')}
              </AText>
            </Box>
          )}
          <Box>
            {!(!preorder || fastBet) && (
              <Box
                flexShrink={1}
                flexGrow={isLandBase ? 1 : undefined}
                right="xs"
              >
                <PreOrderButton isPreorderOnly={isPreorderOnly} />
              </Box>
            )}
            {!IS_WIDGET && !isLandBase ? (
              <Button
                component={LocalizedLink}
                to={`${register}?from=${
                  isDesktop
                    ? ACTION_LOCATIONS.BETSLIP_DESKTOP
                    : ACTION_LOCATIONS.BETSLIP
                }`}
                size="l"
                fullWidth={true}
                data-role="betslip-register-button"
                onClick={() => {
                  logAmplitude({
                    actionName: LOG_ACTIONS.REGISTRATION_OPEN,
                    attributes: {
                      entry_point: 'betslip'
                    }
                  });
                  onCloseBetslip;
                }}
              >
                {t('web.betslip.button.register')}
              </Button>
            ) : (
              !isLandBase && (
                <Button
                  size="l"
                  fullWidth={true}
                  onClick={() => postMessage(REGISTER)}
                >
                  {t('web.betslip.button.register')}
                </Button>
              )
            )}
          </Box>
        </>
      )}
      {showBetSlipLoginBtn && (
        <Box justify="center" align="center" top="m">
          <AText size="m" color="betslip_txt_color_4">
            {t('betslip.haveAnAccountQuestion')}
          </AText>
          {!IS_WIDGET ? (
            <Link
              Component={LocalizedLink}
              to={`${login}?from=${
                isDesktop
                  ? ACTION_LOCATIONS.BETSLIP_DESKTOP
                  : ACTION_LOCATIONS.BETSLIP
              }`}
              className={styles.loginLink}
              data-role="betslip-login-button"
              breed="B"
              size="l"
              color="accent_color_4"
              onClick={() => {
                logAmplitude({
                  actionName: LOG_ACTIONS.LOGIN_OPEN,
                  attributes: {
                    entry_point: 'betslip'
                  }
                });
                onCloseBetslip();
              }}
            >
              {t('web.betslip.button.login')}
            </Link>
          ) : (
            <Box
              className={styles.loginButton}
              onClick={() => postMessage(LOGIN)}
            >
              <AText breed="B" size="l" color="txt_color_1">
                {t('web.betslip.button.login')}
              </AText>
            </Box>
          )}
        </Box>
      )}
    </Box>
  );
};

export default NewCustomer;
