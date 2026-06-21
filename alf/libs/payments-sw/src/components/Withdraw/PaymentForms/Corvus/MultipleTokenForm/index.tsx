import { useMemo, useState } from 'react';
import { AText, Box, Link } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { useCurrencyConvertation } from '@namespace/common';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { PaymentFormTypeRadio } from '../../../../../common/PaymentFormTypeRadio';
import { PaymentFormWrapper } from '../../../../../common/PaymentFormWrapper';
import {
  PAYMENT_FORM_VIEW_TYPES,
  PAYMENT_TYPES
} from '../../../../../constants';
import { useTokens } from '../../../../../hooks';
import {
  STORE_PROPS,
  useGetPaymentService,
  usePaymentsStore
} from '../../../../../store';
import { FormMethods } from '../../../../../types/formMethods';
import { WithdrawPaymentForm } from '../../../../../types/withdraw';
import { createAmountFieldValidationTypes } from '../../../../../utils/createAmountFieldValidationTypes';
import { formatCurrencyWithConversion } from '../../../../../utils/formatCurrencyWithConversion';
import { getAmountInputHint, shouldUseAtwLimit } from '../../utils';

import styles from './index.module.css';

type OnSubmitData = {
  amount: string;
  password: string;
  token: string;
  selectedToken?: string;
};

const { USER_TOKENS } = STORE_PROPS;

export const MultipleTokenForm: WithdrawPaymentForm = ({
  onWithdraw,
  isCreatingTransaction,
  shouldShowAmountCurrency,
  isAtw,
  atwInfo
}) => {
  const { t } = useI18n();
  const { ADD, LIST } = PAYMENT_FORM_VIEW_TYPES;
  const [formView, setFormView] = useState(LIST);
  const isListView = formView === LIST;

  const userTokens = usePaymentsStore(USER_TOKENS);
  const {
    default: defaultServiceValue,
    currency,
    token: serviceToken,
    limits,
    contactEmail,
    isNodePayments
  } = useGetPaymentService(PAYMENT_TYPES.WITHDRAW);
  const { onAddToken, isFetchingCards } = useTokens(
    PAYMENT_TYPES.WITHDRAW,
    serviceToken?.type
  );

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

  const defaultValues = {
    selectedToken: userTokens?.length ? userTokens[0].paymentToken : '',
    amount: defaultServiceValue
  };

  const cardListOptions = useMemo(() => {
    if (userTokens?.length) {
      return userTokens.map(({ name, paymentToken }) => ({
        title: name,
        value: paymentToken
      }));
    }
    return [];
  }, [userTokens]);

  const { payments = {} } = useOtherSettings();
  const { isWithdrawalWithCentsAllowed = false } = payments;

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

  const firstControl = !userTokens?.length
    ? {
        type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
        name: 'token',
        label: 'personalOffice.balance.sw.forms.iban',
        placeholder: 'HRXXXXXXXXXXXXXXXXXXX',
        mask: 'HR9999999999999999999',
        maskChar: '',
        validationTypes: [
          FORM_VALIDATION_TYPES.IBAN_ASYNC,
          FORM_VALIDATION_TYPES.REQUIRED
        ]
      }
    : {
        type: FORM_COMPONENTS_TYPES.SELECT,
        name: 'selectedToken',
        label: 'personalOffice.balance.sw.forms.iban',
        placeholder: 'personalOffice.balance.sw.forms.iban.placeholder',
        options: cardListOptions,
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
        currency,
        limits: { min: minWithdrawHint, max: maxWithdrawHint },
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

  const onSubmit = async (data: OnSubmitData, methods: FormMethods) => {
    let tokenValue = isListView && data.selectedToken;
    if (!tokenValue) {
      const { paymentToken } = await onAddToken(data.token);
      tokenValue = paymentToken;
    }
    if (tokenValue) {
      await onWithdraw(
        {
          amount: data.amount,
          password: data.password,
          paymentToken: tokenValue,
          isNodePayments,
          version: isNodePayments ? 'v2' : undefined
        },
        { methods }
      );
    }
  };

  return (
    <PaymentFormWrapper
      haveServiceProperties={false}
      customInfoMessage="personalOffice.balance.sw.withdraw.corvus.forms.attentionMessage"
      isLoading={isFetchingCards}
    >
      {!!userTokens.length && (
        <PaymentFormTypeRadio
          translations={{
            primaryBtnLabel:
              'personalOffice.balance.sw.forms.formTypeSelector.ibanList',
            secondaryBtnLabel:
              'personalOffice.balance.sw.forms.formTypeSelector.addNewIban'
          }}
          setFormView={setFormView}
          formView={formView}
        />
      )}
      {formView === ADD ? (
        <Box padding="m" justify="center" className={styles.wrapperForm}>
          <AText align="center" breed="R" size="l" color="po_txt_color_1">
            {t('web.balance.sw.withdrawal.newIBAN')}
            &nbsp;
            {contactEmail && (
              <Link
                to={`mailto:${contactEmail}?subject=${t('web.balance.sw.withdrawal.changeIBAN.subject')}`}
                Component={LocalizedLink}
              >
                <AText breed="B" size="l" color="txt_link">
                  {contactEmail}
                </AText>
              </Link>
            )}
          </AText>
        </Box>
      ) : (
        <FormBuilder
          wrapperClassName={styles.wrapperForm}
          components={componentsList}
          onSubmit={onSubmit}
          formConfig={{ mode: 'onBlur', defaultValues }}
          formProps={{ isLoading: isCreatingTransaction }}
        />
      )}
    </PaymentFormWrapper>
  );
};
