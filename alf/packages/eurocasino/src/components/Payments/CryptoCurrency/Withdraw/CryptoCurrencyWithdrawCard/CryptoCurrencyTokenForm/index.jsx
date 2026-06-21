import { useCallback, useMemo, useState } from 'react';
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
  getAmountInputHint,
  PAYMENT_FORM_VIEW_TYPES,
  PAYMENT_TYPES,
  PaymentFormTypeRadio,
  shouldUseAtwLimit,
  STORE_PROPS,
  useGetPaymentMethod,
  useGetPaymentService,
  usePaymentMode,
  usePaymentsStore
} from '@namespace/payments-sw';

import styles from './index.module.css';

const { USER_TOKENS } = STORE_PROPS;
const { ADD, LIST } = PAYMENT_FORM_VIEW_TYPES;

const CryptoCurrencyTokenForm = ({
  currency,
  onWithdraw,
  isCreatingTransaction,
  onAddToken,
  isAtw,
  atwInfo
}) => {
  const { t } = useI18n();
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
  const userTokens = usePaymentsStore(USER_TOKENS);
  const { minWithdraw, maxWithdraw, symbol, fiatCurrency, tagRequired } =
    currency;
  const tokensByCurrency = userTokens.filter(
    ({ paymentTokenObject }) => paymentTokenObject?.cryptoCurrency === symbol
  );
  const getFormattedAmount = useGetFormattedAmount();
  const minWithdrawAmount = getFormattedAmount(minWithdraw);
  const maxWithdrawAmount = getFormattedAmount(maxWithdraw);

  const keyListOptions = useMemo(
    () =>
      tokensByCurrency.map(({ name: title, paymentToken }) => ({
        title,
        value: paymentToken
      })),
    [tokensByCurrency]
  );
  const isNoTokens = !keyListOptions?.length;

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
    selectedToken: tokensByCurrency?.length
      ? tokensByCurrency[0].paymentToken
      : ''
  };

  const maxWithdrawValidatorParams = shouldUseAtwLimit({
    isAtw,
    atw: atwInfo?.atw,
    maxWithdraw
  })
    ? [atwInfo?.atw, 'web.balance.withdrawal.atw.error', [atwInfo?.currency]]
    : [maxWithdrawAmount, 'balance.withdraw.form.maxAmount', [fiatCurrency]];

  const firstControls = [
    isNoTokens || formView === ADD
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
          options: keyListOptions,
          validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
          'data-role': 'wallet-select'
        }
  ];

  if (tagRequired) {
    firstControls.push(
      isNoTokens || formView === ADD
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
            userTokens: tokensByCurrency,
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
      hint: getAmountInputHint({
        isAtw,
        atwInfo,
        limits: { min: minWithdrawAmount, max: maxWithdrawAmount },
        currency: fiatCurrency,
        t
      }),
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
          parameters: maxWithdrawValidatorParams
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
      size: 'xl',
      classNames: {
        className: styles.submitButton
      }
    }
  );

  const onSubmit = useCallback(
    async (
      {
        selectedToken,
        answerToSecretQuestion,
        token,
        selectedTag,
        tag,
        ...rest
      },
      methods
    ) => {
      let tokenValue = isListView && selectedToken;
      if (!tokenValue) {
        const tokenObj = {
          crypto_currency: symbol,
          crypto_wallet: token
        };
        const { resetField } = methods;
        const onSuccessfullyAddedToken = () => resetField('token');
        const { paymentToken } = await onAddToken(
          tokenObj,
          onSuccessfullyAddedToken
        );
        tokenValue = paymentToken;
      }

      if (tokenValue) {
        const selectedTagValue = selectedTag || tag;
        const payload = {
          ...rest,
          paymentToken: tokenValue
        };
        if (isSecretAnswerRequired) {
          payload.answerToSecretQuestion = answerToSecretQuestion;
        }
        if (selectedTag || tag) {
          payload.tag = isListView ? selectedTagValue : tag;
        }
        await onWithdraw(payload, { methods });
      }
    },
    [isListView, isSecretAnswerRequired, onAddToken, onWithdraw, symbol]
  );

  return (
    <Box direction="column" className={styles.currencyForm}>
      {!isNoTokens && (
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
        onSubmit={onSubmit}
        formConfig={{ mode: 'onChange', defaultValues }}
        formProps={{ dynamicValues, isLoading: isCreatingTransaction }}
      />
    </Box>
  );
};

export default CryptoCurrencyTokenForm;
