import { useCallback, useState } from 'react';
import { BonusSlider } from '@namespace/bonuses';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { PAYMENT_TYPES, useGetPaymentService } from '@namespace/payments-sw';
import { useMisrDeposit } from '../../../../hooks';
import { normalizeAmountLimits } from '../../../../utils';

import styles from './index.module.css';

export const MisrDepositForm = ({ onDeposit, isCreatingTransaction }) => {
  const { t, c } = useI18n();
  const {
    currency,
    minDeposit: min,
    maxDeposit: max,
    preset,
    hasBonus = true
  } = useGetPaymentService(PAYMENT_TYPES.DEPOSIT_FIAT);

  const [depositAmount, setDepositAmount] = useState('');

  const { min: minDeposit, max: maxDeposit } = normalizeAmountLimits(min, max);
  const formattedCurrentCurrency = c.formatCurrencySymbol(currency);

  const defaultValues = {
    amount: ''
  };
  const amountPlaceholder = t('web.balance.deposit.amount.placeholder', [
    minDeposit,
    currency
  ]);

  const { onInitPaymentPage } = useMisrDeposit();
  const handleDeposit = useCallback(
    async (data) => {
      const { data: result = {} } = await onDeposit(
        {
          ...data,
          isNodePayments: true,
          version: 'v2'
        },
        '',
        false
      );
      const { sessionId } = result;
      onInitPaymentPage(sessionId);
    },
    [onDeposit, onInitPaymentPage]
  );

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
      name: 'amount',
      key: 'amount-input',
      label: 'web.balance.deposit.amount.title',
      placeholder: amountPlaceholder,
      'data-role': 'amount-input',
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        FORM_VALIDATION_TYPES.AMOUNT,
        {
          type: FORM_VALIDATION_TYPES.MIN_VALIDATOR,
          parameters: [minDeposit, 'balance.deposit.form.minAmount', [currency]]
        },
        {
          type: FORM_VALIDATION_TYPES.MAX_VALIDATOR,
          parameters: [maxDeposit, 'balance.deposit.form.maxAmount', [currency]]
        }
      ],
      autoAmount: preset,
      isOnChangeValidation: true,
      classNames: {
        labelClassName: styles.label,
        containerClassName: styles.amountInputWrapper,
        hintClassName: styles.hintClassName,
        autoAmountClassName: styles.autoAmountWrapper,
        buttonClassName: styles.autoAmountButton
      },
      inputType: 'text',
      disableChangeValueByScroll: true,
      setAmountValue: setDepositAmount
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'web.balance.button.deposit',
      ...(depositAmount >= minDeposit && {
        valueParams: [depositAmount, formattedCurrentCurrency]
      }),
      enableIsValid: true,
      defaultValues,
      classNames: {
        className: styles.submitButton
      }
    },
    {
      type: FORM_COMPONENTS_TYPES.EXTERNAL_COMPONENT,
      children: (
        <BonusSlider hasBonus={hasBonus} depositAmount={depositAmount} />
      )
    }
  ];

  return (
    <FormBuilder
      wrapperClassName={styles.wrapper}
      onSubmit={handleDeposit}
      components={componentsList}
      formConfig={{ defaultValues }}
      formProps={{ isLoading: isCreatingTransaction }}
    />
  );
};
