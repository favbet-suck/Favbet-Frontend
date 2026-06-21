import { useMemo, useState } from 'react';
import { get } from 'lodash-es';
import { isEmpty } from 'ramda';
import { Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { useGetFormattedAmount } from '@namespace/common';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import {
  PAYMENT_FORM_VIEW_TYPES,
  PAYMENT_TYPES,
  PaymentFormTypeRadio,
  useGetPaymentMethod,
  useGetPaymentService,
  useGetWithdrawalWalletList,
  usePaymentMode
} from '@namespace/payments-sw';

import styles from './index.module.css';

const CryptoCurrencyForm = ({
  currency,
  onWithdraw,
  isCreatingTransaction
}) => {
  const { t } = useI18n();
  const { ADD, LIST } = PAYMENT_FORM_VIEW_TYPES;
  const [formView, setFormView] = useState(LIST);
  const isListView = formView === LIST;
  const { isPaymentMethodMode } = usePaymentMode();
  const { secretAnswerRequired: secretAnswerRequiredFromService } =
    useGetPaymentService(PAYMENT_TYPES.WITHDRAW);
  const { secretAnswerRequired: secretAnswerRequiredFromMethod } =
    useGetPaymentMethod(PAYMENT_TYPES.WITHDRAW);
  const isSecretAnswerRequired = isPaymentMethodMode
    ? secretAnswerRequiredFromMethod
    : secretAnswerRequiredFromService;
  const { minWithdraw, maxWithdraw, symbol, fiatCurrency, tagRequired } =
    currency;
  const getFormattedAmount = useGetFormattedAmount();
  const minWithdrawAmount = getFormattedAmount(minWithdraw);
  const maxWithdrawAmount = getFormattedAmount(maxWithdraw);

  const addressList = useGetWithdrawalWalletList(symbol);
  const isWalletListEmpty = isEmpty(addressList);
  const addressListOptions = useMemo(
    () =>
      addressList.map(({ cryptoAddress }) => ({
        title: cryptoAddress,
        value: cryptoAddress
      })),
    [addressList]
  );
  const userTokens = addressList.map(({ cryptoAddress, tag }) => ({
    paymentToken: cryptoAddress,
    paymentTokenObject: { tag }
  }));

  const { payments = {} } = useOtherSettings();
  const { isWithdrawalWithCentsAllowed = false } = payments;

  const defaultValues = {
    amount: '',
    password: '',
    selectedToken: ''
  };

  if (isSecretAnswerRequired) {
    defaultValues.answerToSecretQuestion = '';
  }

  const dynamicValues = {
    selectedToken: get(addressList[0], 'cryptoAddress', '')
  };

  const firstControls = [
    isWalletListEmpty || formView === ADD
      ? {
          type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
          name: 'token',
          label: 'web.balance.withdraw.crypto.wallet',
          placeholder: 'balance.withdraw.crypto.walletNumber.placeholder',
          validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
          autoComplete: 'off'
        }
      : {
          type: FORM_COMPONENTS_TYPES.SELECT,
          name: 'selectedToken',
          label: 'balance.withdraw.crypto.walletNumber.select',
          placeholder: 'balance.withdraw.crypto.walletNumber.placeholder',
          options: addressListOptions,
          validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
          'data-role': 'wallet-select'
        }
  ];

  if (tagRequired) {
    firstControls.push(
      isWalletListEmpty || formView === ADD
        ? {
            type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
            name: 'tag',
            label: 'crypto.address.field.memo',
            placeholder: 'crypto.address.field.enter.memo',
            inputType: 'text',
            classNames: {
              wrapperClassName: styles.inputWrapper
            }
          }
        : {
            type: FORM_COMPONENTS_TYPES.TOKEN_DEPENDED_FIELD,
            name: 'selectedTag',
            label: 'crypto.address.field.memo',
            placeholder: 'crypto.address.field.enter.memo',
            inputType: 'text',
            classNames: {
              wrapperClassName: styles.inputWrapper
            },
            userTokens,
            dependsOnName: 'selectedToken',
            targetProperty: 'tag'
          }
    );
  }

  const componentsList = [
    ...firstControls,
    {
      type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
      name: 'amount',
      label: 'balance.withdraw.crypto.amount',
      placeholder: 'balance.withdraw.crypto.amount.placeholder',
      autoComplete: 'off',
      hint: t('personalOffice.balance.sw.forms.withdraw.cardAmount.hint', [
        minWithdraw,
        maxWithdraw,
        fiatCurrency
      ]),
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        {
          type: FORM_VALIDATION_TYPES.AMOUNT,
          parameters: [!isWithdrawalWithCentsAllowed]
        },
        {
          type: FORM_VALIDATION_TYPES.MIN_VALIDATOR,
          parameters: [
            minWithdrawAmount,
            'balance.withdraw.form.minAmount',
            [fiatCurrency]
          ]
        },
        {
          type: FORM_VALIDATION_TYPES.MAX_VALIDATOR,
          parameters: [
            maxWithdrawAmount,
            'balance.withdraw.form.maxAmount',
            [fiatCurrency]
          ]
        }
      ],
      classNames: {
        containerClassName: styles.inputWrapper,
        hintClassName: styles.hintClassName
      },
      isOnChangeValidation: true,
      inputType: 'text',
      disableChangeValueByScroll: true
    }
  ];

  if (isSecretAnswerRequired) {
    componentsList.push({
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'answerToSecretQuestion',
      classNames: {
        wrapperClassName: styles.inputWrapper,
        hintClassName: styles.hintClassName
      },
      label:
        'monowallet.withdraw.cryptocurrencies.securityQuestionAnswer.lable',
      placeholder:
        'monowallet.withdraw.cryptocurrencies.securityQuestionAnswer.placeholder',
      hint: t(
        'monowallet.withdraw.cryptocurrencies.securityQuestionAnswer.help'
      ),
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      inputType: 'text'
    });
  }
  componentsList.push(
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'password',
      classNames: {
        wrapperClassName: styles.inputWrapper
      },
      label: 'balance.withdraw.form.password',
      placeholder: 'balance.withdraw.form.enterAccountPassword',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      inputType: 'password',
      disableAutocompleteFieldsAbove: true,
      'data-role': 'password-input'
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'balance.deposit.creditCard.makeWithdraw',
      enableIsValid: true,
      classNames: {
        className: styles.submitButton
      }
    }
  );

  const withdraw = (
    { selectedToken, answerToSecretQuestion, token, selectedTag, tag, ...rest },
    methods
  ) => {
    const selectedTokenValue = selectedToken || token;
    const selectedTagValue = selectedTag || tag;
    const payload = {
      ...rest,
      cryptoAddress: isListView ? selectedTokenValue : token,
      convertToCryptoCurrency: symbol
    };
    if (isSecretAnswerRequired) {
      payload.answerToSecretQuestion = answerToSecretQuestion;
    }

    if (selectedTag || tag) {
      payload.tag = isListView ? selectedTagValue : tag;
    }
    onWithdraw(payload, { methods });
  };

  return (
    <Box direction="column" className={styles.currencyForm}>
      {!isWalletListEmpty && (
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
        wrapperClassName={styles.formWrapper}
        components={componentsList}
        onSubmit={withdraw}
        formConfig={{ mode: 'onChange', defaultValues }}
        formProps={{ dynamicValues, isLoading: isCreatingTransaction }}
      />
    </Box>
  );
};

export default CryptoCurrencyForm;
