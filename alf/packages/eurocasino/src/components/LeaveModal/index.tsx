import { AText, Box, Button, Overlay } from '@alf/uikit';
import HaveAnAccount from '@namespace/auth/src/common/HaveAnAccount';
import { useGeneralRoutes } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useSearchParams } from '@namespace/router';

import styles from './index.module.css';

export const LeaveModal = ({
  onConfirm,
  onClose,
  formPopupRef
}: {
  onConfirm: () => void;
  onClose: () => void;
  formPopupRef: React.RefObject<HTMLDivElement>;
}) => {
  const { t } = useI18n();
  const { redirectUrl } = useSearchParams();
  const { login: loginPage } = useGeneralRoutes();

  return (
    <Overlay
      classNames={{ wrapperClass: styles.overlay }}
      onClick={(e) => e?.stopPropagation()}
    >
      <Box
        className={styles.formPopup}
        ref={formPopupRef}
        direction="column"
        align="center"
      >
        <Icon
          name="icons/general/action/close"
          size="s"
          color="line_stepper_default"
          onClick={onClose}
          className={styles.closeIcon}
        />
        <Box
          className={styles.generalBlock}
          padding="ms m"
          direction="column"
          gap="m"
        >
          <AText breed="B" size="2xl" align="center" color="po_txt_color_1">
            {t('web.signup.popup.leave.title')}
          </AText>
          <Box gap="m" className={styles.bonusInfo}>
            <img
              src="/minio/signup/bonuses.png"
              alt="bonus"
              className={styles.bonusImage}
            />

            <Box direction="column" justify="center">
              <AText size="l" breed="R" color="input_txt">
                {t('web.signup.popup.leave.bonus')}
              </AText>

              <AText size="s" breed="R" color="input_help_txt">
                {t('web.signup.popup.leave.welcomebonus')}
              </AText>
            </Box>
          </Box>

          <Button
            onClick={onConfirm}
            className={styles.btn}
            intent="primary"
            actionType="color1"
            size="xl"
          >
            {t('web.signup.popup.leave.button')}
          </Button>
          <HaveAnAccount
            classNames={{
              haveAnAccountClassName: styles.haveAnAccountClassName
            }}
            textColor="txt_color_1"
            linkColor="txt_link"
            textSize="m"
            linkSize="m"
            to={`${loginPage}?from=registration-page${redirectUrl ? `&redirectUrl=${redirectUrl}` : ''}`}
            text="register.steps.welcome.haveAnAccount"
            linkText="register.steps.welcome.login"
            linkDecoration={undefined}
            analyticAction={() => {}}
          />
        </Box>
      </Box>
    </Overlay>
  );
};
