import { useMemo, useState } from 'react';
import { Camelized } from 'humps';
import { useOtherSettings } from '@namespace/cms';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { IMPSPaymentTokenObject } from '../../../../api/tokens/types';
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

type OnSubmitData = {
  amount: string;
  password: string;
  token: string;
  firstName: string;
  lastName: string;
  ifscCode: string;
  selectedToken: string;
  selectedFirstName: string;
  selectedLastName: string;
  selectedIfscCode: string;
};

const { USER_TOKENS } = STORE_PROPS;

export const IMPSWithdrawForm: WithdrawPaymentForm = ({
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
  const isTokensAvailable = Boolean(userTokens?.length);
  const {
    default: defaultServiceValue,
    currency,
    limits
  } = useGetPaymentService(PAYMENT_TYPES.WITHDRAW);
  const { isFetchingCards, onAddToken, onUpdateToken } = useTokens(
    PAYMENT_TYPES.WITHDRAW,
    'paymentTokenObject'
  );

  const { min: minWithdraw, max: maxWithdraw } = limits ?? {};

  const defaultValues = {
    selectedToken: isTokensAvailable ? userTokens[0].paymentToken : '',
    selectedFirstName:
      isTokensAvailable &&
      userTokens[0].paymentTokenObject &&
      'firstName' in userTokens[0].paymentTokenObject
        ? userTokens[0].paymentTokenObject.firstName
        : '',
    selectedLastName:
      isTokensAvailable &&
      userTokens[0].paymentTokenObject &&
      'lastName' in userTokens[0].paymentTokenObject
        ? userTokens[0].paymentTokenObject.lastName
        : '',
    selectedIfscCode:
      isTokensAvailable &&
      userTokens[0].paymentTokenObject &&
      'ifscCode' in userTokens[0].paymentTokenObject
        ? userTokens[0].paymentTokenObject.ifscCode
        : '',
    amount: defaultServiceValue
  };

  const cardListOptions = useMemo(() => {
    if (isTokensAvailable) {
      return userTokens.map(({ name, paymentToken }) => ({
        title: name,
        value: paymentToken
      }));
    }
    return [];
  }, [isTokensAvailable, userTokens]);

  const { payments = {} } = useOtherSettings();
  const { isWithdrawalWithCentsAllowed = false } = payments;
  const maxWithdrawValidatorParams = shouldUseAtwLimit({
    isAtw,
    atw: atwInfo?.atw,
    maxWithdraw
  })
    ? [atwInfo?.atw, 'web.balance.withdrawal.atw.error', [atwInfo?.currency]]
    : [maxWithdraw, 'balance.withdraw.form.maxAmount', [currency]];

  const addFormControls = [
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'token',
      label: 'personalOffice.balance.sw.forms.account.number',
      placeholder: 'personalOffice.balance.sw.forms.account.number.placeholder',
      validationTypes: [
        FORM_VALIDATION_TYPES.NUMBER_FORMAT_VALIDATOR,
        FORM_VALIDATION_TYPES.REQUIRED
      ]
    },
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'firstName',
      label: 'balance.deposit.imps.firstName',
      placeholder: 'balance.deposit.imps.firstName.placeholder',
      classNames: {
        wrapperClassName: styles.amountInputWrapper
      },
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        FORM_VALIDATION_TYPES.CHARS_AND_ADDITIONAL_SYMBOLS_VALIDATOR
      ]
    },
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'lastName',
      label: 'balance.deposit.imps.lastName',
      placeholder: 'balance.deposit.imps.lastName.placeholder',
      classNames: {
        wrapperClassName: styles.amountInputWrapper
      },
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        FORM_VALIDATION_TYPES.CHARS_AND_ADDITIONAL_SYMBOLS_VALIDATOR
      ]
    },
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'ifscCode',
      label: 'balance.deposit.imps.ifsc',
      placeholder: 'balance.deposit.imps.ifsc.placeholder',
      classNames: {
        wrapperClassName: styles.amountInputWrapper
      },
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        FORM_VALIDATION_TYPES.IFC_CODE
      ]
    }
  ];

  const listFormControls = [
    {
      type: FORM_COMPONENTS_TYPES.SELECT,
      name: 'selectedToken',
      label: 'personalOffice.balance.sw.forms.select.account',
      options: cardListOptions,
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      'data-role': 'wallet-select'
    },
    {
      type: FORM_COMPONENTS_TYPES.TOKEN_DEPENDED_FIELD,
      name: 'selectedFirstName',
      label: 'balance.deposit.imps.firstName',
      placeholder: 'balance.deposit.imps.firstName.placeholder',
      userTokens,
      dependsOnName: 'selectedToken',
      targetProperty: 'firstName',
      classNames: {
        wrapperClassName: styles.amountInputWrapper
      },
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        FORM_VALIDATION_TYPES.CHARS_AND_ADDITIONAL_SYMBOLS_VALIDATOR
      ]
    },
    {
      type: FORM_COMPONENTS_TYPES.TOKEN_DEPENDED_FIELD,
      name: 'selectedLastName',
      label: 'balance.deposit.imps.lastName',
      placeholder: 'balance.deposit.imps.lastName.placeholder',
      userTokens,
      dependsOnName: 'selectedToken',
      targetProperty: 'lastName',
      classNames: {
        wrapperClassName: styles.amountInputWrapper
      },
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        FORM_VALIDATION_TYPES.CHARS_AND_ADDITIONAL_SYMBOLS_VALIDATOR
      ]
    },
    {
      type: FORM_COMPONENTS_TYPES.TOKEN_DEPENDED_FIELD,
      name: 'selectedIfscCode',
      label: 'balance.deposit.imps.ifsc',
      placeholder: 'balance.deposit.imps.ifsc.placeholder',
      userTokens,
      dependsOnName: 'selectedToken',
      targetProperty: 'ifscCode',
      classNames: {
        wrapperClassName: styles.amountInputWrapper
      },
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        FORM_VALIDATION_TYPES.IFC_CODE
      ]
    }
  ];

  const firstControls =
    !isTokensAvailable || formView === ADD ? addFormControls : listFormControls;

  const componentsList = [
    ...firstControls,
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
        // @ts-expect-error: TODO: remove once TypeScript will be added to Tax componen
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
    const {
      token,
      firstName,
      lastName,
      ifscCode,
      selectedToken,
      selectedFirstName,
      selectedLastName,
      selectedIfscCode
    } = data;
    let tokenValue = isListView && selectedToken;
    if (!tokenValue) {
      const tokenObj = {
        bank_account: token,
        first_name: firstName,
        last_name: lastName,
        ifsc_code: ifscCode
      };

      const { paymentToken } = await onAddToken(tokenObj);
      tokenValue = paymentToken as string;
    } else {
      const tokenDefaultValues = userTokens.find(
        ({ paymentToken }) => paymentToken === tokenValue
      );
      const {
        firstName: defaultFirstName,
        lastName: defaultLastName,
        ifscCode: defaultIfsc
      } = (tokenDefaultValues?.paymentTokenObject as Partial<
        Camelized<IMPSPaymentTokenObject>
      >) ?? {};
      if (
        defaultFirstName !== selectedFirstName ||
        defaultLastName !== selectedLastName ||
        defaultIfsc !== selectedIfscCode
      ) {
        await onUpdateToken({
          paymentToken: tokenValue,
          paymentTokenObject: {
            first_name: selectedFirstName,
            last_name: selectedLastName,
            ifsc_code: selectedIfscCode
          }
        });
      }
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
