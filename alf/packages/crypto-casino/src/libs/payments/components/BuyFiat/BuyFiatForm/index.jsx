import { useCallback } from 'react';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder,
  useFormMethods
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { PAYMENT_TYPES, useDeposit } from '@namespace/payments-sw';
import { CurrencySelect } from '../../../common/CurrencySelect';
import { PAYMENT_METHODS_DEFAULT_TYPE } from '../../../constants';
import { useAvailableCurrency, useFiatCurrenciesConfig } from '../../../hooks';
import { useBuyCryptoLogOptimove } from '../../../hooks/useBuyCryptoLogOptimove';
import {
  BUY_CRYPTO_FORM_COMPONENTS_TYPES,
  FIAT_METHOD_TYPE,
  localFormComponentsTypes
} from '../../constants';
import { DepositBonusSelector } from '../../DepositForm/components/DepositBonusSelector';

import styles from './index.module.css';

export const BuyFiatForm = () => {
  const { availableCurrency } = useAvailableCurrency();
  const { t } = useI18n();
  const { setActiveBonus } = useBuyCryptoLogOptimove();

  const { onDeposit, isFetching: isLoading } = useDeposit();

  const defaultValues = {
    fiatAmount: '',
    fiatCurrency: '',
    paymentMethod: PAYMENT_METHODS_DEFAULT_TYPE
  };

  const formMethods = useFormMethods({
    defaultValues
  });

  const { watch } = formMethods;
  const fiatCurrency = watch('fiatCurrency');

  const {
    limits: { min, max, paymentMethods }
  } = useFiatCurrenciesConfig(PAYMENT_TYPES.DEPOSIT_FIAT, fiatCurrency);

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
      name: 'fiatAmount',
      key: `fiatAmount-${fiatCurrency}`,
      label: 'web.deposits.fiat.input.amount_in_fiat.title',
      placeholder: '0.00',
      autoComplete: 'off',
      currencyComponent: CurrencySelect,
      currencyProps: {
        currencyComponentName: 'fiatCurrency',
        availablePaymentsList: availableCurrency,
        paymentType: PAYMENT_TYPES.DEPOSIT_FIAT
      },
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        {
          type: FORM_VALIDATION_TYPES.AMOUNT,
          parameters: [
            false,
            min,
            t('balance.deposit.form.minAmount', [min, fiatCurrency]),
            max,
            t('balance.deposit.form.maxAmount', [max, fiatCurrency])
          ]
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
      withCents: true,
      defaultValueOnFormatting: '0'
    },
    {
      type: FORM_COMPONENTS_TYPES.LOADER
    },
    {
      type: BUY_CRYPTO_FORM_COMPONENTS_TYPES.FIAT_METHODS,
      name: 'paymentMethod',
      methodType: FIAT_METHOD_TYPE.DEPOSIT,
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      paymentMethods
    }
  ];

  if (paymentMethods.length > 0) {
    componentsList.push({
      type: BUY_CRYPTO_FORM_COMPONENTS_TYPES.FORM_HELP_TEXT,
      text: 'web.deposits.notification.iq_disclaimer.line1'
    });

    componentsList.push({
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'web.deposits.button.buy_with_iq.label',
      disabled: isLoading,
      classNames: {
        className: styles.submitButton
      }
    });
  }

  const handleBuyFiat = useCallback(
    (data) => {
      onDeposit({
        ...data,
        amount: data.fiatAmount,
        currency: data.fiatCurrency,
        isNodePayments: true,
        version: 'v2',
        queryParams: { paymentType: 'fiat' }
      });
    },
    [onDeposit]
  );

  return (
    <>
      <FormBuilder
        wrapperClassName={styles.formContainer}
        componentsMap={localFormComponentsTypes}
        components={componentsList}
        onSubmit={handleBuyFiat}
        formConfig={{ mode: 'onChange', defaultValues }}
        formProps={{ isLoading }}
        formMethods={formMethods}
      />
      {paymentMethods.length > 0 ? (
        <DepositBonusSelector
          onChange={setActiveBonus}
          selectedDepositCurrency={fiatCurrency}
        />
      ) : null}
    </>
  );
};
