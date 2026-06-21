import { useMemo } from 'react';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { BonusSlider } from '@namespace/bonuses';
import { useOtherSettings } from '@namespace/cms';
import { useGetCurrencySymbol } from '@namespace/common';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { PaymentFormWrapper } from '../../../../common/PaymentFormWrapper';
import { PAYMENT_TYPES } from '../../../../constants';
import { useApplePaySession, useLastDepositAmount } from '../../../../hooks';
import { STORE_PROPS, usePaymentsStore } from '../../../../store';
import { useGetPaymentMethod } from '../../../../store/selectors/useGetPaymentMethod';
import { DepositPaymentForm } from '../../../../types/depositPaymentForm';

import styles from './index.module.css';

type OnSubmitData = {
  amount: string;
};

// The deposit-apple-pay bucket does not have a native Apple Pay sid;
// this should be extended once such sid is added.
const isApplePayDirect = false;

const { ACTIVE_PAYMENT_METHOD_ID, RECOMMENDED_DEPOSIT_AMOUNT } = STORE_PROPS;

export const ApplePay: DepositPaymentForm = ({
  onDeposit,
  isCreatingTransaction,
  shouldShowAmountCurrency
}) => {
  const { t } = useI18n();

  const { activePaymentMethodId, recommendedDepositAmount } = usePaymentsStore([
    ACTIVE_PAYMENT_METHOD_ID,
    RECOMMENDED_DEPOSIT_AMOUNT
  ]);

  const { applePayMerchantName } = useOtherSettings();
  const initAppleSession = useApplePaySession({ label: applePayMerchantName });

  const logAmplitude = useLogAmplitude();

  const { preset, currency, limits, hasBonus } = useGetPaymentMethod(
    PAYMENT_TYPES.DEPOSIT
  );

  const getCurrencySymbol = useGetCurrencySymbol();
  const currencySymbol = getCurrencySymbol(currency);
  const { min: minDeposit, max: maxDeposit } = limits ?? {};
  const { lastDepositAmount = '' } = useLastDepositAmount();

  const defaultDepositAmount = recommendedDepositAmount ?? lastDepositAmount;
  const defaultValues = {
    amount: defaultDepositAmount
  };

  const dynamicValues = useMemo(
    () => ({
      amount: defaultDepositAmount
    }),
    [defaultDepositAmount]
  );

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
      name: 'amount',
      label: 'personalOffice.balance.sw.forms.cardAmount',
      placeholder: t('web.balance.deposit.limits.placeholder', [
        minDeposit,
        maxDeposit,
        currencySymbol
      ]),
      currency: shouldShowAmountCurrency ? currency : '',
      hint: t('personalOffice.balance.sw.forms.cardAmount.hint', [
        minDeposit,
        currencySymbol
      ]),
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        FORM_VALIDATION_TYPES.AMOUNT,
        {
          type: FORM_VALIDATION_TYPES.MIN_VALIDATOR,
          parameters: [
            minDeposit,
            'balance.deposit.form.minAmount',
            [currencySymbol]
          ]
        },
        {
          type: FORM_VALIDATION_TYPES.MAX_VALIDATOR,
          parameters: [
            maxDeposit,
            'balance.deposit.form.maxAmount',
            [currencySymbol]
          ]
        }
      ],
      isOnChangeValidation: true,
      classNames: {
        containerClassName: styles.fieldsWrapper,
        buttonClassName: styles.autoAmountButton,
        hintClassName: styles.hintClassName
      },
      autoAmount: preset,
      inputType: 'text',
      disableChangeValueByScroll: true,
      analyticAction: LOG_ACTIONS.DEPOSIT_AMOUNT_ENTERED
    },
    {
      type: FORM_COMPONENTS_TYPES.EXTERNAL_COMPONENT,
      children: <BonusSlider hasBonus={hasBonus} />
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'balance.deposit.creditCard.makeDeposit',
      defaultValues,
      classNames: {
        className: `${styles.submitButton}`
      },
      analyticAction: LOG_ACTIONS.DEPOSIT_CLICK_DEPOSIT_BTN,
      enableIsValid: true
    }
  ];

  const onSubmit = async (data: OnSubmitData) => {
    if (activePaymentMethodId) {
      if (isApplePayDirect) {
        initAppleSession(data.amount);
      }
      initAppleSession(data.amount);

      await logAmplitude({
        actionName: LOG_ACTIONS.DEPOSIT_SUBMIT,
        attributes: {
          deposit_amount: Number(data?.amount)
        }
      });

      onDeposit({
        paymentMethodId: activePaymentMethodId,
        amount: data.amount
      });
    }
  };

  return (
    <PaymentFormWrapper hasInfoMessage={false}>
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
