import { memo, useCallback } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { PAYMENT_TYPES } from '@namespace/payments-sw';

import styles from './index.module.css';

const SWITCHER_OPTIONS = [
  { type: PAYMENT_TYPES.DEPOSIT, icon: 'icons/general/action/deposit' },
  { type: PAYMENT_TYPES.WITHDRAW, icon: 'icons/general/action/withdraw' }
];

export const Switcher = memo(({ type, setType }) => {
  const { t } = useI18n();
  const handleClick = useCallback(
    (selectedType) => {
      setType(selectedType);
    },
    [setType]
  );

  return (
    <Box className={styles.wrapper} gap="s">
      {SWITCHER_OPTIONS.map(({ type: optionType, icon }) => (
        <Box
          key={optionType}
          className={clsx(styles.item, type === optionType && styles.active)}
          onClick={() => handleClick(optionType)}
        >
          <Icon name={icon} size="m" />
          <AText>{t(`web.paymentsPopup.tabs.${optionType}`)}</AText>
        </Box>
      ))}
    </Box>
  );
});

Switcher.displayName = 'Switcher';
