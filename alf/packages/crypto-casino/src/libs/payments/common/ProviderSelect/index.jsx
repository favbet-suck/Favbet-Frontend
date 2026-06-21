import { useEffect } from 'react';
import { isBoolean } from 'lodash-es';
import { SelectField } from '@namespace/forms';
import { useProviderOptions } from '../../hooks';

import styles from './index.module.css';

export const ProviderSelect = ({
  defaultValues,
  providerFieldName,
  currencyFieldName,
  selectedCurrency,
  setCryptoAmount,
  onSelectedProviderStateChange = () => {},
  ...props
}) => {
  const { selectOptions, isSelectedProviderSupported, cryptoAmount } =
    useProviderOptions(providerFieldName, currencyFieldName, selectedCurrency);

  useEffect(() => {
    if (setCryptoAmount) {
      setCryptoAmount(cryptoAmount);
    }
  }, [cryptoAmount, setCryptoAmount]);

  useEffect(() => {
    if (isBoolean(isSelectedProviderSupported)) {
      onSelectedProviderStateChange(isSelectedProviderSupported);
    }
  }, [isSelectedProviderSupported, onSelectedProviderStateChange]);

  return (
    <SelectField
      additionSelectStyles={{
        triggerContentTitleClass: styles.triggerContentTitle
      }}
      options={selectOptions}
      {...props}
    />
  );
};
