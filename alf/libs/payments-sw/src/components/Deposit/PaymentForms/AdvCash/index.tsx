import { useMemo } from 'react';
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

import styles from './index.module.css';

type OnSubmitParams = {
  amount: string;
};

export const AdvCashDepositForm: DepositPaymentForm = ({
  onDeposit,
  isCreatingTransaction,
  shouldShowAmountCurrency
}) => {
  const { t } = useI18n();
  const { name, preset, currency, limits, hasBonus } = useGetPaymentService(
    PAYMENT_TYPES.DEPOSIT
  );
  const { min: minDeposit, max: maxDeposit } = limits ?? {};

  const { convertationEnabled, getConvertedAmount } = useCurrencyConvertation();
  const initialAmount = useInitialDepositAmount();

  const {
    amounts: minDepositConvertedAmount,
    currency: minDepositConvertedCurrency
  } = getConvertedAmount({
    amount: `${minDeposit}`,
    additionalFormatting: true
  });

  const {
    amounts: maxDepositConvertedAmount,
    currency: maxDepositConvertedCurrency
  } = getConvertedAmount({
    amount: `${maxDeposit}`,
    additionalFormatting: true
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
      key: `${name}-amount-input`,
      label: 'personalOffice.balance.sw.forms.emailAmount',
      placeholder: 'personalOffice.balance.sw.forms.emailAmount.placeholder',
      displayCurrencyConvertation: true,
      currency: shouldShowAmountCurrency ? currency : '',

      hint: t('personalOffice.balance.sw.forms.emailAmount.hint', [
        `${minDeposit} ${currency}${
          convertationEnabled
            ? ` | ${minDepositConvertedAmount} ${minDepositConvertedCurrency}`
            : ''
        }`
      ]),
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
      value: 'personalOffice.balance.sw.deposit.email.makeDeposit',
      classNames: {
        className: styles.submitButton
      }
    }
  ];

  const onSubmit = async ({ amount }: OnSubmitParams) => {
    onDeposit({
      amount
    });
  };

  return (
    <PaymentFormWrapper hasInfoMessage={false}>
      <FormBuilder
        wrapperClassName={styles.wrapperForm}
        components={componentsList}
        onSubmit={onSubmit}
        formConfig={{ mode: 'onChange', defaultValues }}
        formProps={{ isLoading: isCreatingTransaction, dynamicValues }}
      />
    </PaymentFormWrapper>
  );
};
