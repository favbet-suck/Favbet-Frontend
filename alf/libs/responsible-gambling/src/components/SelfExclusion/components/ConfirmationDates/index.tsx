import { FC } from 'react';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { PERIODS } from '../../../../constants';
import { SelfExclusionData } from '../../types';

export const ConfirmationDates: FC<Partial<SelfExclusionData>> = ({
  period,
  activeTill,
  activeSince
}) => {
  const { t } = useI18n();

  return (
    <Box wrap={true} margin="m 0 0 0" align="end" gap="xs">
      <AText breed="R" size="m" color="po_txt_color_1">
        {t(`responsibleGambling.exclusionLimit.confirmDialog.text`)}
      </AText>
      <Box align="end" gap="xs">
        <AText breed="B" size="l" color="po_txt_color_1">
          {activeSince}
        </AText>
        {period !== PERIODS.INDEFINITE && (
          <AText breed="R" size="m" color="po_txt_color_1">
            {t(`responsibleGambling.exclusionLimit.confirmDialog.text2`)}
          </AText>
        )}
        {period !== PERIODS.INDEFINITE && (
          <AText breed="B" size="l" color="po_txt_color_1">
            {activeTill}
          </AText>
        )}
      </Box>
    </Box>
  );
};
