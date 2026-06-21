import { useMemo } from 'react';
import { AText, Box } from '@alf/uikit';
import { useFiatAmountFormatter } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { useActiveWalletFields } from '@namespace/user/src/store';

import styles from './index.module.css';

export const UserMenuBalance = ({ isDrawer = false }) => {
  const { t } = useI18n();

  const {
    currency = '',
    baseBalance,
    bonusBalance
  } = useActiveWalletFields(['currency', 'baseBalance', 'bonusBalance']);

  const { fiatFormatter } = useFiatAmountFormatter();

  const balanceBlocks = useMemo(
    () => [
      { title: 'balance', amount: baseBalance || 0, currency },
      { title: 'balance.bonus', amount: bonusBalance || 0, currency }
    ],
    [currency, baseBalance, bonusBalance]
  );

  return (
    <Box
      gap="m"
      flex="1"
      justify="between"
      className={styles.wrapper}
      {...(!isDrawer && { margin: 's 0' })}
    >
      {balanceBlocks.map(({ title, amount, currency: blockCurrency }) => (
        <Box key={title} flex="1" gap="s" direction="column">
          <AText size="m" color="po_txt_color_1">
            {t(`personalOffice.userInfo.${title}`)}
          </AText>
          <Box gap="xs">
            <AText size="xl" breed="B">
              {fiatFormatter(amount)}
            </AText>
            <AText size="xl" breed="B">
              {blockCurrency}
            </AText>
          </Box>
        </Box>
      ))}
    </Box>
  );
};
