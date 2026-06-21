import { useCallback, useState } from 'react';
import { Box } from '@alf/uikit';
import { useActiveBsWithdrawBonus } from '@namespace/bonuses';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder,
  useFormMethods
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { PAYMENT_TYPES, PreWagerConfirmModal } from '@namespace/payments-sw';
import { useCryptoWallets } from '@namespace/user/src/store';
import { Alert } from '../../../common/Alert';
import { CurrencySelect } from '../../../common/CurrencySelect';
import { PAYMENT_METHODS_DEFAULT_TYPE } from '../../../constants';
import { useAvailableCurrency, useWithdrawFiat } from '../../../hooks';
import { useFiatCurrenciesConfig } from '../../../hooks/useFiatCurrenciesConfig';
import { usePreWagerBonusesObserverOnWithdraw } from '../../../hooks/usePreWagerBonusesObserverOnWithdraw';
import {
  BUY_CRYPTO_FORM_COMPONENTS_TYPES,
  FIAT_METHOD_TYPE,
  localFormComponentsTypes
} from '../../constants';
import { FiatTax } from './components/FiatTax';

import styles from './index.module.css';

const getAmountValidationParameters = (
  min,
  max,
  baseBalance,
  selectedFiat,
  t
) => {
  const maxAmount = baseBalance < max ? baseBalance : max;
  const isMaxLimitedByBalance = baseBalance < max;

  return [
    false,
    min,
    t('balance.withdraw.form.minAmount', [min, selectedFiat]),
    maxAmount,
    t(
      `balance.withdraw.form.${isMaxLimitedByBalance ? 'maxAmountAvailable' : 'maxAmount'}`,
      [maxAmount, selectedFiat]
    )
  ];
};

export const WithdrawFiatForm = () => {
  const [showPreWagerModal, setShowPreWagerModal] = useState(null);
  const activeWagerBonus = useActiveBsWithdrawBonus();
  const { availableCurrency } = useAvailableCurrency(
    PAYMENT_TYPES.WITHDRAW_FIAT
  );
  const { t } = useI18n();
  const { withdrawFiat, isFetching: isLoading } = useWithdrawFiat();

  const defaultValues = {
    amount: '',
    paymentMethod: PAYMENT_METHODS_DEFAULT_TYPE,
    fiatCurrency: ''
  };

  const formMethods = useFormMethods({ defaultValues });
  const { setValue, watch } = formMethods;
  const { onSuccess } = usePreWagerBonusesObserverOnWithdraw({ formMethods });

  const selectedFiat = watch('fiatCurrency');

  const {
    limits: { min, max, paymentMethods }
  } = useFiatCurrenciesConfig(PAYMENT_TYPES.WITHDRAW_FIAT, selectedFiat) || {};

  const { baseBalance } = useCryptoWallets(selectedFiat);

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
      name: 'amount',
      key: `amount-${selectedFiat}`,
      label: 'web.withdraw.fiat.input.amount_in_fiat.title',
      placeholder: '0.00',
      autoComplete: 'off',
      currency: selectedFiat,
      taxComponent: (
        <FiatTax
          selectedFiat={selectedFiat}
          minAmount={min}
          availableFiat={baseBalance}
          hasFee={false}
        />
      ),
      currencyComponent: CurrencySelect,
      currencyProps: {
        currencyComponentName: 'fiatCurrency',
        paymentType: PAYMENT_TYPES.WITHDRAW_FIAT,
        availablePaymentsList: availableCurrency
      },
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        {
          type: FORM_VALIDATION_TYPES.AMOUNT,
          parameters: getAmountValidationParameters(
            min,
            max,
            baseBalance,
            selectedFiat,
            t
          )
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
      defaultValueOnFormatting: '0',
      handleBlur: (e) => setValue('amount', e.target.value)
    },
    {
      type: BUY_CRYPTO_FORM_COMPONENTS_TYPES.FIAT_METHODS,
      name: 'paymentMethod',
      methodType: FIAT_METHOD_TYPE.WITHDRAW,
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      paymentMethods
    }
  ];

  if (paymentMethods.length > 0) {
    componentsList.push([
      {
        type: BUY_CRYPTO_FORM_COMPONENTS_TYPES.FORM_HELP_TEXT,
        text: 'web.withdraw.notification.iq_disclaimer.line1'
      }
    ]);

    componentsList.push({
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'web.deposits.button.withdraw_with_iq.label',
      disabled: isLoading,
      classNames: {
        className: styles.submitButton
      }
    });
  }

  const handleWithdrawFiat = useCallback(
    (data) => {
      const execute = () => {
        withdrawFiat({
          ...data,
          currency: data.fiatCurrency,
          version: 'v2',
          queryParams: { type: 'withdraw', paymentType: 'fiat' },
          onSuccessWithdrawFiat: onSuccess
        });
      };
      if (activeWagerBonus) {
        setShowPreWagerModal(() => execute);
      } else {
        execute();
      }
    },
    [activeWagerBonus, withdrawFiat, onSuccess]
  );

  return (
    <Box direction="column" className={styles.formWrapper}>
      {activeWagerBonus && <Alert />}
      {showPreWagerModal && (
        <PreWagerConfirmModal
          onConfirm={showPreWagerModal}
          onClose={() => setShowPreWagerModal(null)}
        />
      )}
      <FormBuilder
        wrapperClassName={styles.formContainer}
        componentsMap={localFormComponentsTypes}
        components={componentsList}
        onSubmit={handleWithdrawFiat}
        formConfig={{ mode: 'onChange', defaultValues }}
        formMethods={formMethods}
        formProps={{ isLoading }}
      />
    </Box>
  );
};
