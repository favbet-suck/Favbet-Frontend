import { FC } from 'react';
import { InputField } from '@namespace/forms';

type TaxComponentType = FC<{
  taxes: {
    amount?: number;
    amountTaxed?: number;
    currency?: string;
    taxRate?: string;
    tax?: number;
  };
}>;

type VoucherCodeFieldProps = {
  name: string;
  mask: string;
  taxComponent: TaxComponentType;
  taxes: {
    amount?: number;
    amountTaxed?: number;
    currency?: string;
    taxRate?: string;
    tax?: number;
  };
};
type VoucherCodeFieldComp = FC<VoucherCodeFieldProps>;

export const VoucherCodeField: VoucherCodeFieldComp = ({
  name,
  mask = '9999 9999 9999 9999',
  taxComponent: Tax,
  taxes,
  ...props
}) => {
  return (
    <>
      <InputField name={name} mask={mask} {...props} />
      <Tax taxes={taxes} />
    </>
  );
};
