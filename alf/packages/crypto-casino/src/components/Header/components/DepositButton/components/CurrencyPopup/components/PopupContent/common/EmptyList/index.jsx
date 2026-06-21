import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { TABS } from '../../../../constants';

import styles from './index.module.css';

export const EmptyList = ({ activeTab }) => {
  const { t } = useI18n();

  return (
    <Box className={styles.emptyWrapperList} align="center">
      <Box direction="column" className={styles.emptyStateList} gap="s">
        {activeTab === TABS.FIAT ? (
          <AText breed="B" size="s" color="po_txt_color_4">
            {t(`web.wallet_selector.notification.no_match_found`)}
          </AText>
        ) : (
          <Box gap="xxs" direction="column">
            <AText breed="B" size="s" color="po_txt_color_4">
              {t(`web.wallet_selector.notification.wallets_empty.line1`)}
            </AText>
            <AText breed="B" size="s" color="po_txt_color_4">
              {t(`web.wallet_selector.notification.wallets_empty.line2`)}
            </AText>
          </Box>
        )}
      </Box>
    </Box>
  );
};
