import { FC } from 'react';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

interface IProps {
  period: string | number | null;
}

export const ConfirmationDates: FC<IProps> = ({ period }) => {
  const { t } = useI18n();

  const periodText = t('responsibleGambling.realityCheck.form.period');
  const minutesText = t('responsibleGambling.realityCheck.minutes');

  return (
    <Box bottom="ms">
      <AText>{`${periodText}: ${period} ${minutesText}`}</AText>
    </Box>
  );
};
