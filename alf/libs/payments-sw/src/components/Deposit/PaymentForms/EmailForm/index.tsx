import { useMemo, useState } from 'react';
import { LOG_ACTIONS } from '@namespace/analytics';
import { BonusSlider } from '@namespace/bonuses';
import { useCurrencyConvertation } from '@namespace/common';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { PaymentFormTypeRadio } from '../../../../common/PaymentFormTypeRadio';
import { PaymentFormWrapper } from '../../../../common/PaymentFormWrapper';
import { Tax } from '../../../../common/Tax';
import { PAYMENT_FORM_VIEW_TYPES, PAYMENT_TYPES } from '../../../../constants';
import { useInitialDepositAmount, useTokens } from '../../../../hooks';
import {
  STORE_PROPS,
  useGetPaymentService,
  usePaymentsStore
} from '../../../../store';
import { DepositPaymentForm } from '../../../../types/depositPaymentForm';
import { displayCurrencyConversion } from './utils';

import styles from './index.module.css';

export type OnSubmitData = {
  amount: string;
  token: string;
  selectedToken?: string;
};

const { ACTIVE_PAYMENT_TYPE, USER_TOKENS } = STORE_PROPS;

export const EmailDepositForm: DepositPaymentForm = ({
  onDeposit,
  isCreatingTransaction,
  shouldShowAmountCurrency
}) => {
  const { LIST } = PAYMENT_FORM_VIEW_TYPES;
  const { t } = useI18n();
  const [formView, setFormView] = useState(LIST);
  const isListView = formView === LIST;
  const {
    name,
    token: serviceToken = { type: 'email' },
    preset,
    currency,
    limits,
    hasBonus,
    isNodePayments = false
  } = useGetPaymentService(PAYMENT_TYPES.DEPOSIT);
  const safeCurrency = currency ?? '';

  const { activePaymentType, userTokens = [] } = usePaymentsStore([
    ACTIVE_PAYMENT_TYPE,
    USER_TOKENS
  ]);
  const { min: minDeposit, max: maxDeposit } = limits ?? {};

  const { convertationEnabled, getConvertedAmount } = useCurrencyConvertation();

  const { isFetchingCards, onAddToken } = useTokens(
    activePaymentType as string,
    serviceToken.type
  );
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
  const minConvertedCurrency = minDepositConvertedCurrency ?? safeCurrency;
  const maxConvertedCurrency = maxDepositConvertedCurrency ?? safeCurrency;

  const defaultValues = {
    amount: initialAmount,
    selectedToken: userTokens?.length ? userTokens[0].paymentToken : '',
    token: ''
  };

  const emailListOptions = useMemo(
    () =>
      userTokens.map(({ name: title, paymentToken }) => ({
        title,
        value: paymentToken
      })),
    [userTokens]
  );

  const firstControl =
    !userTokens?.length || !isListView
      ? {
          type: FORM_COMPONENTS_TYPES.EMAIL_INPUT_FIELD,
          name: 'token',
          key: `${name}-token-input`,
          label: 'personalOffice.balance.sw.forms.email',
          placeholder: 'personalOffice.balance.sw.forms.email.placeholder',
          validationTypes: [
            FORM_VALIDATION_TYPES.REQUIRED,
            FORM_VALIDATION_TYPES.EMAIL
          ],
          classNames: {
            containerClassName: styles.fieldsWrapper
          }
        }
      : {
          type: FORM_COMPONENTS_TYPES.SELECT,
          name: 'selectedToken',
          label: 'personalOffice.balance.sw.forms.selectEmail',
          placeholder:
            'personalOffice.balance.sw.forms.selectEmail.placeholder',
          options: emailListOptions,
          validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
          classNames: {
            containerClassName: styles.fieldsWrapper
          },
          analyticAction: LOG_ACTIONS.DEPOSIT_CHANGE_CARD,
          'data-role': 'wallet-select',
          renderContentInPortal: true
        };

  const componentsList = [
    firstControl,
    {
      type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
      name: 'amount',
      key: `${name}-amount-input`,
      label: 'web.personalOffice.balance.sw.forms.deposit.emailAmount',
      placeholder: 'personalOffice.balance.sw.forms.emailAmount.placeholder',
      displayCurrencyConvertation: true,
      currency: shouldShowAmountCurrency ? safeCurrency : '',
      hint: t('personalOffice.balance.sw.forms.emailAmount.hint', [
        `${minDeposit} ${displayCurrencyConversion({
          baseCurrency: safeCurrency,
          currency: minConvertedCurrency,
          enabled: convertationEnabled,
          amount: minDepositConvertedAmount
        })}`
      ]),
      analyticAction: LOG_ACTIONS.DEPOSIT_AMOUNT_ENTERED,
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        FORM_VALIDATION_TYPES.AMOUNT,
        {
          type: FORM_VALIDATION_TYPES.MIN_VALIDATOR,
          parameters: [
            minDeposit,
            'balance.deposit.form.minAmount',
            [
              displayCurrencyConversion({
                baseCurrency: safeCurrency,
                currency: minConvertedCurrency,
                enabled: convertationEnabled,
                amount: minDepositConvertedAmount
              })
            ]
          ]
        },
        {
          type: FORM_VALIDATION_TYPES.MAX_VALIDATOR,
          parameters: [
            maxDeposit,
            'balance.deposit.form.maxAmount',
            [
              displayCurrencyConversion({
                baseCurrency: safeCurrency,
                currency: maxConvertedCurrency,
                enabled: convertationEnabled,
                amount: maxDepositConvertedAmount
              })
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
      disableChangeValueByScroll: true,
      taxComponent: (
        // @ts-expect-error: TODO: remove once TypeScript will be added to Tax component
        <Tax classNames={{ wrapperClassName: styles.amountInputWrapper }} />
      )
    },
    {
      type: FORM_COMPONENTS_TYPES.EXTERNAL_COMPONENT,
      children: <BonusSlider hasBonus={hasBonus} />
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'personalOffice.balance.sw.deposit.email.makeDeposit',
      enableIsValid: true,
      defaultValues,
      classNames: {
        className: styles.submitButton
      },
      analyticAction: LOG_ACTIONS.DEPOSIT_CLICK_DEPOSIT_BTN
    }
  ];

  const onSubmit = async ({ token, selectedToken, amount }: OnSubmitData) => {
    let tokenValue = isListView && selectedToken;
    if (!tokenValue) {
      const { paymentToken } = await onAddToken(token);
      tokenValue = paymentToken;
    }
    if (tokenValue) {
      onDeposit({
        paymentToken: tokenValue,
        amount,
        isNodePayments
      });
    }
  };

  return (
    <PaymentFormWrapper hasInfoMessage={false} isLoading={isFetchingCards}>
      {!!userTokens.length && (
        <PaymentFormTypeRadio
          translations={{
            primaryBtnLabel:
              'personalOffice.balance.sw.forms.formTypeSelector.wallets',
            secondaryBtnLabel:
              'personalOffice.balance.sw.forms.formTypeSelector.addWallet'
          }}
          setFormView={setFormView}
          formView={formView}
        />
      )}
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
