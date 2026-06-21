import clsx from 'clsx';
import { Box, Button } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

type LoginTypeRadioProps = {
  type: string;
  onChange: (type: string) => () => void;
  emailDataRole?: string;
  phoneDataRole?: string;
  isOpenFromPopup?: boolean;
};

export const LoginTypeRadio = ({
  type,
  onChange,
  emailDataRole = '',
  phoneDataRole = '',
  isOpenFromPopup
}: LoginTypeRadioProps) => {
  const { t } = useI18n();

  return (
    <Box
      className={clsx([styles.wrapper, isOpenFromPopup && styles.popupWrapper])}
    >
      <Button
        data-role={emailDataRole}
        onClick={onChange('email')}
        className={clsx([styles.button, type === 'email' && styles.active])}
        actionType={`color${type === 'email' ? '4' : '3'}`}
        intent={type === 'email' ? 'primary' : 'secondary'}
        size="l"
        fullWidth={true}
      >
        {t('web.login.email.subtitle')}
      </Button>
      <Button
        data-role={phoneDataRole}
        onClick={onChange('phone')}
        className={clsx([styles.button, type === 'phone' && styles.active])}
        actionType={`color${type === 'phone' ? '4' : '3'}`}
        intent={type === 'phone' ? 'primary' : 'secondary'}
        size="l"
        fullWidth={true}
      >
        {t('web.login.phone.subtitle')}
      </Button>
    </Box>
  );
};
