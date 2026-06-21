import { Button } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { ClearTimeoutButton } from './components/ClearTimeoutButton';

import styles from './index.module.css';

export const ContinueButton = ({
  isShowClearTimeout,
  continueButtonHandler,
  isSettingsOpen
}) => {
  const { t } = useI18n();

  return (
    <Button
      data-role="betslip-button-done"
      className={styles.buttonPadding}
      size="l"
      fullWidth={true}
      disabled={isSettingsOpen}
      onClick={continueButtonHandler}
    >
      {isShowClearTimeout ? (
        <ClearTimeoutButton />
      ) : (
        t('betslip.success.button.continue')
      )}
    </Button>
  );
};
