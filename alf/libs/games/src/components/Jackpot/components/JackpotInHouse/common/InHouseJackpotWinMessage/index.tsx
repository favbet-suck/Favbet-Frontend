import { useEffect } from 'react';
import { upperFirst } from 'lodash-es';
import { AText, Box, Button } from '@alf/uikit';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useGetInHouseJackpotSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import {
  IN_HOUSE_JACKPOT_TYPES,
  WALLET_TYPE_ACTION,
  WALLET_TYPE_ACTION_MAP
} from '../../../../../../constants';
import { useGetInHouseJackpotNotificationControls } from '../../../../../../hooks';
import { JackpotWin } from '../../../../../../types';
import { WIN_MESSAGE_SHOW_TIME } from '../../constants';

import styles from './index.module.css';

export const InHouseJackpotWinMessage = ({
  jackpotWin,
  className = ''
}: {
  jackpotWin: JackpotWin;
  className?: string;
}) => {
  const { t } = useI18n();
  const logAmplitude = useLogAmplitude();

  const {
    winMessage = {}
  }: {
    winMessage?: {
      walletTypes?: Record<
        string,
        { acceptType?: string; redirectUrl?: string }
      >;
      acceptType?: string;
      redirectUrl?: string;
    };
  } = useGetInHouseJackpotSettings();

  const currentJackpotSettings =
    winMessage?.walletTypes?.[jackpotWin.walletType] || winMessage || {};
  const notificationSettings = {
    acceptType: currentJackpotSettings?.acceptType,
    redirectUrl: currentJackpotSettings?.redirectUrl || ''
  };

  const walletTypeAction =
    WALLET_TYPE_ACTION_MAP[
      currentJackpotSettings?.acceptType as keyof typeof WALLET_TYPE_ACTION_MAP
    ];

  const { handleAccept, handleClose, isRequestProcessing } =
    useGetInHouseJackpotNotificationControls(
      Number(jackpotWin.jackpotId),
      notificationSettings,
      IN_HOUSE_JACKPOT_TYPES.WIN_MESSAGES
    );

  const onClickAccept = () => {
    handleAccept();
    logAmplitude({
      actionName: LOG_ACTIONS.CASINO_JACKPOT_BANNER_ACTION,
      attributes: {
        action: walletTypeAction
      }
    });
    handleClose();
  };

  const onClickClose = () => {
    logAmplitude({
      actionName: LOG_ACTIONS.CASINO_JACKPOT_BANNER_ACTION,
      attributes: {
        action: WALLET_TYPE_ACTION.CLOSE
      }
    });
    handleClose();
  };

  useEffect(() => {
    const timeoutId = setTimeout(handleClose, WIN_MESSAGE_SHOW_TIME);

    return () => {
      clearTimeout(timeoutId);
      handleClose();
    };
  }, []);

  return (
    <Box
      className={`${styles.wrapper} ${className}`}
      align="center"
      justify="center"
      data-role="in-house-jackpot-win-container"
    >
      <AText
        className={styles.winMessageText}
        breed="BU"
        color="txt_color_4"
        align="center"
        data-role="in-house-jackpot-win-message"
      >
        {t('web.games.jackpot.winMessage', [
          upperFirst(jackpotWin.jackpotType)
        ])}
        <span
          className={styles.jackpotAmountWithCurrency}
          data-role="in-house-jackpot-amount-with-currency"
        >
          {jackpotWin.userAmount} {jackpotWin.userCurrency}
        </span>
      </AText>
      <Button
        size="s"
        actionType="color2"
        className={styles.acceptButton}
        onClick={onClickAccept}
        disabled={isRequestProcessing}
        data-role="in-house-jackpot-accept-button"
      >
        {t(`web.games.jackpot.${currentJackpotSettings?.acceptType}.button`)}
      </Button>
      <Icon
        onClick={onClickClose}
        size="s"
        fill="btn_close_light_color"
        name="icons/general/action/close"
        className={styles.closeIcon}
        data-role="in-house-jackpot-close-icon"
      />
    </Box>
  );
};
