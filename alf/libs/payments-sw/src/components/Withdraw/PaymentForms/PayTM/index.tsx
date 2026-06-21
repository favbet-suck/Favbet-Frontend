import { useMemo, useState } from 'react';
import { useOtherSettings } from '@namespace/cms';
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
import { useTokens } from '../../../../hooks';
import {
  STORE_PROPS,
  useGetPaymentService,
  usePaymentsStore
} from '../../../../store';
import { FormMethods } from '../../../../types/formMethods';
import { WithdrawPaymentForm } from '../../../../types/withdraw';
import { paymentSystemsComponentsMap } from '../constants';
import { getAmountInputHint, shouldUseAtwLimit } from '../utils';

import styles from './index.module.css';

interface OnSubmitData {
  amount: string;
  password: string;
  token: string;
  selectedToken: string;
}

const { USER_TOKENS } = STORE_PROPS;

export const PayTMWithdrawForm: WithdrawPaymentForm = ({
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
    limits
  } = useGetPaymentService(PAYMENT_TYPES.WITHDRAW);
  const { isFetchingCards, onAddToken } = useTokens(
    PAYMENT_TYPES.WITHDRAW,
    serviceToken?.type
  );

  const { min: minWithdraw, max: maxWithdraw } = limits ?? {};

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
  const maxWithdrawValidatorParams = shouldUseAtwLimit({
    isAtw,
    atw: atwInfo?.atw,
    maxWithdraw
  })
    ? [atwInfo?.atw, 'web.balance.withdrawal.atw.error', [atwInfo?.currency]]
    : [maxWithdraw, 'balance.withdraw.form.maxAmount', [currency]];

  const firstControl =
    !userTokens?.length || formView === ADD
      ? {
          type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
          name: 'token',
          label: 'personalOffice.balance.sw.forms.paytm.account',
          placeholder:
            'personalOffice.balance.sw.forms.paytm.account.placeholder',
          validationTypes: [
            FORM_VALIDATION_TYPES.NUMBER_FORMAT_VALIDATOR,
            {
              type: FORM_VALIDATION_TYPES.REGEXP_VALIDATOR,
              parameters: [
                /^[\d]{10}$/,
                'personalOffice.balance.paytm.phone.validation.error'
              ]
            },
            FORM_VALIDATION_TYPES.REQUIRED
          ]
        }
      : {
          type: FORM_COMPONENTS_TYPES.SELECT,
          name: 'selectedToken',
          label: 'personalOffice.balance.sw.forms.selectPhoneNumber',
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
      hint: getAmountInputHint({ isAtw, atwInfo, limits, currency, t }),
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        {
          type: FORM_VALIDATION_TYPES.AMOUNT,
          parameters: [!isWithdrawalWithCentsAllowed]
        },
        {
          type: FORM_VALIDATION_TYPES.MIN_VALIDATOR,
          parameters: [
            minWithdraw,
            'balance.withdraw.form.minAmount',
            [currency]
          ]
        },
        {
          type: FORM_VALIDATION_TYPES.MAX_VALIDATOR,
          parameters: maxWithdrawValidatorParams
        },
        FORM_VALIDATION_TYPES.MULTIPLE_10_VALIDATOR
      ],
      isOnChangeValidation: true,
      classNames: {
        containerClassName: styles.amountInputWrapper,
        buttonClassName: styles.autoAmountButton,
        hintClassName: styles.hintClassName
      },
      inputType: 'text',
      disableChangeValueByScroll: true,
      taxComponent: (
        // @ts-expect-error: TODO: remove once TypeScript will be added to Tax component
        <Tax classNames={{ wrapperClassName: styles.amountInputWrapper }} />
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
    const { token } = data;
    let tokenValue = isListView && data.selectedToken;
    if (!tokenValue) {
      const { paymentToken } = await onAddToken(token);
      tokenValue = paymentToken as string;
    }
    if (tokenValue) {
      await onWithdraw(
        {
          amount: data.amount,
          password: data.password,
          paymentToken: tokenValue
        },
        { methods }
      );
    }
  };

  return (
    <PaymentFormWrapper
      hasInfoMessage={false}
      isUserCardsLoaded={false}
      isLoading={isFetchingCards}
    >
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
        componentsMap={paymentSystemsComponentsMap}
        onSubmit={onSubmit}
        formConfig={{ mode: 'onChange', defaultValues }}
        formProps={{ isLoading: isCreatingTransaction }}
      />
    </PaymentFormWrapper>
  );
};
