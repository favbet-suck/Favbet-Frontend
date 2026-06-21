import { useMemo, useState } from 'react';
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
import {
  CPF_NUMBER,
  PAYMENT_FORM_VIEW_TYPES,
  PAYMENT_TOKEN_TYPES,
  PAYMENT_TYPES,
  pixKeyTypes
} from '../../../../constants';
import { useInitialDepositAmount, useTokens } from '../../../../hooks';
import {
  STORE_PROPS,
  useGetPaymentService,
  usePaymentsStore
} from '../../../../store';
import { DepositPaymentForm } from '../../../../types/depositPaymentForm';

import styles from './index.module.css';

type OnSubmitData = {
  amount: string;
  pixKeyType: string;
  cpfNumber: string;
  token: string;
  selectedToken: string;
};

const { ACTIVE_PAYMENT_TYPE, USER_TOKENS } = STORE_PROPS;

export const RixusDepositForm: DepositPaymentForm = ({
  onDeposit,
  isCreatingTransaction,
  shouldShowAmountCurrency
}) => {
  const { t } = useI18n();
  const { LIST } = PAYMENT_FORM_VIEW_TYPES;
  const [formView, setFormView] = useState(LIST);
  const isListView = formView === LIST;
  const { name, preset, currency, limits, hasBonus } = useGetPaymentService(
    PAYMENT_TYPES.DEPOSIT
  );
  const { activePaymentType, userTokens = [] } = usePaymentsStore([
    ACTIVE_PAYMENT_TYPE,
    USER_TOKENS
  ]); // TODO: remove types once typescript will be added to store
  const { min: minDeposit, max: maxDeposit } = limits ?? {};

  const { convertationEnabled, getConvertedAmount } = useCurrencyConvertation();
  const { isFetchingCards, onAddToken } = useTokens(
    activePaymentType as string,
    PAYMENT_TOKEN_TYPES.TOKEN_OBJECT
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

  const defaultValues = {
    amount: initialAmount,
    selectedToken: userTokens?.length ? userTokens[0].paymentToken : '',
    token: '',
    cpfNumber:
      userTokens[0]?.paymentTokenObject &&
      'cpfNumber' in userTokens[0].paymentTokenObject
        ? userTokens[0].paymentTokenObject.cpfNumber
        : ''
  };
  const isNoTokens = !userTokens?.length;

  const keyListOptions = useMemo(
    () =>
      userTokens.map((card) => ({
        title: card.name,
        value: card.paymentToken
      })),
    [userTokens]
  );

  const pixKeyTypeOptions = pixKeyTypes.map((key) => ({
    title: key,
    value: key
  }));

  const firstControls =
    isNoTokens || !isListView
      ? [
          {
            type: FORM_COMPONENTS_TYPES.SELECT,
            name: 'pixKeyType',
            key: `${name}-pixKeyType-input`,
            label: 'web_balance_pix_key_type',
            placeholder: 'web_balance_choose_pix_key_type',
            options: pixKeyTypeOptions,
            validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
            clearAfterChange: {
              token: ''
            },
            classNames: {
              containerClassName: styles.fieldsWrapper
            }
          },
          {
            type: FORM_COMPONENTS_TYPES.PIX_KEY_FIELD,
            name: 'token',
            dependsOnName: 'pixKeyType',
            key: `${name}-token-input`,
            label: 'personalOffice.balance.sw.forms.rixus.wallet',
            placeholder:
              'personalOffice.balance.sw.forms.rixus.wallet.placeholder',
            validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
            classNames: {
              wrapperClassName: styles.amountInputWrapper,
              containerClassName: styles.fieldsWrapper
            }
          }
        ]
      : [
          {
            type: FORM_COMPONENTS_TYPES.SELECT,
            name: 'selectedToken',
            key: `${name}-token-input`,
            label: 'personalOffice.balance.sw.forms.select.rixus.wallet',
            options: keyListOptions,
            validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
            classNames: {
              containerClassName: styles.fieldsWrapper
            }
          }
        ];

  const componentsList = [
    ...firstControls,
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      label: 'personalOffice.balance.sw.deposit.forms.rixus.cpfn',
      name: 'cpfNumber',
      placeholder: '758.523.219-32',
      mask: '999.999.999-99',
      disabled: !isNoTokens,
      validationTypes: isNoTokens
        ? [
            FORM_VALIDATION_TYPES.REQUIRED,
            {
              type: FORM_VALIDATION_TYPES.REGEXP_VALIDATOR,
              parameters: [
                /^[\d]{3}\.[\d]{3}\.[\d]{3}-[\d]{2}$/,
                'balance.deposit.form.cpfn.error'
              ]
            }
          ]
        : [],
      classNames: {
        wrapperClassName: styles.amountInputWrapper
      }
    },
    {
      type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
      name: 'amount',
      key: `${name}-amount-input`,
      label: 'personalOffice.balance.sw.forms.deposit.pixAmount',
      placeholder: 'personalOffice.balance.sw.forms.emailAmount.placeholder',
      currency: shouldShowAmountCurrency ? currency : '',
      displayCurrencyConvertation: true,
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
      },
      enableIsValid: true,
      enableIsDirty: true,
      dirtyFields: Object.keys(defaultValues),
      defaultValues
    }
  ];

  const onSubmit = async ({
    pixKeyType,
    token,
    cpfNumber,
    selectedToken,
    amount
  }: OnSubmitData) => {
    let tokenValue = isListView && selectedToken;
    if (!tokenValue) {
      const pixKey =
        pixKeyType === CPF_NUMBER ? token.replace(/\D/g, '') : token;
      const tokenObj = {
        pix_key_type: pixKeyType,
        pix_key: pixKey,
        cpf_number: cpfNumber.replace(/\D/g, '')
      };
      const { paymentToken } = await onAddToken(tokenObj);
      tokenValue = paymentToken as string;
    }

    if (tokenValue) {
      onDeposit({
        paymentToken: tokenValue,
        amount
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
