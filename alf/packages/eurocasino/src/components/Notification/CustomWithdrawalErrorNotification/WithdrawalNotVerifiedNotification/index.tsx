import { AText, Box, Button, Overlay } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { Icon, Image } from '@namespace/icons2';
import { useHistory } from '@namespace/router';

import styles from './index.module.css';

type WithdrawalNotVerifiedNotificationProps = {
  errorCode: string;
  onClose: () => void;
};

const ERROR_CODES = {
  NOT_VERIFIED: 'ext_pay_sys_err_19',
  NOT_COMPLETED: 'ext_pay_sys_err_20'
};

const errorCodeToContentMap = {
  [ERROR_CODES.NOT_VERIFIED]: {
    title: 'web.balance.withdrawal.error.notification.notverified.title',
    message: 'web.balance.withdrawal.error.notification.notverified.message',
    button: 'web.balance.withdrawal.error.notification.notverified.button'
  },
  [ERROR_CODES.NOT_COMPLETED]: {
    title: 'web.balance.withdrawal.error.notification.notcompleted.title',
    message: 'web.balance.withdrawal.error.notification.notcompleted.message',
    button: 'web.balance.withdrawal.error.notification.notcompleted.button'
  }
};

export const WithdrawalNotVerifiedNotification = ({
  onClose,
  errorCode
}: WithdrawalNotVerifiedNotificationProps) => {
  const { t } = useI18n();
  const { push } = useHistory();
  const { profilePage, additionalInformationRequired } = useGeneralRoutes();

  const handleVerifyClick = () => {
    if (errorCode === ERROR_CODES.NOT_COMPLETED) {
      push(profilePage);
    } else if (errorCode === ERROR_CODES.NOT_VERIFIED) {
      push(additionalInformationRequired);
    }

    onClose();
  };

  return (
    <Overlay
      classNames={{
        wrapperClass: styles.overlay,
        contentClass: styles.overlayContent
      }}
    >
      <Box
        className={styles.modal}
        direction="column"
        onClick={(e) => e.stopPropagation()}
      >
        <Box
          padding="s m"
          align="center"
          justify="between"
          className={styles.header}
          gap="s"
        >
          <AText size="l" breed="B" color="po_subheader_txt_color_1">
            {t(errorCodeToContentMap[errorCode]?.title)}
          </AText>
          <Box>
            <Icon
              size="s"
              name="icons/general/action/close"
              color="btn_close_dark_color"
              onClick={onClose}
              className={styles.closeIcon}
            />
          </Box>
        </Box>

        <Box
          direction="column"
          align="center"
          justify="center"
          padding="ms m"
          className={styles.body}
        >
          <Image
            name="general/shield_exclamation"
            alt="shield exclamation"
            className={styles.shieldExclamationImage}
          />
          <AText color="txt_color_3" size="l" align="center">
            {t(errorCodeToContentMap[errorCode]?.message)}
          </AText>
          <Button
            onClick={handleVerifyClick}
            size="xl"
            intent="primary"
            actionType="color1"
            className={styles.button}
          >
            {t(errorCodeToContentMap[errorCode]?.button)}
          </Button>
        </Box>
      </Box>
    </Overlay>
  );
};
