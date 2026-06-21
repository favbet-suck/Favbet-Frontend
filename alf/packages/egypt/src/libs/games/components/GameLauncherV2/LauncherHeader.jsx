import { useContext } from 'react';
import { Box, Button } from '@alf/uikit';
import { COMPONENTS_TYPES, PageComponentsContext } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { REAL_MODE, useGetGameGoBack } from '@namespace/games';
import { useI18n, useLocation } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useHistory } from '@namespace/router';

import styles from './index.module.css';

export const LauncherHeader = ({
  lobbyPageUrl,
  isDemoMode,
  isGuest,
  setPlayMode
}) => {
  const goBack = useGetGameGoBack(lobbyPageUrl, undefined, false);
  const { pathname } = useLocation();
  const { replace } = useHistory();

  const { t } = useI18n();
  const { isLandscape } = useDeviceStore();
  const { [COMPONENTS_TYPES.DEPOSIT_BUTTON]: DepositButton } = useContext(
    PageComponentsContext
  );

  return (
    <Box className={styles.headerWrapper}>
      <Box className={styles.headerItemsSection}>
        <Button
          onClick={goBack}
          className={styles.backButton}
          actionType="color2"
          intent="primary"
          size="l"
          iconLeft={
            <Icon
              size="s"
              color="btn_primary_txt_color_2"
              name="icons/general/nav/left"
            />
          }
          iconOnly={true}
        />
      </Box>
      <Box className={styles.headerItemsSection} gap="m">
        {isDemoMode && (
          <Box>
            <Button
              onClick={() => {
                replace(pathname);
                setPlayMode(REAL_MODE);
              }}
              actionType="color1"
              intent="primary"
              size="l"
              customIconSize="s"
              iconLeft={
                <Icon
                  color="btn_primary_txt_color_1"
                  name="icons/general/action/play"
                />
              }
              iconOnly={isLandscape}
            >
              {t(isGuest ? 'games.playForReal.guest' : 'games.playForReal')}
            </Button>
          </Box>
        )}
        {!isGuest && (
          <DepositButton
            isIconOnly={isLandscape || isDemoMode}
            classNames={{
              amountSection: styles.amountSection,
              depositButton: styles.depositButton
            }}
          />
        )}
      </Box>
    </Box>
  );
};
