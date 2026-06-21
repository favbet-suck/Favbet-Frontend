import { FC } from 'react';
import { AText, Box, InfoMessage } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import {
  STORE_PROPS,
  useGetPaymentService,
  usePaymentsStore
} from '../../../store';

type TaxByVoucherProps = {
  taxes: {
    amount?: number;
    amountTaxed?: number;
    currency?: string;
    taxRate?: string;
    tax?: number;
  };
};
const { ACTIVE_PAYMENT_TYPE } = STORE_PROPS;

export const TaxByVoucher: FC<TaxByVoucherProps> = ({ taxes }) => {
  const { t } = useI18n();
  const activePaymentType = usePaymentsStore(ACTIVE_PAYMENT_TYPE);
  const { withoutToken } = useGetPaymentService(activePaymentType);

  return withoutToken ? (
    <Box gap="m" direction="column" padding="m 0">
      <InfoMessage breed="B">{t('web.balance.deposit.tax.title')}</InfoMessage>
      <Box direction="column">
        <AText breed="R" color="po_txt_color_3">
          {t('web.balance.deposit.abon.coupon.value')}
          &nbsp;
          {taxes.amount}
          &nbsp;
          {taxes.currency}
        </AText>
        <AText breed="R" color="po_txt_color_3">
          {t('web.personaloffice.balance.sw.deposit.taxratetype.oug', [
            taxes.taxRate,
            taxes.tax,
            taxes.currency
          ])}
        </AText>
        <AText breed="R" color="po_txt_color_3">
          {t(`web.personalOffice.balance.sw.deposit.tax.totalAmount`, [
            taxes.amountTaxed,
            taxes.currency
          ])}
        </AText>
      </Box>
    </Box>
  ) : null;
};
