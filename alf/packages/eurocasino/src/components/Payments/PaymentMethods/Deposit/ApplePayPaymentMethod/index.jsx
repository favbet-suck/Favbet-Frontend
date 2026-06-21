import { useState } from 'react';
import { BonusSlider } from '@namespace/bonuses';
import { useOtherSettings } from '@namespace/cms';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { getLocalStorageValue, LOCAL_STORAGE_KEYS } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import {
  PAYMENT_TYPES,
  PaymentFormWrapper,
  STORE_PROPS,
  useApplePaySession,
  useGetPaymentMethod,
  usePaymentsStore
} from '@namespace/payments-sw';
import { roundUpLastDepositAmount } from '../../../utils';

import styles from './index.module.css';

const { ACTIVE_PAYMENT_METHOD_ID } = STORE_PROPS;

// The deposit-apple-pay bucket does not have a native Apple Pay sid;
// this should be extended once such sid is added.
const isApplePayDirect = false;

const ApplePayPaymentMethodForm = ({
  onDeposit,
  isCreatingTransaction,
  shouldShowAmountCurrency
}) => {
  const { c, t } = useI18n();
  const {
    payments = {},
    applePayMerchantName,
    globalDisable: { deposit: disabledDeposit = false } = {}
  } = useOtherSettings();
  const initAppleSession = useApplePaySession({ label: applePayMerchantName });
  const { activePaymentMethodId } = usePaymentsStore([
    ACTIVE_PAYMENT_METHOD_ID
  ]);

  const {
    preset,
    currency,
    limits = {},
    hasBonus,
    lastDepositAmount = '',
    defaultAmount
  } = useGetPaymentMethod(PAYMENT_TYPES.DEPOSIT);

  const { isRoundUpLastDepositAmount = false } = payments;

  const roundedUpLastDepositAmount = isRoundUpLastDepositAmount
    ? roundUpLastDepositAmount(lastDepositAmount)
    : lastDepositAmount;

  const amountFromBonusSelection = getLocalStorageValue(
    LOCAL_STORAGE_KEYS.BONUS_SELECTION_AMOUNT,
    null
  );

  const defaultServiceValue =
    roundedUpLastDepositAmount || amountFromBonusSelection || defaultAmount;

  const { min: minDeposit, max: maxDeposit } = limits;

  const [depositAmount, setDepositAmount] = useState('');

  const defaultValues = {
    amount: defaultServiceValue
  };

  const formattedCurrentCurrency = c.formatCurrencySymbol(currency);

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
      name: 'amount',
      label: 'personalOffice.balance.sw.forms.cardAmount',
      placeholder: t('web.balance.deposit.limits.placeholder', [
        minDeposit,
        maxDeposit,
        currency
      ]),
      size: 'm',
      align: 'center',
      currency: shouldShowAmountCurrency ? currency : '',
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
      isOnChangeValidation: true,
      classNames: {
        containerClassName: styles.amountInputWrapper,
        buttonClassName: styles.autoAmountButton,
        hintClassName: styles.hintClassName,
        hintErrorClassName: styles.hintErrorClassName,
        autoAmountClassName: styles.autoAmount,
        labelClassName: styles.labelClass
      },
      withButtons: false,
      autoAmount: preset,
      autoAmountProps: {
        buttonSize: 'm',
        intent: 'primary',
        actionType: 'color2',
        amountBreed: 'B'
      },
      inputType: 'text',
      disableChangeValueByScroll: true,
      setAmountValue: setDepositAmount
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'personalOffice.balance.sw.deposit.card.makeDeposit',
      ...(depositAmount >= minDeposit && {
        valueParams: [depositAmount, formattedCurrentCurrency]
      }),
      size: 'xl',
      actionType: 'color1',
      classNames: {
        className: `${styles.submitButton}`
      },
      disabled: disabledDeposit,
      enableIsValid: true
    },
    {
      type: FORM_COMPONENTS_TYPES.EXTERNAL_COMPONENT,
      children: (
        <BonusSlider hasBonus={hasBonus} depositAmount={depositAmount} />
      )
    }
  ];

  const onSubmit = async (data) => {
    if (activePaymentMethodId) {
      if (isApplePayDirect) {
        initAppleSession(data.amount);
      }

      // if (uaPaymentRedirectUrl) {
      //   replace(uaPaymentRedirectUrl);
      //   return;
      // }

      onDeposit({
        paymentMethodId: activePaymentMethodId,
        amount: data.amount
      });
    }
  };

  return (
    <PaymentFormWrapper
      customFormWrapper={styles.wrapper}
      hasInfoMessage={false}
      haveServiceProperties={false}
    >
      <FormBuilder
        wrapperClassName={styles.wrapperForm}
        components={componentsList}
        onSubmit={onSubmit}
        formConfig={{ mode: 'onBlur', defaultValues }}
        formProps={{ isLoading: isCreatingTransaction }}
      />
    </PaymentFormWrapper>
  );
};

export default ApplePayPaymentMethodForm;
