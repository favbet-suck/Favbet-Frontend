import { type ReactElement } from 'react';
import { Box, Button } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

type Props = {
  onClose: () => void;
  onDeposit: () => void;
};

export const PopupFooter = ({ onClose, onDeposit }: Props): ReactElement => {
  const { t } = useI18n();

  return (
    <Box direction="row" gap="s" className={styles.wrapper}>
      <Button
        size="m"
        fullWidth={true}
        onClick={onClose}
        intent="secondary"
        actionType="color1"
        data-role="leave-deposit-confirm-close-btn"
      >
        {t('web.deposit.ftd.popup.btn.close')}
      </Button>
      <Button
        size="m"
        fullWidth={true}
        onClick={onDeposit}
        intent="primary"
        actionType="color1"
        data-role="leave-deposit-confirm-deposit-btn"
      >
        {t('web.deposit.ftd.popup.btn.deposit')}
      </Button>
    </Box>
  );
};
