import { useCallback } from 'react';
import { AText, Box, ToggleCheckbox } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { LOCAL_STORAGE_KEYS, setLocalStorageValue } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { userActions, useUserOptions } from '@namespace/user/src/store';
import AutoAccept from '../AutoAccept';

import styles from './index.module.css';

const { ENABLE_FAST_BET } = userActions;

export const Settings = ({ isShowBetterOddsButton }) => {
  const { quickbet } = useUserOptions(['quickbet']);
  const { isDesktop } = useDeviceStore();
  const { t } = useI18n();
  const { isDisplayQuickBetToggle = true } = useOtherSettings();

  const handleChangeQuickBet = useCallback(() => {
    ENABLE_FAST_BET(!quickbet);
    setLocalStorageValue(LOCAL_STORAGE_KEYS.QUICK_BET_ENABLED, {
      isQuickBetEnabled: !quickbet
    });
  }, [quickbet]);

  return (
    <Box direction="column" gap="ms" className={styles.container}>
      <div>
        <AutoAccept
          isShowBetterOddsButton={isShowBetterOddsButton}
          isDesktop={isDesktop}
        />
      </div>
      {isDisplayQuickBetToggle && (
        <Box align="center" gap="s">
          <ToggleCheckbox
            data-role="quickbet-"
            checked={Boolean(quickbet)}
            onChange={handleChangeQuickBet}
          />
          <AText size="m" breed="B" color="betslip_txt_color_1">
            {t('betslip.settings.quick.bet')}
          </AText>
        </Box>
      )}
    </Box>
  );
};
