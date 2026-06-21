import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useIsLoggedIn } from '@namespace/user/src/store';
import { betslipActions, useBetslipStore } from '../../../../store';

import styles from './index.module.css';

const { SET_BETSLIP_OPEN, OPEN_BETSLIP_SETTINGS } = betslipActions;

export const FastBetHeader = () => {
  const isSettingsOpen = useBetslipStore('isSettingsOpen');
  const { t } = useI18n();
  const isLoggedIn = useIsLoggedIn();

  return (
    <Box align="center" justify="between" className={styles.container}>
      <Box align="center">
        <Icon
          name="icons/nav_menu/betslip_default"
          color="btn_primary_bg_color_5"
          size="s"
        />
        <span data-role="betslip-counter" className={styles.counter}>
          1
        </span>
        <AText
          size="m"
          breed="BU"
          color="betslip_counter_txt_2"
          className={styles.title}
        >
          {t('menu.navigation.betslip')}
        </AText>
      </Box>
      <Box>
        {isLoggedIn && (
          <Box
            justify="center"
            align="center"
            onClick={() => OPEN_BETSLIP_SETTINGS(!isSettingsOpen)}
            className={styles.iconContainer}
            data-role="betslip-fast-header-settings"
          >
            <Icon
              name="icons/general/state/settings"
              size="s"
              color={
                isSettingsOpen
                  ? 'btn_primary_bg_color_1'
                  : 'btn_primary_bg_color_5'
              }
            />
          </Box>
        )}
        <Box
          justify="center"
          align="center"
          onClick={() => {
            OPEN_BETSLIP_SETTINGS(false);
            SET_BETSLIP_OPEN(false);
          }}
          className={styles.iconContainer}
          data-role="betslip-fast-header-arrow-down"
        >
          <Icon
            name="icons/general/nav/arrow-down"
            size="s"
            color="btn_primary_bg_color_5"
          />
        </Box>
      </Box>
    </Box>
  );
};
