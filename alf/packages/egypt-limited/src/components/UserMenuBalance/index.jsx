import { AText, Box } from '@alf/uikit';
import { useFiatAmountFormatter } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { useActiveWalletFields } from '@namespace/user/src/store';

import styles from './index.module.css';

export const UserMenuBalance = ({ isDrawer = false }) => {
  const { t } = useI18n();

  const { fiatFormatter } = useFiatAmountFormatter();

  const { baseBalance } = useActiveWalletFields(['baseBalance']);

  return (
    <Box
      gap="m"
      flex="1"
      justify="between"
      className={styles.wrapper}
      {...(!isDrawer && { margin: 's 0' })}
    >
      <Box key="balance" flex="1" gap="s" direction="column">
        <AText size="m" color="po_txt_color_1">
          {t('personalOffice.userInfo.balance')}
        </AText>
        <Box gap="xs">
          <AText size="xl" breed="B">
            {fiatFormatter(baseBalance || 0)}
          </AText>
        </Box>
      </Box>
    </Box>
  );
};
