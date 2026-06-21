import type { ReactElement } from 'react';
import { get, isNumber } from 'lodash-es';
import { AText, ATextBreedProps, ATextSizeProps } from '@alf/uikit';
import { useSiteSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useGetNumberOfDecimalPlaces } from '../../hooks/useGetNumberOfDecimalPlaces';
import { CurrencyConvertation } from './components/CurrencyConvertation';

import styles from './index.module.css';

type AmountProps = {
  amount: string | number;
  currentAmountColor?: string;
  currentAmountSize?: ATextSizeProps;
  currentAmountBreed?: ATextBreedProps;
  currentCurrencyBreed?: ATextBreedProps;
  convertedAmountColor?: string;
  convertedAmountSize?: ATextSizeProps;
  convertedAmountBreed?: ATextBreedProps;
  convertedCurrencyBreed?: ATextBreedProps;
  additionalFormatting?: boolean;
  displayOnlyConvertedAmount?: boolean;
  disabledSeparator?: boolean;
  noAdditionalStyling?: boolean;
  walletType?: number;
  iconStyle?: string;
  noFormattedAmount?: number | string;
  currencyToSymbol?: boolean;
  'data-role'?: string;
  currentAmountProps?: Record<string, unknown>;
  currentCurrencyProps?: Record<string, unknown>;
  minimumFractionDigits?: number;
  maximumFractionDigits?: number;
  haveRounding?: boolean;
  [key: string]: unknown;
};

const convertFormattedAmountToNumber = (formattedAmount: string): number => {
  const numberWithoutFormat = formattedAmount
    .replace(/\s/g, '')
    .replace(/[.,](?=[^.,]*[.,])/g, '')
    .replace(',', '.');
  return Number(numberWithoutFormat);
};

export const Amount = ({
  amount,
  currentAmountColor = 'po_txt_color_1',
  currentAmountSize = 's',
  currentAmountBreed = 'R',
  currentCurrencyBreed = 'R',
  convertedAmountColor = 'po_txt_color_3',
  convertedAmountSize = currentAmountSize,
  convertedAmountBreed = 'R',
  convertedCurrencyBreed = 'R',
  additionalFormatting = false,
  displayOnlyConvertedAmount = false,
  disabledSeparator = false,
  noAdditionalStyling = false,
  walletType = 1,
  iconStyle = '',
  noFormattedAmount,
  currencyToSymbol = false,
  'data-role': dataRole,
  currentAmountProps = {},
  currentCurrencyProps = {},
  minimumFractionDigits = 2,
  maximumFractionDigits = minimumFractionDigits,
  haveRounding,
  ...rest
}: AmountProps): ReactElement | string | number => {
  const { otherSettings } = useSiteSettings();
  const { isDisplayCurrencySymbol = false } = otherSettings;
  const convertationEnabled = get(
    otherSettings,
    'currencyConvertationInfo.enabled',
    false
  );
  const numberOfDecimalPlaces = useGetNumberOfDecimalPlaces();
  const { c } = useI18n();

  if (
    amount === '—' ||
    isNumber(amount) ||
    (noAdditionalStyling && !convertationEnabled)
  ) {
    return amount;
  }

  const currentCurrency = amount.match(/ (\b[A-Z]{3,5}\b)/)?.[1] ?? '';
  const currentAmount = amount.replace(currentCurrency, '');

  const currencyConvertationProps = {
    convertedAmountColor,
    convertedAmountSize,
    convertedAmountBreed,
    convertedCurrencyBreed,
    additionalFormatting,
    noFormattedAmount,
    currentAmount,
    currentCurrency
  };

  const formatedCurrentCurrency =
    currencyToSymbol || isDisplayCurrencySymbol
      ? c.formatCurrencySymbol(
          (currentCurrency || '')
            .split(' ')
            .filter((i) => i)
            .join('')
        )
      : currentCurrency;

  return (
    <AText className={styles.wrapper} data-role={dataRole} {...rest}>
      {!displayOnlyConvertedAmount && (
        <AText color={currentAmountColor} size={currentAmountSize}>
          {!walletType && (
            <Icon
              className={iconStyle}
              size="xs"
              name="icons/user_menu/bonuses"
            />
          )}
          <AText
            data-role={dataRole && `${dataRole}-amount`}
            {...(currentAmountBreed ? { breed: currentAmountBreed } : {})}
            size={currentAmountSize}
            {...currentAmountProps}
          >
            {additionalFormatting
              ? c.formatCurrency(
                  convertFormattedAmountToNumber(currentAmount),
                  undefined,
                  undefined,
                  minimumFractionDigits || numberOfDecimalPlaces,
                  maximumFractionDigits || numberOfDecimalPlaces,
                  haveRounding
                )
              : convertFormattedAmountToNumber(currentAmount).toFixed(
                  minimumFractionDigits || numberOfDecimalPlaces
                )}
          </AText>
          {currentCurrency && (
            <AText
              data-role={dataRole && `${dataRole}-currency`}
              {...(currentCurrencyBreed ? { breed: currentCurrencyBreed } : {})}
              size={currentAmountSize}
              {...currentCurrencyProps}
            >
              {` ${formatedCurrentCurrency} ${
                disabledSeparator || !convertationEnabled ? '' : `| `
              }`}
            </AText>
          )}
        </AText>
      )}
      {convertationEnabled && (
        <CurrencyConvertation {...currencyConvertationProps} />
      )}
    </AText>
  );
};
