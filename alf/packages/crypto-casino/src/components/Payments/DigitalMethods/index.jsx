// TODO: Remove comments after fix bug according to isValid issue
import { useState } from 'react';
import { BonusSlider } from '@namespace/bonuses';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import {
  PAYMENT_TYPES,
  PaymentFormWrapper,
  STORE_PROPS,
  useGetPaymentService,
  useGetServiceProperties,
  usePaymentsStore,
  useUkrainePaymentRedirect
} from '@namespace/payments-sw';
import { useHistory } from '@namespace/router';

import styles from './index.module.css';

const DigitalMethodsForm = ({
  onDeposit,
  isCreatingTransaction,
  shouldShowAmountCurrency
}) => {
  const { t, c } = useI18n();
  const { replace } = useHistory();
  const activeServiceId = usePaymentsStore(STORE_PROPS.ACTIVE_SERVICE_ID);
  const {
    preset,
    lastDepositAmount: defaultServiceValue = 500,
    currency,
    limits = {},
    hasBonus
  } = useGetPaymentService(PAYMENT_TYPES.DEPOSIT);

  const { min: minDeposit, max: maxDeposit } = limits;

  const { amount } = useGetServiceProperties();

  const [depositAmount, setDepositAmount] = useState('');

  const defaultValues = {
    amount: defaultServiceValue
  };

  const uaPaymentRedirectUrl = useUkrainePaymentRedirect();

  const formattedCurrentCurrency = c.formatCurrencySymbol(currency);

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
      name: 'amount',
      placeholder: 'personalOffice.balance.sw.forms.cardAmount.placeholder',
      currency: shouldShowAmountCurrency ? currency : '',
      hint: t('personalOffice.balance.sw.forms.cardAmount.casinoUa.hint', [
        minDeposit,
        maxDeposit,
        amount
      ]),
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
        autoAmountClassName: styles.autoAmount
      },
      withButtons: true,
      autoAmount: preset,
      inputType: 'text',
      disableChangeValueByScroll: true,
      setAmountValue: setDepositAmount
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'personalOffice.balance.sw.deposit.card.casinoUa.makeDeposit',
      ...(depositAmount >= minDeposit && {
        valueParams: [depositAmount, formattedCurrentCurrency]
      }),
      isNextButton: true,
      size: 'xl',
      classNames: {
        className: `${styles.submitButton}`
      }
    },
    {
      type: FORM_COMPONENTS_TYPES.EXTERNAL_COMPONENT,
      children: (
        <BonusSlider hasBonus={hasBonus} depositAmount={depositAmount} />
      )
    }
  ];

  const onSubmit = async (data) => {
    if (uaPaymentRedirectUrl) {
      replace(uaPaymentRedirectUrl);
      return;
    }
    onDeposit({
      serviceId: activeServiceId,
      amount: data.amount
    });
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

export default DigitalMethodsForm;
