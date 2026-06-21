import { FC } from 'react';
import { useFormContext } from 'react-hook-form';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { TAX_BY_PAYMENT_TYPE } from '../../../constants';
import {
  STORE_PROPS,
  useGetPaymentService,
  usePaymentsStore
} from '../../../store';
import { Limits } from '../../../types/paymentService';

const { ACTIVE_PAYMENT_TYPE } = STORE_PROPS;

interface TaxWithCurrencyProps {
  classNames?: { [key: string]: string };
}

export const TaxWithCurrency: FC<TaxWithCurrencyProps> = ({
  classNames = {}
}) => {
  const { t } = useI18n();
  const activePaymentType = usePaymentsStore(ACTIVE_PAYMENT_TYPE);
  const {
    [TAX_BY_PAYMENT_TYPE[
      activePaymentType as keyof typeof TAX_BY_PAYMENT_TYPE
    ]]: taxByTypeConfig = {},
    tax: commonTax = {},
    currency,
    limits = {} as Limits
  } = useGetPaymentService(activePaymentType);
  const { min, max } = limits;
  const { tax: taxByType } = taxByTypeConfig;
  const { amount: taxAmount = '' } = taxByType || commonTax;
  const { getValues } = useFormContext();
  const { amount } = getValues();

  const normalizedTaxAmount = parseFloat(taxAmount.replace(/[%]/g, ''));
  const taxAmountValue = ((normalizedTaxAmount / 100) * amount).toFixed(2);
  const feeAmount = amount >= min && amount <= max ? taxAmountValue : '0.00';
  const totalAmount =
    amount >= min && amount <= max
      ? Number((1 - normalizedTaxAmount / 100) * amount)?.toFixed(2)
      : '0.00';

  const { wrapperClassName } = classNames;

  if (!amount) {
    return null;
  }

  return (
    <Box className={wrapperClassName} direction="column">
      <AText breed="R" size="s" color="po_txt_color_3">
        {t(
          'personalOffice.balance.sw.forms.feeSW',
          taxAmount === '0%' ? ['0.00', currency] : [feeAmount, currency]
        )}
      </AText>
      <AText breed="R" size="s" color="po_txt_color_3">
        {t('personalOffice.balance.sw.withdraw.tax.totalAmount', [
          totalAmount,
          currency
        ])}
      </AText>
    </Box>
  );
};
