import { ReactElement } from 'react';
import { AText, ATextBreedProps, ATextSizeProps } from '@alf/uikit';
import { useCurrencyConvertation } from '../../../../hooks/useCurrencyConvertation';

type CurrencyConvertationProps = {
  convertedAmountColor?: string;
  convertedAmountSize?: ATextSizeProps;
  convertedAmountBreed?: ATextBreedProps;
  convertedCurrencyBreed?: ATextBreedProps;
  additionalFormatting?: boolean;
  noFormattedAmount?: number | string;
  currentAmount: string;
  currentCurrency: string | null;
};

export const CurrencyConvertation = ({
  convertedAmountColor,
  convertedAmountSize,
  convertedAmountBreed = 'R',
  convertedCurrencyBreed,
  additionalFormatting,
  noFormattedAmount,
  currentAmount,
  currentCurrency
}: CurrencyConvertationProps): ReactElement => {
  const { getConvertedAmount } = useCurrencyConvertation();
  const { amounts: convertedAmounts, currency: convertedCurrency } =
    getConvertedAmount({
      amount: currentAmount,
      additionalFormatting,
      currency: currentCurrency ?? '',
      noFormattedAmount
    });

  return (
    <AText color={convertedAmountColor} size={convertedAmountSize}>
      <AText breed={convertedAmountBreed} size={convertedAmountSize}>
        {convertedAmounts.join('/')}
      </AText>
      <AText size={convertedAmountSize} breed={convertedCurrencyBreed}>
        {` ${convertedCurrency}`}
      </AText>
    </AText>
  );
};
