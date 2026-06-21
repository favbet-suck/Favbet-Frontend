import { FC } from 'react';
import { AText, Box, Button } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

type TurnOnConfirmDialogProps = {
  onCancel: () => void;
  onSubmit: () => void;
  periodMins: string | number | null;
};

const TurnOnConfirmDialog: FC<TurnOnConfirmDialogProps> = ({
  onCancel,
  onSubmit,
  periodMins
}) => {
  const { t } = useI18n();

  const periodText = t('responsibleGambling.realityCheck.form.period');
  const minutesText = t('responsibleGambling.realityCheck.minutes');

  return (
    <Box direction="column">
      <Box bottom="s">
        <AText breed="B" size="l">
          {t('responsibleGambling.realityCheck.confirmDialog.headerTurnOn')}
        </AText>
      </Box>

      <Box bottom="s" gap="xs" align="center">
        <AText>{`${periodText}:`}</AText>
        <AText breed="BU" size="xl">{`${periodMins} ${minutesText}`}</AText>
      </Box>

      <Box>
        <AText>
          {t('responsibleGambling.realityCheck.confirmDialog.textTurnOn.part1')}
        </AText>
      </Box>
      <Box bottom="ms">
        <AText>
          {t('responsibleGambling.realityCheck.confirmDialog.textTurnOn.part2')}
        </AText>
      </Box>

      <Box gap="s">
        <Button
          type="button"
          actionType="color2"
          intent="primary"
          size="l"
          fullWidth={true}
          onClick={onCancel}
        >
          {t('responsibleGambling.realityCheck.confirmDialog.cancelTurnOn')}
        </Button>
        <Button
          type="button"
          actionType="color1"
          intent="primary"
          size="l"
          fullWidth={true}
          onClick={onSubmit}
        >
          {t('responsibleGambling.realityCheck.confirmDialog.acceptTurnOn')}
        </Button>
      </Box>
    </Box>
  );
};

export default TurnOnConfirmDialog;
