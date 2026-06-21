import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import GlobeIcon from './icons/globe.svg';

import styles from './index.module.css';

export const EmptyList = () => {
  const { t } = useI18n();

  return (
    <Box direction="column" className={styles.emptyStateList}>
      <GlobeIcon className={styles.icon} />
      <AText breed="B" size="m" color="po_txt_color_4">
        {t(`web.wallet_selector.notification.no_match_found`)}
      </AText>
    </Box>
  );
};
