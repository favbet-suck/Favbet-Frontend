import { useContext, useMemo, useState } from 'react';
import { BonusSlider } from '@namespace/bonuses';
import { PageContext } from '@namespace/cms';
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
import { Tax } from '../../../../common/Tax';
import { PAYMENT_FORM_VIEW_TYPES, PAYMENT_TYPES } from '../../../../constants';
import { useTokens } from '../../../../hooks';
import {
  STORE_PROPS,
  useGetPaymentService,
  usePaymentsStore
} from '../../../../store';
import { DepositPaymentForm } from '../../../../types/depositPaymentForm';
import { InfoMsg } from './InfoMsg';
import { TaxComponentTitle } from './TaxComponentTitle';

import styles from './index.module.css';

type Token = {
  code: string;
  number: string;
};

type OnSubmitData = {
  amount: string;
  token?: Token;
  selectedToken?: string;
};

const { ACTIVE_PAYMENT_TYPE, USER_TOKENS } = STORE_PROPS;

export const AirCashDepositForm: DepositPaymentForm = ({
  onDeposit,
  isCreatingTransaction,
  shouldShowAmountCurrency
}) => {
  const { ADD, LIST } = PAYMENT_FORM_VIEW_TYPES;
  useReferenceState();
  const { t } = useI18n();
  const [formView, setFormView] = useState(LIST);
  const isListView = formView === LIST;
  const { activePaymentType, userTokens = [] } = usePaymentsStore([
    ACTIVE_PAYMENT_TYPE,
    USER_TOKENS
  ]);
  const {
    preset,
    lastDepositAmount: defaultServiceValue = '',
    currency,
    token: serviceToken = { type: 'phone' },
    options,
    limits,
    hasBonus,
    hasInfoMessage = true,
    withoutToken = false
  } = useGetPaymentService(PAYMENT_TYPES.DEPOSIT);
  const { affLinkList: links = [] } = options ?? {};
  const { onAddToken, isFetchingCards } = useTokens(
    activePaymentType as string,
    serviceToken.type
  );

  const { page } = useContext(PageContext) as {
    page: { pageConfig: { taxComponent: string } };
  }; // TODO: remove types once TS will be added to PageContext
  const hasTaxComponent = Boolean(page?.pageConfig?.taxComponent);

  const countryId = useUserStore('countryId');

  const phoneCodes = useReferenceStore('phoneCodes');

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

  const {
    amounts: maxDepositConvertedAmount,
    currency: maxDepositConvertedCurrency
  } = getConvertedAmount({
    amount: `${maxDeposit}`,
    additionalFormatting: true,
    currency
  });

  const defaultValues = withoutToken
    ? {
        amount: defaultServiceValue
      }
    : {
        selectedToken: userTokens?.length ? userTokens[0].paymentToken : '',
        amount: defaultServiceValue,
        token: { code: '', number: '' }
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

  const tokenControl =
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
          validateAsObject: true,
          classNames: {
            containerClassName: styles.fieldsWrapper
          }
        }
      : {
          type: FORM_COMPONENTS_TYPES.SELECT,
          name: 'selectedToken',
          label: 'personalOffice.balance.sw.forms.selectPhoneNumber',
          options: cardListOptions,
          validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
          classNames: {
            containerClassName: styles.fieldsWrapper
          },
          'data-role': 'wallet-select'
        };

  const firstControl = withoutToken ? {} : tokenControl;

  const componentsList = [
    firstControl,
    {
      type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
      name: 'amount',
      label: 'personalOffice.balance.sw.forms.cardAmount',
      placeholder: 'personalOffice.balance.sw.forms.cardAmount.placeholder',
      displayCurrencyConvertation: true,
      currency: shouldShowAmountCurrency ? currency : '',
      hint: t('personalOffice.balance.sw.forms.cardAmount.hint', [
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
      disableChangeValueByScroll: true,
      taxComponent: hasTaxComponent ? (
        <div className={styles.taxWrapper}>
          <TaxComponentTitle />
          {/* @ts-expect-error: TODO: remove once typescript will be added to Tax conponent */}
          <Tax classNames={{ wrapperClassName: styles.taxAmounts }} />
        </div>
      ) : undefined
    },
    {
      type: FORM_COMPONENTS_TYPES.LINK_GROUP,
      links,
      className: styles.fieldsWrapper
    },
    {
      type: FORM_COMPONENTS_TYPES.EXTERNAL_COMPONENT,
      children: <BonusSlider hasBonus={hasBonus} />
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'balance.deposit.creditCard.makeDeposit',
      enableIsValid: true,
      enableIsDirty: true,
      dirtyFields: Object.keys(defaultValues),
      defaultValues,
      classNames: {
        className: styles.submitButton
      }
    }
  ];

  const onSubmit = async ({ amount, token, selectedToken }: OnSubmitData) => {
    if (!withoutToken) {
      let tokenValue = isListView && selectedToken;
      if (!tokenValue) {
        const { code, number } = token ?? ({} as Token);

        const { paymentToken } = await onAddToken(code + number);
        tokenValue = paymentToken;
      }
      if (tokenValue) {
        onDeposit({
          paymentToken: tokenValue,
          amount
        });
      }
    } else {
      onDeposit({
        amount,
        isNodePayments: true
      });
    }
  };

  return (
    <PaymentFormWrapper
      customInfoComp={InfoMsg}
      hasInfoMessage={hasInfoMessage}
      isLoading={isFetchingCards}
      customServiceWrapper={styles.customServiceWrapper}
    >
      {!withoutToken && !!userTokens.length && (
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
        wrapperClassName={
          withoutToken ? styles.wrapperFormWithoutToken : styles.wrapperForm
        }
        components={componentsList}
        onSubmit={onSubmit}
        formConfig={{ mode: 'onBlur', defaultValues }}
        formProps={{ isLoading: isCreatingTransaction }}
      />
    </PaymentFormWrapper>
  );
};
