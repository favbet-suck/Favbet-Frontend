import { Button } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

export const AcceptButton = ({
  freeRiskUsed,
  handleAccept,
  disabledButton
}) => {
  const { t } = useI18n();

  return (
    <Button
      size="l"
      fullWidth={true}
      onClick={handleAccept}
      disabled={disabledButton}
      data-role="betslip-button-double-confirmation"
    >
      {!freeRiskUsed
        ? t('betslip.button.acceptBet')
        : t('betslip.button.acceptBetRiskFree')}
    </Button>
  );
};
