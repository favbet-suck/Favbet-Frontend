import { FC } from 'react';
import { AText, Box } from '@alf/uikit';
import { Amount } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { getLimitPeriod } from '../../../../utils/getLimitPeriod';
import { UserLimitPeriod } from '../../types';

interface IProps {
  type: string;
  currency: string;
  limitData: UserLimitPeriod;
}

export const ConfirmationDates: FC<IProps> = ({
  type,
  currency,
  limitData
}) => {
  const { t } = useI18n();

  const { amount, period } = limitData;

  return (
    <>
      <Box margin="m 0 0 0" align="center">
        <AText breed="R" size="m" color="po_txt_color_1">
          {t(`responsibleGambling.limits.${type}.confirmDialog.amount`)}
        </AText>
        &nbsp;
        <Amount
          amount={`${amount} ${currency}`}
          currentAmountBreed="B"
          currentAmountSize="l"
          convertedAmountBreed="B"
          additionalFormatting={true}
        />
      </Box>
      <Box margin="m 0 0 0" align="center">
        <AText breed="R" size="m" color="po_txt_color_1">
          {t(`responsibleGambling.limits.${type}.confirmDialog.period`)}
        </AText>
        &nbsp;
        <AText breed="B" size="l" color="po_txt_color_1">
          {t(
            `responsibleGambling.limits.${type}.confirmDialog.period.${getLimitPeriod(
              period
            )}`
          )}
        </AText>
      </Box>
    </>
  );
};
