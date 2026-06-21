import { Button } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const AcceptCoefButton = ({
  handleAccept,
  isSettingsOpen,
  isFreeToPlayUser
}) => {
  const { t } = useI18n();

  const acceptBetHandler = () => {
    handleAccept().catch(console.error);
  };

  return (
    <Button
      size="l"
      fullWidth={true}
      intent="tertiary"
      onClick={acceptBetHandler}
      disabled={!isFreeToPlayUser || isSettingsOpen}
      className={styles.acceptCoefButton}
      data-role="betslip-button-accept-handler"
    >
      {t('betslip.button.accept')}
    </Button>
  );
};
