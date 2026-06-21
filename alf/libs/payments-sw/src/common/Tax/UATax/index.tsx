import { FC, useEffect, useRef, useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { Camelized } from 'humps';
import { debounce } from 'lodash-es';
import { z } from 'zod';
import { AText, ATextSizeProps, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { getNewTaxesSchema } from '../../../api/taxes/schemas';
import { useTaxApi } from '../../../hooks';
import {
  STORE_PROPS,
  useGetPaymentService,
  usePaymentsStore
} from '../../../store';
import { Limits } from '../../../types/paymentService';

const { ACTIVE_PAYMENT_TYPE } = STORE_PROPS;

type TaxesState = Camelized<z.infer<typeof getNewTaxesSchema>>;

interface UATaxProps {
  classNames?: { [key: string]: string };
  textSize?: ATextSizeProps;
  textColor?: string;
}

export const UATax: FC<UATaxProps> = ({
  classNames = {},
  textColor = 'po_txt_color_3',
  textSize = 'm'
}) => {
  const { t } = useI18n();
  const activePaymentType = usePaymentsStore(ACTIVE_PAYMENT_TYPE);
  const { currency, limits = {} as Limits } =
    useGetPaymentService(activePaymentType);
  const { min, max } = limits;

  const defaultTaxes = {
    noTaxable: { noTaxFee: 0, noTaxFeeRate: 0, noTaxReceived: 0, noTaxSum: 0 },
    taxable: {
      taxFee: 0,
      taxFeeRate: 0,
      taxMilitary: 0,
      taxMilitaryRate: 0,
      taxPersonal: 0,
      taxPersonalRate: 0,
      taxReceived: 0,
      taxSum: 0
    }
  };
  const [taxes, setTaxes] = useState(defaultTaxes);
  const { getValues } = useFormContext();
  const { amount } = getValues();

  const { loadTaxes } = useTaxApi(true);

  const onAmountChange = useRef(
    debounce((amountValue: number) => {
      if (amountValue >= min && amountValue <= max) {
        loadTaxes(amountValue).then((res) => {
          setTaxes((res || {}) as TaxesState);
        });
      } else {
        setTaxes(defaultTaxes);
      }
    }, 500)
  );
  useEffect(() => {
    if (onAmountChange.current) {
      onAmountChange.current(amount);
    }
  }, [amount, onAmountChange]);

  const { wrapperClassName } = classNames;

  return (
    <Box className={wrapperClassName} direction="column" gap="m">
      <Box direction="column">
        <AText color={textColor} size={textSize}>
          {t('web.newTaxInfo.title')}
        </AText>
        <AText
          data-role="no-tax-return-of-deposit"
          color={textColor}
          size={textSize}
        >
          {t('web.newTaxInfo.part1.returnDeposit', [
            taxes.noTaxable?.noTaxSum || 0,
            currency
          ])}
        </AText>
        <AText data-role="no-tax-fee" color={textColor} size={textSize}>
          {t('web.newTaxInfo.part1.fee', [
            taxes.noTaxable?.noTaxFee || 0,
            currency
          ])}
        </AText>
        <Box data-role="no-tax-amount-to-receive" direction="row" gap="xs">
          <AText color={textColor} size={textSize}>
            {t('web.newTaxInfo.part1.amountReceived')}
          </AText>
          <AText color={textColor} size={textSize} breed="B">
            {`${taxes.noTaxable?.noTaxReceived || 0} ${currency}`}
          </AText>
        </Box>
      </Box>
      <Box direction="column">
        <AText
          data-role="tax-taxable-winning"
          color={textColor}
          size={textSize}
        >
          {t('web.newTaxInfo.part2.taxableWinning', [
            taxes.taxable?.taxSum || 0,
            currency
          ])}
        </AText>
        <AText
          data-role="tax-personal-income-tax"
          color={textColor}
          size={textSize}
        >
          {t('web.newTaxInfo.part2.personalIncomeTax', [
            taxes.taxable?.taxPersonalRate || 0,
            taxes.taxable?.taxPersonal || 0,
            currency
          ])}
        </AText>
        <AText data-role="tax-military-tax" color={textColor} size={textSize}>
          {t('web.newTaxInfo.part2.militaryTax', [
            taxes.taxable?.taxMilitaryRate || 0,
            taxes.taxable?.taxMilitary || 0,
            currency
          ])}
        </AText>
        <AText data-role="tax-fee" color={textColor} size={textSize}>
          {t('web.newTaxInfo.part2.fee', [
            taxes.taxable?.taxFee || 0,
            currency
          ])}
        </AText>
        <Box data-role="tax-amount-to-receive" direction="row" gap="xs">
          <AText color={textColor} size={textSize}>
            {t('web.newTaxInfo.part2.amountReceived')}
          </AText>
          <AText color={textColor} size={textSize} breed="B">
            {`${taxes.taxable?.taxReceived || 0} ${currency}`}
          </AText>
        </Box>
      </Box>
    </Box>
  );
};
