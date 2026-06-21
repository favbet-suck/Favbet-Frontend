import { Box } from '@alf/uikit';
import { RegisterButton as CoreRegisterButton } from '@namespace/auth';
import { useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

const RegisterButton = () => {
  const { t } = useI18n();
  const { isShowBonusLabelOnRegistration = false } = useOtherSettings();

  return (
    <Box className={styles.wrapper}>
      <CoreRegisterButton
        actionType="color1"
        className={styles.registerButton}
        buttonProps={{
          intent: 'primary',
          actionType: 'color4',
          ...(isShowBonusLabelOnRegistration && {
            badgeText: t('web.registrationbutton.bonuslabel')
          })
        }}
      />
    </Box>
  );
};

export default RegisterButton;
