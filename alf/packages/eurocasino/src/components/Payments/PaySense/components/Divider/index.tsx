import { AText } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const Divider = () => {
  const { t } = useI18n();

  return (
    <AText size="m" color="po_txt_color_3" className={styles.divider}>
      {t('web.personaloffice.balance.paysense.separator')}
    </AText>
  );
};
