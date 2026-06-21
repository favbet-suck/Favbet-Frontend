import { useMemo, useState } from 'react';
import { BonusSlider } from '@namespace/bonuses';
import { useCurrencyConvertation } from '@namespace/common';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { useUserStore } from '@namespace/user/src/store';
import { PaymentFormTypeRadio } from '../../../../common/PaymentFormTypeRadio';
import { PaymentFormWrapper } from '../../../../common/PaymentFormWrapper';
import { Tax } from '../../../../common/Tax';
import {
  PAYMENT_FORM_VIEW_TYPES,
  PAYMENT_SERVICE_IDS,
  PAYMENT_TYPES
} from '../../../../constants';
import { useInitialDepositAmount, useTokens } from '../../../../hooks';
import {
  STORE_PROPS,
  useGetPaymentService,
  usePaymentsStore
} from '../../../../store';
import { DepositPaymentForm } from '../../../../types/depositPaymentForm';
import { getInitialSelectedToken } from '../../../../utils/getInitialSelectedToken';
import { paymentSystemsComponentsMap } from '../../../Withdraw/PaymentForms/constants';

import styles from './index.module.css';

const { CHECKOUT } = PAYMENT_SERVICE_IDS;
const { LIST } = PAYMENT_FORM_VIEW_TYPES;
const { ACTIVE_PAYMENT_TYPE, USER_TOKENS, ACTIVE_SERVICE_ID } = STORE_PROPS;

type OnSubmitData = {
  amount: string;
  selectedToken?: string;
};

export const SafeChargeDepositForm: DepositPaymentForm = ({
  onDeposit,
  isCreatingTransaction,
  shouldShowAmountCurrency
}) => {
  const { t } = useI18n();
  const userId = useUserStore('id');
  const [formView, setFormView] = useState(LIST);
  const isListView = formView === LIST;
  const {
    name,
    token: serviceToken = { type: 'id' },
    preset,
    currency,
    limits,
    hasBonus,
    isNodePayments
  } = useGetPaymentService(PAYMENT_TYPES.DEPOSIT);

  const { activePaymentType, userTokens, activeServiceId } = usePaymentsStore([
    ACTIVE_PAYMENT_TYPE,
    USER_TOKENS,
    ACTIVE_SERVICE_ID
  ]);

  const isCheckout = activeServiceId
    ? CHECKOUT.includes(activeServiceId)
    : false;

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

  const { onAddToken, isFetchingCards } = useTokens(
    activePaymentType as string,
    serviceToken.type
  );

  const defaultValues = {
    amount: initialAmount,
    selectedToken: getInitialSelectedToken(userTokens)
  };

  const dynamicValues = useMemo(
    () => ({
      amount: initialAmount,
      selectedToken: getInitialSelectedToken(userTokens)
    }),
    [initialAmount, userTokens]
  );

  const walletOptions = useMemo(
    () =>
      userTokens.map((card) => ({
        title: card.name,
        value: card.paymentToken
      })),
    [userTokens]
  );

  const componentsList = [
    userTokens?.length &&
      isListView && {
        type: FORM_COMPONENTS_TYPES.SELECT,
        name: 'selectedToken',
        key: `${name}-wallet-select`,
        label: 'personalOffice.balance.sw.forms.selectCardNumber',
        placeholder:
          'personalOffice.balance.sw.forms.selectCardNumber.placeholder',
        options: walletOptions,
        validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
        classNames: {
          containerClassName: styles.inputWrapper
        },
        'data-role': 'card-select'
      },
    {
      type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
      name: 'amount',
      key: `${name}-amount-input`,
      label: 'personalOffice.balance.sw.forms.deposit.safechargeAmount',
      placeholder:
        'personalOffice.balance.sw.forms.safechargeAmount.placeholder',
      displayCurrencyConvertation: true,
      currency: shouldShowAmountCurrency ? currency : '',
      hint: t('personalOffice.balance.sw.forms.safechargeAmount.hint', [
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
        containerClassName: styles.inputWrapper,
        buttonClassName: `${styles.autoAmountButton} ${
          convertationEnabled ? styles.autoAmountConvertedButton : ''
        }`,
        hintClassName: styles.hintClassName
      },
      autoAmount: preset,
      inputType: 'text',
      disableChangeValueByScroll: true,
      // @ts-expect-error: TODO: remove once TypeScript will be added to Tax component
      taxComponent: <Tax classNames={{ wrapperClassName: styles.taxWrapper }} />
    },
    {
      type: FORM_COMPONENTS_TYPES.EXTERNAL_COMPONENT,
      children: <BonusSlider hasBonus={hasBonus} />
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'personalOffice.balance.sw.deposit.safecharge.makeDeposit',
      classNames: {
        className: `${styles.submitButton}`
      },
      enableIsValid: true
    }
  ];

  const onSubmit = async ({ amount, selectedToken }: OnSubmitData) => {
    let tokenValue = isListView && selectedToken;

    if (isCheckout) {
      onDeposit({
        paymentToken: tokenValue ? selectedToken : undefined,
        amount,
        isNodePayments
      });

      return;
    }

    if (!tokenValue) {
      const { paymentToken } = await onAddToken(String(userId));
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
      {Boolean(userTokens.length) && (
        <PaymentFormTypeRadio
          translations={{
            primaryBtnLabel:
              'personalOffice.balance.sw.forms.formTypeSelector.cards',
            secondaryBtnLabel:
              'personalOffice.balance.sw.forms.formTypeSelector.addCard'
          }}
          setFormView={setFormView}
          formView={formView}
        />
      )}
      <FormBuilder
        wrapperClassName={styles.wrapperForm}
        components={componentsList}
        componentsMap={paymentSystemsComponentsMap}
        onSubmit={onSubmit}
        formConfig={{ mode: 'onBlur', defaultValues }}
        formProps={{ isLoading: isCreatingTransaction, dynamicValues }}
      />
    </PaymentFormWrapper>
  );
};
