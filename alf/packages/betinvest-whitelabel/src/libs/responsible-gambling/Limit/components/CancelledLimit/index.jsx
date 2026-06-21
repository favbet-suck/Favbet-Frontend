import clsx from 'clsx';
import { AText, Box, Button } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const CanceledLimit = ({ activeTill, type, onEdit, className = '' }) => {
  const { t } = useI18n();

  return (
    <Box direction="column" gap="m" className={clsx(styles.wrapper, className)}>
      <AText breed="B" color="po_txt_color_1" className={styles.title}>
        {t(`responsibleGambling.limits.${type}.takeEffectFrom`, [activeTill])}
      </AText>
      <AText color="po_txt_color_1">
        {t(`responsibleGambling.limits.${type}.canceled`)}
      </AText>
      <Button intent="primary" actionType="color1" size="l" onClick={onEdit}>
        {t('responsibleGambling.limits.form.edit')}
      </Button>
    </Box>
  );
};
