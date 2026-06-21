import { useMemo, useState } from 'react';
import { BonusSlider } from '@namespace/bonuses';
import { useCurrencyConvertation, useReferenceState } from '@namespace/common';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { useUserStore } from '@namespace/user/src/store';
import { PaymentFormTypeRadio } from '../../../../common/PaymentFormTypeRadio';
import { PaymentFormWrapper } from '../../../../common/PaymentFormWrapper';
import { PAYMENT_FORM_VIEW_TYPES, PAYMENT_TYPES } from '../../../../constants';
import { useInitialDepositAmount, useTokens } from '../../../../hooks';
import {
  STORE_PROPS,
  useGetPaymentService,
  usePaymentsStore
} from '../../../../store';
import { DepositPaymentForm } from '../../../../types/depositPaymentForm';

import styles from './index.module.css';

type NewToken = {
  number: string;
  isoCode: string;
};

export type OnSubmitData = {
  amount: string;
  selectedToken?: string;
  token: NewToken;
};

const { ACTIVE_PAYMENT_TYPE, USER_TOKENS } = STORE_PROPS;

export const MuchBetterDepositForm: DepositPaymentForm = ({
  onDeposit,
  isCreatingTransaction,
  shouldShowAmountCurrency
}) => {
  const { ADD, LIST } = PAYMENT_FORM_VIEW_TYPES;
  const { t } = useI18n();
  const [formView, setFormView] = useState(LIST);
  const isListView = formView === LIST;
  const {
    name,
    token: serviceToken = { type: 'phone' },
    preset,
    currency,
    limits,
    hasBonus
  } = useGetPaymentService(PAYMENT_TYPES.DEPOSIT);
  const { activePaymentType, userTokens = [] } = usePaymentsStore([
    ACTIVE_PAYMENT_TYPE,
    USER_TOKENS
  ]); // TODO: remove types once typescript will be added to store
  const { min: minDeposit, max: maxDeposit } = limits ?? {};

  const { convertationEnabled, getConvertedAmount } = useCurrencyConvertation();

  const {
    amounts: minDepositConvertedAmount,
    currency: minDepositConvertedCurrency
  } = getConvertedAmount({
    amount: `${minDeposit}`,
    additionalFormatting: true,
    currency
  });
  useReferenceState();
  const {
    amounts: maxDepositConvertedAmount,
    currency: maxDepositConvertedCurrency
  } = getConvertedAmount({
    amount: `${maxDeposit}`,
    additionalFormatting: true,
    currency
  });
  const { countryId = 'UA' } = useUserStore(['countryId']);

  const { onAddToken, isFetchingCards } = useTokens(
    activePaymentType as string,
    serviceToken.type
  );
  const initialAmount = useInitialDepositAmount();

  const defaultValues = {
    amount: initialAmount,
    selectedToken: userTokens?.length ? userTokens[0].paymentToken : '',
    token: { number: '', isoCode: '' }
  };

  const phoneListOptions = useMemo(
    () =>
      userTokens.map(({ name: title, paymentToken }) => ({
        title: `+${title}`,
        value: paymentToken
      })),
    [userTokens]
  );

  const dynamicPhoneValues = useMemo(
    () => ({
      token: {
        isoCode: countryId,
        number: ''
      }
    }),
    [countryId]
  );

  const firstControl =
    !userTokens?.length || formView === ADD
      ? {
          type: FORM_COMPONENTS_TYPES.REG_PHONE,
          name: 'token',
          key: `${name}-token-input`,
          label: 'personalOffice.balance.sw.forms.phone',
          size: 'm',
          formProps: { dynamicValues: dynamicPhoneValues },
          validationTypes: [FORM_VALIDATION_TYPES.PHONE_WITH_ISO_CODE],
          classNames: {
            containerClassName: styles.fieldsWrapper
          }
        }
      : {
          type: FORM_COMPONENTS_TYPES.SELECT,
          name: 'selectedToken',
          label: 'personalOffice.balance.sw.forms.selectWallet.phone',
          placeholder:
            'personalOffice.balance.sw.forms.selectWallet.phone.placeholder',
          options: phoneListOptions,
          validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
          classNames: {
            containerClassName: styles.fieldsWrapper
          },
          'data-role': 'wallet-select'
        };

  const componentsList = [
    firstControl,
    {
      type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
      name: 'amount',
      key: `${name}-amount-input`,
      label: 'personalOffice.balance.sw.forms.deposit.phoneAmount',
      placeholder: 'personalOffice.balance.sw.forms.phoneAmount.placeholder',
      displayCurrencyConvertation: true,
      currency: shouldShowAmountCurrency ? currency : '',
      hint: t('personalOffice.balance.sw.forms.phoneAmount.hint', [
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
      value: 'personalOffice.balance.sw.deposit.phone.makeDeposit',
      enableIsValid: true,
      classNames: {
        className: styles.submitButton
      }
    }
  ];

  const onSubmit = async ({ amount, token, selectedToken }: OnSubmitData) => {
    let tokenValue = isListView && selectedToken;
    if (!tokenValue) {
      const { paymentToken } = await onAddToken(token.number);
      tokenValue = paymentToken;
    }
    if (tokenValue) {
      onDeposit(
        {
          paymentToken: tokenValue,
          amount
        },
        t('balance.deposit.form.success')
      );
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
        formProps={{
          defaultCountryCode: countryId,
          isLoading: isCreatingTransaction
        }}
        onSubmit={onSubmit}
        formConfig={{ mode: 'onBlur', defaultValues }}
      />
    </PaymentFormWrapper>
  );
};
