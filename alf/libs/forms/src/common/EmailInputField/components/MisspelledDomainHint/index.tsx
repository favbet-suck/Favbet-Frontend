import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

type MisspelledDomainHintProps = {
  className?: string;
};

export const MisspelledDomainHint = ({
  className
}: MisspelledDomainHintProps = {}) => {
  const { t } = useI18n();

  return (
    <Box className={clsx([styles.wrapper, className])}>
      <Icon
        size="xs"
        color="state_warning"
        name="icons/general/state/warning"
      />
      <AText size="s" color="input_help_txt" className={styles.text}>
        {t('web.registration.validation.domain')}
      </AText>
    </Box>
  );
};
