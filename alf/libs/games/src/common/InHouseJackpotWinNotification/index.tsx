import React, { useRef } from 'react';
import { upperFirst } from 'lodash-es';
import { AText, Box, Button } from '@alf/uikit';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useGetInHouseJackpotSettings } from '@namespace/cms';
import { useFixScroll, useGetCurrencySymbol } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import {
  IN_HOUSE_JACKPOT_TYPES,
  WALLET_TYPE_ACTION,
  WALLET_TYPE_ACTION_MAP
} from '../../constants';
import { useGetInHouseJackpotNotificationControls } from '../../hooks/useGetInHouseJackpotNotificationControls';
import { IInHouseJackpotWinNotificationProps } from './types';

import styles from './index.module.css';

export const InHouseJackpotWinNotification: React.FC<
  IInHouseJackpotWinNotificationProps
> = ({ notificationProps, onClose }) => {
  const { t } = useI18n();
  const logAmplitude = useLogAmplitude();

  const { jackpotId, currency, amount, walletType, jackpotType } =
    notificationProps || {};
  const { winNotification = {} } = useGetInHouseJackpotSettings();

  const currentJackpotSettings =
    winNotification?.walletTypes?.[walletType] || winNotification || {};

  // todo move useGetInHouseJackpotSettings to ZOD
  const walletTypeAction =
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-expect-error
    WALLET_TYPE_ACTION_MAP[currentJackpotSettings?.acceptType];

  const getCurrencySymbol = useGetCurrencySymbol();
  const currencySymbol = getCurrencySymbol(currency);
  const { handleAccept, isRequestProcessing } =
    useGetInHouseJackpotNotificationControls(
      jackpotId,
      currentJackpotSettings,
      IN_HOUSE_JACKPOT_TYPES.WIN_NOTIFICATION
    );

  const onClickAccept = () => {
    handleAccept();
    onClose();
    logAmplitude({
      actionName: LOG_ACTIONS.CASINO_JACKPOT_BANNER_ACTION,
      attributes: {
        action: walletTypeAction
      }
    });
  };

  const onClickClose = () => {
    onClose();
    logAmplitude({
      actionName: LOG_ACTIONS.CASINO_JACKPOT_BANNER_ACTION,
      attributes: {
        action: WALLET_TYPE_ACTION.CLOSE
      }
    });
  };

  const notificationRef = useRef(null);

  useFixScroll(
    'notification-InHouseJackpotWinNotification',
    notificationRef,
    true
  );

  return (
    <>
      <Box className={styles.overlay} />
      <Box className={styles.notification} ref={notificationRef}>
        <Icon
          className={styles.closeIcon}
          onClick={onClickClose}
          size="s"
          fill="btn_close_light_color"
          name="icons/general/action/close"
        />
        <Box flex="1" direction="column" align="center" padding="l">
          <AText breed="BU" size="2xl" color="state_favorite">
            {t(`web.games.jackpot.winMessageCongratulations`)}
          </AText>
          <Box padding="xs 0 0 0">
            <AText breed="R" size="2xl" color="txt_color_4" align="center">
              {t(`web.games.jackpot.winMessageYouWon`, [
                upperFirst(jackpotType)
              ])}
            </AText>
          </Box>
          <Box className={styles.jackpotAmountWithCurrency}>
            <AText breed="B" size="2xl" color="txt_color_4">
              {amount}
            </AText>
            <Box padding="0 0 0 xs">
              <AText breed="R" size="2xl" color="txt_color_4">
                {currencySymbol}
              </AText>
            </Box>
          </Box>
          <Box padding="ms 0 0 0">
            <Button
              size="s"
              intent="primary"
              actionType="color2"
              onClick={onClickAccept}
              className={styles.acceptBtn}
              disabled={isRequestProcessing}
            >
              {t(
                `web.games.jackpot.${currentJackpotSettings?.acceptType}.button`
              )}
            </Button>
          </Box>
        </Box>
      </Box>
    </>
  );
};
