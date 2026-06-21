import { FC, useEffect, useRef, useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { Camelized } from 'humps';
import { debounce, isString } from 'lodash-es';
import { z } from 'zod';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { getTaxesResponseSchema } from '../../../api/taxes/schemas';
import { PAYMENT_TYPES } from '../../../constants';
import { useTaxApi } from '../../../hooks';
import {
  STORE_PROPS,
  useGetPaymentService,
  usePaymentsStore
} from '../../../store';
import { Limits } from '../../../types/paymentService';

const { ACTIVE_PAYMENT_TYPE } = STORE_PROPS;

type TaxesState = Camelized<z.infer<typeof getTaxesResponseSchema>>;

interface OUGTaxProps {
  classNames?: { [key: string]: string };
}

export const OUGTax: FC<OUGTaxProps> = ({ classNames = {} }) => {
  const { t } = useI18n();
  const activePaymentType = usePaymentsStore(ACTIVE_PAYMENT_TYPE);
  const isDeposit = PAYMENT_TYPES.DEPOSIT === activePaymentType;
  const defaultTaxes = {
    currency: 'RON',
    fee: 0,
    fee2: 0,
    taxRate: 0,
    taxSum: 0,
    taxType: 0,
    total: 0
  };
  const [taxes, setTaxes] = useState(defaultTaxes);
  const { loadTaxes } = useTaxApi();
  const { limits = {} as Limits } = useGetPaymentService(activePaymentType);
  const { min, max } = limits;
  const { getValues } = useFormContext();
  const { amount } = getValues();

  const onAmountChange = useRef(
    debounce((amountValue: number | string) => {
      const formattedAmount = Number(amountValue);
      if (formattedAmount >= min && formattedAmount <= max) {
        loadTaxes(formattedAmount).then((res) => {
          setTaxes((res || {}) as TaxesState);
        });
      } else {
        setTaxes(defaultTaxes);
      }
    }, 500)
  );

  useEffect(() => {
    if (onAmountChange.current) {
      const normalizedAmount =
        isString(amount) && amount.includes(',')
          ? amount.replace(',', '.')
          : amount;
      onAmountChange.current(normalizedAmount);
    }
  }, [amount, onAmountChange]);

  const { wrapperClassName } = classNames;

  const taxRateTrslKey = isDeposit
    ? 'web.personaloffice.balance.sw.deposit.taxratetype.oug'
    : 'personaloffice.balance.sw.withdraw.taxratetype.personalincome.romanian';
  const depositTaxRate = taxes.taxRate ? `${taxes.taxRate}%` : '';
  const taxRate = isDeposit ? depositTaxRate : '3%';
  const taxSum = isDeposit ? taxes.taxSum : taxes.fee2;

  return (
    <Box className={wrapperClassName} direction="column">
      <AText breed="R" color="po_txt_color_3">
        {t(taxRateTrslKey, [taxRate, taxSum, taxes.currency])}
      </AText>
      <AText breed="R" color="po_txt_color_3">
        {activePaymentType &&
          t(
            `web.personalOffice.balance.sw.${activePaymentType}.tax.totalAmount`,
            [taxes.total, taxes.currency]
          )}
      </AText>
    </Box>
  );
};
