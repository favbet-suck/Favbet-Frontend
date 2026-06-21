import { AText, Box } from '@alf/uikit';
import { Amount } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { getLimitPeriod } from '@namespace/responsible-gambling';

import styles from './index.module.css';

export const ConfirmationDates = ({ type, currency, limitData }) => {
  const { t } = useI18n();

  const { amount, period } = limitData;

  return (
    <Box direction="column" className={styles.container}>
      <Box align="center" gap="xs">
        <AText color="po_txt_color_3">
          {t(`responsibleGambling.limits.${type}.confirmDialog.amount`)}
        </AText>
        <Amount
          amount={`${amount} ${currency}`}
          currentAmountSize="m"
          convertedAmountSize="m"
          currentAmountBreed="B"
          currentCurrencyBreed="B"
          additionalFormatting={true}
        />
      </Box>
      <Box align="center" gap="xs">
        <AText color="po_txt_color_3">
          {t(`responsibleGambling.limits.${type}.confirmDialog.period`)}
        </AText>
        <AText breed="B" color="po_txt_color_1">
          {t(
            `responsibleGambling.limits.${type}.confirmDialog.period.${getLimitPeriod(
              period
            )}`
          )}
        </AText>
      </Box>
    </Box>
  );
};
