import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const FiatTax = ({
  selectedFiat,
  availableFiat,
  minAmount = 0,
  hasFee = false
}) => {
  const { t } = useI18n();
  const feeAmount = 0.07;
  const amountReceive = 1.27;
  return (
    <Box gap="ms" direction="column" top="s">
      <Box direction="column" gap="s">
        <Box gap="xs">
          {minAmount > 0 && (
            <AText size="s" color="input_help_txt">
              {t('web.withdrawals.input.min.amount.hint', [minAmount])}
              &nbsp;
              {selectedFiat}
            </AText>
          )}
          <AText size="s" color="input_help_txt">
            {t('web.withdrawals.input.amount.hint.2')}
            &nbsp;
            <AText size="s" color="input_help_txt">
              {`${Number(availableFiat).toFixed(2)} ${selectedFiat} `}
            </AText>
          </AText>
        </Box>
        {hasFee && (
          <Box
            className={styles.feeSectionWrapper}
            padding="s"
            gap="xs"
            direction="column"
          >
            <Box justify="between" gap="mxs">
              <AText color="po_txt_color_1" size="s">
                {t('web.withdrawals.payment_iq.fiat_fee')}
              </AText>
              <AText color="po_txt_color_1" size="s" breed="B">
                {`${feeAmount} ${selectedFiat}`}
              </AText>
            </Box>
            <Box justify="between" gap="mxs">
              <AText color="po_txt_color_1" size="s">
                {t('web.withdrawals.payment_iq.fiat_receive')}
              </AText>
              <AText color="po_menutxt_color_2" size="s" breed="B">
                {`${amountReceive} ${selectedFiat}`}
              </AText>
            </Box>
          </Box>
        )}
      </Box>
    </Box>
  );
};
