import { useCallback, useState } from 'react';
import { useOtherSettings } from '@namespace/cms';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { Icon } from '@namespace/icons2';
import {
  CURRENCY_TYPE,
  STORE_PROPS,
  usePaymentsStore
} from '@namespace/payments-sw';
import { CurrencySelect } from '../../../common/CurrencySelect';
import {
  useBuyCrypto,
  useCryptoCurrencyOptions,
  useResetOnRampLimits
} from '../../../hooks';
import { useBuyCryptoLogOptimove } from '../../../hooks/useBuyCryptoLogOptimove';
import {
  localFormComponentsTypes,
  RAMP_FORM_COMPONENTS_TYPES
} from '../../constants';
import { DepositBonusSelector } from '../../DepositForm/components/DepositBonusSelector';

import styles from './index.module.css';

const DEFAULT_CRYPTO_CURRENCY = 'BTC';
const DEFAULT_PROVIDER_ID = 'moonpay';
const DEFAULT_FIAT_CURRENCY = 'USD';

export const BuyCryptoForm = () => {
  useResetOnRampLimits();
  const cryptoLimits = usePaymentsStore(STORE_PROPS.CRYPTO_LIMITS);
  const isAllProvidersNotSupported = cryptoLimits && !cryptoLimits.rates.length;
  const { buyCrypto } = useBuyCrypto();
  const { setActiveBonus } = useBuyCryptoLogOptimove();
  const currencyFieldName = 'fiatCurrency';
  const cryptoCurrencyFieldName = 'cryptoCurrency';
  const currencyAmountFieldName = 'fiatAmount';
  const providerFieldName = 'providerId';
  const defaultValues = {
    [currencyFieldName]: DEFAULT_FIAT_CURRENCY,
    [currencyAmountFieldName]: '',
    [cryptoCurrencyFieldName]: DEFAULT_CRYPTO_CURRENCY,
    [providerFieldName]: DEFAULT_PROVIDER_ID
  };

  const [selectedCrypto, setSelectedCrypto] = useState(DEFAULT_CRYPTO_CURRENCY);

  const { payments = {} } = useOtherSettings();
  const { isWithdrawalWithCentsAllowed: allowDecimal = false } = payments;

  const cryptoCurrencyOptions = useCryptoCurrencyOptions();
  const [isLoading, setIsLoading] = useState(false);

  const [isProviderSupported, setIsProviderSupported] = useState(true);

  const componentsList = [
    {
      type: RAMP_FORM_COMPONENTS_TYPES.RAMP_AMOUNT,
      name: 'fiatAmount',
      label: 'web.onramp.input.amount_in_fiat.label',
      placeholder: '0',
      autoComplete: 'off',
      currencyComponent: CurrencySelect,
      currencyProps: {
        currencyComponentName: CURRENCY_TYPE.FIAT
      },
      setLoader: setIsLoading,
      currencyFieldName,
      cryptoCurrencyFieldName,
      currencyAmountFieldName,
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        {
          type: FORM_VALIDATION_TYPES.AMOUNT,
          parameters: [!allowDecimal]
        }
      ],
      classNames: {
        wrapperClassName: styles.amountContainer,
        inputClassName: styles.amountInput,
        hintClassName: styles.amountHint
      },
      isOnChangeValidation: true,
      inputType: 'text',
      disableChangeValueByScroll: true,
      withCents: true
    },
    {
      type: FORM_COMPONENTS_TYPES.SELECT,
      name: 'cryptoCurrency',
      label: 'web.onramp.dropdown.crypto.label',
      options: cryptoCurrencyOptions,
      onChange: setSelectedCrypto,
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED]
    },
    {
      type: RAMP_FORM_COMPONENTS_TYPES.PROVIDER_SELECT,
      name: providerFieldName,
      label: 'web.onramp.dropdown.provider.label',
      onSelectedProviderStateChange: setIsProviderSupported,
      providerFieldName,
      defaultValues,
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED]
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'web.onramp.button.buycrypto.label',
      disabled: isLoading || isAllProvidersNotSupported || !isProviderSupported,
      processingElement: (
        <Icon
          size="s"
          className={styles.processingIcon}
          name="icons/general/state/loader"
        />
      ),
      classNames: {
        className: styles.submitButton,
        contentClass: styles.submitButtonContent
      }
    },
    {
      type: RAMP_FORM_COMPONENTS_TYPES.DISCLAIMER,
      text: 'web.onramp.notification.disclaimer'
    }
  ];

  const handleBuyCrypto = useCallback(
    ({ fiatCurrency, cryptoCurrency, providerId, fiatAmount }) => {
      const payload = {
        amount: fiatAmount,
        cryptoCurrency,
        fiatCurrency,
        providerId
      };
      buyCrypto(payload);
    },
    [buyCrypto]
  );

  return (
    <>
      <FormBuilder
        wrapperClassName={styles.formContainer}
        componentsMap={localFormComponentsTypes}
        components={componentsList}
        onSubmit={handleBuyCrypto}
        formConfig={{ mode: 'onChange', defaultValues }}
        formProps={{ isLoading }}
      />
      <DepositBonusSelector
        onChange={setActiveBonus}
        selectedDepositCurrency={selectedCrypto}
      />
    </>
  );
};
