import { FC } from 'react';
import { AText, Box, Button } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';

type TurnOffConfirmDialogProps = {
  onCancel: () => void;
  onSubmit: () => void;
};

const TurnOffConfirmDialog: FC<TurnOffConfirmDialogProps> = ({
  onCancel,
  onSubmit
}) => {
  const { isMobile } = useDeviceStore();
  const { t } = useI18n();

  return (
    <Box direction="column" justify="center">
      <Box {...(isMobile ? { justify: 'center' } : {})} bottom="s">
        <AText breed="B" size="l" {...(isMobile ? { align: 'center' } : {})}>
          {t('responsibleGambling.realityCheck.confirmDialog.headerTurnOff')}
        </AText>
      </Box>

      <Box {...(isMobile ? { justify: 'center' } : {})} bottom="ms">
        <AText {...(isMobile ? { align: 'center' } : {})}>
          {t('responsibleGambling.realityCheck.confirmDialog.textTurnOff')}
        </AText>
      </Box>

      <Box bottom="s" gap="s">
        <Button
          type="button"
          actionType="color2"
          intent="primary"
          size="l"
          fullWidth={true}
          onClick={onCancel}
        >
          {t('responsibleGambling.realityCheck.confirmDialog.cancelTurnOff')}
        </Button>
        <Button
          type="button"
          actionType="color1"
          intent="primary"
          size="l"
          fullWidth={true}
          onClick={onSubmit}
        >
          {t('responsibleGambling.realityCheck.confirmDialog.acceptTurnOff')}
        </Button>
      </Box>
    </Box>
  );
};

export default TurnOffConfirmDialog;
