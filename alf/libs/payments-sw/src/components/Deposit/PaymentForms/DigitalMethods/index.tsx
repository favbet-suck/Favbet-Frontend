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
import { useHistory } from '@namespace/router';
import { PaymentFormWrapper } from '../../../../common/PaymentFormWrapper';
import { PAYMENT_SERVICE_IDS, PAYMENT_TYPES } from '../../../../constants';
import {
  useLastDepositAmount,
  useUkrainePaymentRedirect
} from '../../../../hooks';
import { useApplePaySession } from '../../../../hooks/useNativeDeposit/useApplePaySession';
import {
  STORE_PROPS,
  useGetPaymentService,
  usePaymentsStore
} from '../../../../store';
import { DepositPaymentForm } from '../../../../types/depositPaymentForm';

import styles from './index.module.css';

type OnSubmitData = {
  amount: string;
};

const { ACTIVE_SERVICE_ID, RECOMMENDED_DEPOSIT_AMOUNT } = STORE_PROPS;

export const DigitalMethodsForm: DepositPaymentForm = ({
  onDeposit,
  isCreatingTransaction,
  shouldShowAmountCurrency
}) => {
  const { t } = useI18n();
  const { replace } = useHistory();

  const { activeServiceId, recommendedDepositAmount } = usePaymentsStore([
    ACTIVE_SERVICE_ID,
    RECOMMENDED_DEPOSIT_AMOUNT
  ]);
  const isApplePayDirect = PAYMENT_SERVICE_IDS.APPLE_PAY_DIRECT.includes(
    activeServiceId as number
  );
  const logAmplitude = useLogAmplitude();
  const { applePayMerchantName } = useOtherSettings();
  const initAppleSession = useApplePaySession({ label: applePayMerchantName });

  const { payments } = useOtherSettings();
  const { globalDisable } = payments ?? {};
  const { deposit: isDepositDisabled = false } = globalDisable ?? {};

  const { preset, currency, limits, hasBonus } = useGetPaymentService(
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

  const uaPaymentRedirectUrl = useUkrainePaymentRedirect();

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
      // enableIsValid: true,
      // enableIsDirty: !(variant && isCurrencyUahAndNotVipUser),
      // dirtyFields: Object.keys(defaultValues),
      defaultValues,
      classNames: {
        className: `${styles.submitButton}`
      },
      analyticAction: LOG_ACTIONS.DEPOSIT_CLICK_DEPOSIT_BTN,
      enableIsValid: true,
      disabled: isDepositDisabled
    }
  ];

  const onSubmit = async (data: OnSubmitData) => {
    if (isApplePayDirect) {
      initAppleSession(data.amount);
    }

    await logAmplitude({
      actionName: LOG_ACTIONS.DEPOSIT_SUBMIT,
      attributes: {
        deposit_amount: Number(data?.amount),
        ...(activeServiceId && {
          service_id: activeServiceId
        })
      }
    });

    if (uaPaymentRedirectUrl) {
      replace(uaPaymentRedirectUrl);
      return;
    }

    onDeposit({
      serviceId: activeServiceId as number,
      amount: data.amount
    });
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
