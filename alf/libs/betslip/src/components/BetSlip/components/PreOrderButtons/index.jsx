import { useCallback } from 'react';
import { Box, Button } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { betslipActions } from '../../../../store';

import styles from './index.module.css';

const { SHOW_PREORDER } = betslipActions;

const PreOrderButtons = () => {
  const { t } = useI18n();
  const { isDesktop } = useDeviceStore();
  const { isLandBase = false } = useOtherSettings();

  const printHandle = useCallback(() => {
    window.print();
    return false;
  }, []);

  const cleanBetSlip = useCallback(() => {
    SHOW_PREORDER(false);
  }, []);

  return (
    <Box className={styles.buttons}>
      {isDesktop && !isLandBase && (
        <Box flex="1" className={styles.firstButtonContainer}>
          <Button fullWidth={true} size="l" onClick={printHandle}>
            {t('betslip.preorder.button.print')}
          </Button>
        </Box>
      )}
      <Box flex="1" className={isDesktop ? styles.secondButtonContainer : ''}>
        <Button
          fullWidth={true}
          size="l"
          intent="secondary"
          onClick={cleanBetSlip}
        >
          {t('betslip.preorder.button.continue')}
        </Button>
      </Box>
    </Box>
  );
};

export default PreOrderButtons;
