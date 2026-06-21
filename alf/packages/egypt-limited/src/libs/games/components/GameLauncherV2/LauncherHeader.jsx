import { useContext } from 'react';
import { Box, Button } from '@alf/uikit';
import { COMPONENTS_TYPES, PageComponentsContext } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useGetGameGoBack } from '@namespace/games';
import { Icon } from '@namespace/icons2';

import styles from './index.module.css';

export const LauncherHeader = ({ lobbyPageUrl, isDemoMode, isGuest }) => {
  const goBack = useGetGameGoBack(lobbyPageUrl, undefined, false);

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
