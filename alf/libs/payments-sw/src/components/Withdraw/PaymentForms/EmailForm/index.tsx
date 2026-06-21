import { useMemo, useState } from 'react';
import { useOtherSettings } from '@namespace/cms';
import { useCurrencyConvertation } from '@namespace/common';
import {
  CUSTOM_MSG_ERRORS_TYPES,
  DocRequestedMsg,
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { PaymentFormTypeRadio } from '../../../../common/PaymentFormTypeRadio';
import { PaymentFormWrapper } from '../../../../common/PaymentFormWrapper';
import { Tax } from '../../../../common/Tax';
import { PAYMENT_FORM_VIEW_TYPES, PAYMENT_TYPES } from '../../../../constants';
import { useSupportMail, useTokens } from '../../../../hooks';
import {
  STORE_PROPS,
  useGetPaymentService,
  usePaymentsStore
} from '../../../../store';
import { FormMethods } from '../../../../types/formMethods';
import { WithdrawPaymentForm } from '../../../../types/withdraw';
import { createAmountFieldValidationTypes } from '../../../../utils/createAmountFieldValidationTypes';
import { createWithdrawCardListOptions } from '../../../../utils/createWithdrawCardListOptions';
import { formatCurrencyWithConversion } from '../../../../utils/formatCurrencyWithConversion';
import { getKeyByServiceId } from '../../../../utils/getKeyByServiceId';
import {
  paymentSystemsComponentsMap,
  paymentSystemsMethodsType
} from '../constants';
import { getAmountInputHint, shouldUseAtwLimit } from '../utils';

import styles from './index.module.css';

type OnSubmitData = {
  amount: string;
  password: string;
  token: string;
  selectedToken: string;
};

const { ACTIVE_SERVICE_ID, USER_TOKENS } = STORE_PROPS;

export const EmailWithdrawForm: WithdrawPaymentForm = ({
  onWithdraw,
  isCreatingTransaction,
  shouldShowAmountCurrency,
  isAtw,
  atwInfo
}) => {
  const { t } = useI18n();

  const { LIST } = PAYMENT_FORM_VIEW_TYPES;
  const [formView, setFormView] = useState(LIST);
  const isListView = formView === LIST;
  const { activeServiceId, userTokens = [] } = usePaymentsStore([
    ACTIVE_SERVICE_ID,
    USER_TOKENS
  ]);
  const {
    default: defaultServiceValue,
    token: serviceToken = { type: 'email' },
    currency,
    isAddTokenRedirectFlowDisabled,
    isTabModeEnabled,
    limits,
    isNodePayments = false,
    isWithdrawHasDocRequestedNotification
  } = useGetPaymentService(PAYMENT_TYPES.WITHDRAW);
  const { isFetchingCards, onAddToken } = useTokens(
    PAYMENT_TYPES.WITHDRAW,
    serviceToken.type
  );
  const keyByServiceId = getKeyByServiceId(activeServiceId as number);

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
    token: '',
    amount: defaultServiceValue
  };

  const cardListOptions = useMemo(
    () =>
      createWithdrawCardListOptions({
        userTokens,
        styles,
        t,
        isWithdrawHasDocRequestedNotification
      }),
    [userTokens, isWithdrawHasDocRequestedNotification, t]
  );

  const { payments = {} } = useOtherSettings();
  const { isWithdrawalWithCentsAllowed = false } = payments;
  const supportMailWithSubject = useSupportMail();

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

  const firstControl =
    (!userTokens?.length && isAddTokenRedirectFlowDisabled) || !isListView
      ? {
          type: FORM_COMPONENTS_TYPES.EMAIL_INPUT_FIELD,
          name: 'token',
          label: 'personalOffice.balance.sw.forms.email',
          placeholder: 'personalOffice.balance.sw.forms.email.placeholder',
          validationTypes: [
            FORM_VALIDATION_TYPES.REQUIRED,
            FORM_VALIDATION_TYPES.EMAIL
          ]
        }
      : {
          type: FORM_COMPONENTS_TYPES.SELECT,
          name: 'selectedToken',
          label: 'personalOffice.balance.sw.forms.selectEmail',
          placeholder:
            'personalOffice.balance.sw.forms.selectEmail.placeholder',
          options: cardListOptions,
          ...(isWithdrawHasDocRequestedNotification && {
            enableInstantFieldValidation: true,
            hasDesktopSelect: true,
            validationTypesMsgs: {
              [CUSTOM_MSG_ERRORS_TYPES.DOC_REQUESTED]: (
                <DocRequestedMsg email={supportMailWithSubject} />
              )
            },
            validationTypes: [
              {
                type: FORM_VALIDATION_TYPES.DOC_REQUESTED,
                parameters: [
                  cardListOptions,
                  CUSTOM_MSG_ERRORS_TYPES.DOC_REQUESTED
                ]
              }
            ]
          }),
          'data-role': 'wallet-select'
        };

  const componentsList = [
    firstControl,
    {
      type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
      name: 'amount',
      label: 'web.personalOffice.balance.sw.forms.withdraw.emailAmount',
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
        containerClassName: styles.inputWrapper,
        buttonClassName: styles.autoAmountButton,
        hintClassName: styles.hintClassName
      },
      inputType: 'text',
      disableChangeValueByScroll: true,
      taxComponent: (
        // @ts-expect-error: TODO: remove once TypeScript will be added to Tax component
        <Tax classNames={{ wrapperClassName: styles.inputWrapper }} />
      )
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
        wrapperClassName: styles.inputWrapper
      },
      disableAutocompleteFieldsAbove: true,
      isOnChangeValidation: true,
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
        className: styles.submitButton
      }
    }
  ];

  const onSubmit = async (
    { amount, password, selectedToken, token }: OnSubmitData,
    methods: FormMethods
  ) => {
    let tokenValue = isListView && selectedToken;
    if (!tokenValue) {
      const { paymentToken } = await onAddToken(token);
      tokenValue = paymentToken as string;
    }
    if (tokenValue) {
      await onWithdraw(
        {
          amount,
          password,
          paymentToken: tokenValue,
          isNodePayments
        },
        { methods }
      );
    }
  };

  return (
    <PaymentFormWrapper
      activePaymentName={
        paymentSystemsMethodsType[
          keyByServiceId as keyof typeof paymentSystemsMethodsType
        ] || paymentSystemsMethodsType.EMAIL_PS
      }
      hasInfoMessage={false}
      isUserCardsLoaded={!isAddTokenRedirectFlowDisabled}
      isLoading={isFetchingCards}
    >
      {isTabModeEnabled && !!userTokens.length && (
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
        componentsMap={paymentSystemsComponentsMap}
        formConfig={{ mode: 'onBlur', defaultValues }}
        formProps={{ isLoading: isCreatingTransaction }}
      />
    </PaymentFormWrapper>
  );
};
