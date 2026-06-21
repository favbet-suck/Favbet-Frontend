import { useCallback, useMemo } from 'react';
import clsx from 'clsx';
import { BonusSlider } from '@namespace/bonuses';
import { useCurrencyConvertation } from '@namespace/common';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { PaymentFormWrapper } from '../../../../common/PaymentFormWrapper';
import { PAYMENT_TYPES } from '../../../../constants';
import { useInitialDepositAmount } from '../../../../hooks';
import { useGetPaymentService } from '../../../../store';
import { DepositPaymentForm } from '../../../../types/depositPaymentForm';
import { InfoMsg } from './InfoMsg';

import styles from './index.module.css';

type OnSubmitData = {
  amount: string;
};

export const CorvusPayDepositForm: DepositPaymentForm = ({
  onDeposit,
  isCreatingTransaction,
  shouldShowAmountCurrency
}) => {
  const { t } = useI18n();

  const {
    preset,
    currency,
    limits,
    hasBonus,
    hasInfoMessage = true,
    isNodePayments
  } = useGetPaymentService(PAYMENT_TYPES.DEPOSIT);

  const { min: minDeposit, max: maxDeposit } = limits ?? {};

  const { convertationEnabled, getConvertedAmount } = useCurrencyConvertation();
  const initialAmount = useInitialDepositAmount();

  const {
    amounts: minDepositConvertedAmount,
    currency: minDepositConvertedCurrency
  } = getConvertedAmount({
    amount: `${minDeposit}`,
    additionalFormatting: true,
    currency
  });

  const {
    amounts: maxDepositConvertedAmount,
    currency: maxDepositConvertedCurrency
  } = getConvertedAmount({
    amount: `${maxDeposit}`,
    additionalFormatting: true,
    currency
  });

  const defaultValues = {
    amount: initialAmount
  };

  const dynamicValues = useMemo(
    () => ({
      amount: initialAmount
    }),
    [initialAmount]
  );

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
      name: 'amount',
      label: 'personalOffice.balance.sw.forms.cardAmount',
      placeholder: 'personalOffice.balance.sw.forms.cardAmount.placeholder',
      currency: shouldShowAmountCurrency ? currency : '',
      hint: t('personalOffice.balance.sw.forms.cardAmount.hint', [
        `${minDeposit} ${currency}${
          convertationEnabled
            ? ` | ${minDepositConvertedAmount} ${minDepositConvertedCurrency}`
            : ''
        }`
      ]),
      displayCurrencyConvertation: true,
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        FORM_VALIDATION_TYPES.AMOUNT,
        {
          type: FORM_VALIDATION_TYPES.MIN_VALIDATOR,
          parameters: [
            minDeposit,
            'balance.deposit.form.minAmount',
            [
              `${currency}${
                convertationEnabled
                  ? ` | ${minDepositConvertedAmount} ${minDepositConvertedCurrency}`
                  : ''
              }`
            ]
          ]
        },
        {
          type: FORM_VALIDATION_TYPES.MAX_VALIDATOR,
          parameters: [
            maxDeposit,
            'balance.deposit.form.maxAmount',
            [
              `${currency}${
                convertationEnabled
                  ? ` | ${maxDepositConvertedAmount} ${maxDepositConvertedCurrency}`
                  : ''
              }`
            ]
          ]
        }
      ],
      isOnChangeValidation: true,
      classNames: {
        containerClassName: styles.amountInputWrapper,
        buttonClassName: `${styles.autoAmountButton} ${
          convertationEnabled ? styles.autoAmountConvertedButton : ''
        }`,
        hintClassName: styles.hintClassName
      },
      autoAmount: preset,
      inputType: 'text',
      disableChangeValueByScroll: true
    },
    {
      type: FORM_COMPONENTS_TYPES.EXTERNAL_COMPONENT,
      children: <BonusSlider hasBonus={hasBonus} />
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'balance.deposit.creditCard.makeDeposit',
      enableIsValid: true,
      dirtyFields: Object.keys(defaultValues),
      defaultValues,
      classNames: {
        className: styles.submitButton
      }
    }
  ];
  const onSubmit = useCallback(
    (data: OnSubmitData) => {
      onDeposit({
        ...data,
        isNodePayments,
        version: isNodePayments ? 'v2' : undefined
      });
    },
    [onDeposit, isNodePayments]
  );

  return (
    <PaymentFormWrapper
      customInfoMessage="personalOffice.balance.sw.deposit.corvus.forms.attentionMessage"
      customFormWrapper={clsx([
        styles.customFormWrapper,
        !hasInfoMessage && styles.withoutInfoMessage
      ])}
    >
      {hasInfoMessage && <InfoMsg />}

      <FormBuilder
        wrapperClassName={styles.wrapperForm}
        components={componentsList}
        onSubmit={onSubmit}
        formConfig={{ mode: 'onBlur', defaultValues }}
        formProps={{ isLoading: isCreatingTransaction, dynamicValues }}
      />
    </PaymentFormWrapper>
  );
};
