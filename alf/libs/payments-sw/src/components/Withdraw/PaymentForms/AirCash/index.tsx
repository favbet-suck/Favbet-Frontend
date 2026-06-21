import { useMemo, useState } from 'react';
import { useOtherSettings } from '@namespace/cms';
import {
  useCurrencyConvertation,
  useReferenceState,
  useReferenceStore
} from '@namespace/common';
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
import { useTokens } from '../../../../hooks';
import {
  STORE_PROPS,
  useGetPaymentService,
  usePaymentsStore
} from '../../../../store';
import { FormMethods } from '../../../../types/formMethods';
import { WithdrawPaymentForm } from '../../../../types/withdraw';
import { createAmountFieldValidationTypes } from '../../../../utils/createAmountFieldValidationTypes';
import { formatCurrencyWithConversion } from '../../../../utils/formatCurrencyWithConversion';
import { getAmountInputHint, shouldUseAtwLimit } from '../utils';

import styles from './index.module.css';

type PhoneToken = {
  code: string;
  number: number;
};

type OnSubmitData = {
  token?: PhoneToken;
  selectedToken: string;
  amount: string;
  password: string;
};

const { USER_TOKENS } = STORE_PROPS;

export const AirCashWithdrawForm: WithdrawPaymentForm = ({
  onWithdraw,
  isCreatingTransaction,
  shouldShowAmountCurrency,
  isAtw,
  atwInfo
}) => {
  const { t } = useI18n();
  useReferenceState();
  const { ADD, LIST } = PAYMENT_FORM_VIEW_TYPES;
  const [formView, setFormView] = useState(LIST);
  const isListView = formView === LIST;
  const userTokens = usePaymentsStore(USER_TOKENS);
  const {
    default: defaultServiceValue,
    currency,
    token = { type: 'phone' },
    options,
    limits
  } = useGetPaymentService(PAYMENT_TYPES.WITHDRAW);
  const { affLinkList: links = [] } = options ?? {};
  const { onAddToken, isFetchingCards } = useTokens(
    PAYMENT_TYPES.WITHDRAW,
    token.type
  );

  const countryId = useUserStore('countryId');

  const phoneCodes = useReferenceStore('phoneCodes');

  const { min: minWithdraw, max: maxWithdraw } = limits ?? {};

  const { convertationEnabled, getConvertedAmount } = useCurrencyConvertation();

  const {
    amounts: convertedMinWithdrawAmount,
    currency: convertedMinWithdrawCurrency
  } = getConvertedAmount({
    amount: `${minWithdraw}`,
    additionalFormatting: true,
    currency
  });

  const {
    amounts: convertedMaxWithdrawAmount,
    currency: convertedMaxWithdrawCurrency
  } = getConvertedAmount({
    amount: `${maxWithdraw}`,
    additionalFormatting: true,
    currency
  });
  const minCurrencyWithConversion = formatCurrencyWithConversion({
    currency,
    convertationEnabled,
    convertedAmount: convertedMinWithdrawAmount,
    convertedCurrency: convertedMinWithdrawCurrency
  });
  const maxCurrencyWithConversion = formatCurrencyWithConversion({
    currency,
    convertationEnabled,
    convertedAmount: convertedMaxWithdrawAmount,
    convertedCurrency: convertedMaxWithdrawCurrency
  });

  const { payments = {} } = useOtherSettings();
  const { isWithdrawalWithCentsAllowed = false } = payments;

  const defaultValues = {
    selectedToken: userTokens?.length ? userTokens[0].paymentToken : '',
    amount: defaultServiceValue,
    token: { code: '', number: '' }
  };

  const minWithdrawHint = `${minWithdraw} ${minCurrencyWithConversion}`;
  const maxWithdrawHint = `${maxWithdraw} ${maxCurrencyWithConversion}`;
  const shouldUseAtwMaxLimit = shouldUseAtwLimit({
    isAtw,
    atw: atwInfo?.atw,
    maxWithdraw
  });
  const maxAmountValue = shouldUseAtwMaxLimit ? atwInfo?.atw : maxWithdraw;
  const maxAmountMessage = shouldUseAtwMaxLimit
    ? t('web.balance.withdrawal.atw.error', [atwInfo?.atw, atwInfo?.currency])
    : t('balance.withdraw.form.maxAmount', [
        maxWithdraw,
        maxCurrencyWithConversion
      ]);

  const cardListOptions = useMemo(() => {
    if (userTokens?.length) {
      return userTokens.map(({ name, paymentToken }) => ({
        title: name,
        value: paymentToken
      }));
    }
    return [];
  }, [userTokens]);

  const firstControl =
    !userTokens?.length || formView === ADD
      ? {
          type: FORM_COMPONENTS_TYPES.PHONE_FIELD,
          name: 'token',
          label: 'personalOffice.balance.sw.forms.mobileNumber',
          validationTypes: [FORM_VALIDATION_TYPES.PHONE_WITH_CODE],
          size: 's',
          defaultCountry: countryId,
          phoneCodes,
          isOnChangeValidation: true,
          validateAsObject: true
        }
      : {
          type: FORM_COMPONENTS_TYPES.SELECT,
          name: 'selectedToken',
          label: 'personalOffice.balance.sw.forms.selectCardNumber',
          placeholder:
            'personalOffice.balance.sw.forms.selectCardNumber.placeholder',
          options: cardListOptions,
          validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
          'data-role': 'wallet-select'
        };

  const componentsList = [
    firstControl,
    {
      type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
      name: 'amount',
      label: 'personalOffice.balance.sw.forms.withdraw.cardAmount',
      placeholder:
        'personalOffice.balance.sw.forms.withdraw.cardAmount.placeholder',
      currency: shouldShowAmountCurrency ? currency : '',
      hint: getAmountInputHint({
        isAtw,
        atwInfo,
        limits: { min: minWithdrawHint, max: maxWithdrawHint },
        currency,
        t
      }),
      displayCurrencyConvertation: true,
      validationTypes: createAmountFieldValidationTypes({
        isIntegers: !isWithdrawalWithCentsAllowed,
        minAmount: minWithdraw,
        minAmountMessage: t('balance.withdraw.form.minAmount', [
          minWithdraw,
          minCurrencyWithConversion
        ]),
        maxAmount: maxAmountValue,
        maxAmountMessage
      }),
      isOnChangeValidation: true,
      classNames: {
        containerClassName: styles.amountInputWrapper,
        buttonClassName: styles.autoAmountButton,
        hintClassName: styles.hintClassName
      },
      inputType: 'text',
      disableChangeValueByScroll: true
    },
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'password',
      label: 'personalOffice.balance.sw.forms.withdraw.password',
      placeholder:
        'personalOffice.balance.sw.forms.withdraw.password.placeholder',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      inputType: 'password',
      classNames: {
        wrapperClassName: styles.amountInputWrapper
      },
      isOnChangeValidation: true,
      disableAutocompleteFieldsAbove: true,
      'data-role': 'password-input'
    },
    {
      type: FORM_COMPONENTS_TYPES.LINK_GROUP,
      links
    },
    {
      type: FORM_COMPONENTS_TYPES.BONUS_NOTIFICATION
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'balance.deposit.creditCard.makeWithdraw',
      enableIsValid: true,
      enableIsDirty: true,
      dirtyFields: Object.keys(defaultValues),
      defaultValues,
      classNames: {
        className: `${styles.submitButton}`
      }
    }
  ];

  const onSubmit = async (
    { token: phone, selectedToken, amount, password }: OnSubmitData,
    methods: FormMethods
  ) => {
    const { code, number } = phone ?? ({} as PhoneToken);
    let tokenValue = isListView && selectedToken ? selectedToken : undefined;
    if (!tokenValue) {
      const { paymentToken } = await onAddToken(code + number);
      tokenValue = paymentToken;
    }
    if (tokenValue) {
      await onWithdraw(
        {
          amount,
          password,
          paymentToken: tokenValue
        },
        { methods }
      );
    }
  };

  return (
    <PaymentFormWrapper
      customInfoMessage="personalOffice.balance.sw.withdraw.airCash.forms.attentionMessage"
      isLoading={isFetchingCards}
    >
      {!!userTokens.length && (
        <PaymentFormTypeRadio
          translations={{
            primaryBtnLabel:
              'personalOffice.balance.sw.forms.formTypeSelector.mobileNumber',
            secondaryBtnLabel:
              'personalOffice.balance.sw.forms.formTypeSelector.addNewMobileNumber'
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
