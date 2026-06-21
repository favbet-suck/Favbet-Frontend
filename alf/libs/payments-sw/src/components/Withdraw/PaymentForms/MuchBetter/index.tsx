import { useMemo } from 'react';
import { useOtherSettings } from '@namespace/cms';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { PaymentFormWrapper } from '../../../../common/PaymentFormWrapper';
import { Tax } from '../../../../common/Tax';
import { PAYMENT_TYPES } from '../../../../constants';
import { useTokens } from '../../../../hooks';
import {
  STORE_PROPS,
  useGetPaymentService,
  usePaymentsStore
} from '../../../../store';
import { FormMethods } from '../../../../types/formMethods';
import { WithdrawPaymentForm } from '../../../../types/withdraw';
import {
  paymentSystemsComponentsMap,
  paymentSystemsMethodsType
} from '../constants';
import { shouldUseAtwLimit } from '../utils';

import styles from './index.module.css';

type OnSubmitData = {
  amount: string;
  password: string;
  selectedToken: string;
};

const { USER_TOKENS } = STORE_PROPS;

export const MuchBetterWithdrawForm: WithdrawPaymentForm = ({
  onWithdraw,
  isCreatingTransaction,
  shouldShowAmountCurrency,
  isAtw,
  atwInfo
}) => {
  const { t } = useI18n();

  const { isFetchingCards } = useTokens(PAYMENT_TYPES.WITHDRAW);
  const userTokens = usePaymentsStore(USER_TOKENS);
  const {
    name,
    default: defaultServiceValue,
    currency,
    limits
  } = useGetPaymentService(PAYMENT_TYPES.WITHDRAW);

  const { min: minWithdraw, max: maxWithdraw } = limits ?? {};

  const defaultValues = {
    selectedToken: userTokens?.length ? userTokens[0].paymentToken : '',
    amount: defaultServiceValue
  };

  const phoneListOptions = useMemo(() => {
    if (userTokens?.length) {
      return userTokens.map((card) => ({
        title: card.name,
        value: card.paymentToken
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

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.SELECT,
      name: 'selectedToken',
      key: `${name}-select`,
      label: 'personalOffice.balance.sw.forms.selectPhone',
      placeholder: 'personalOffice.balance.sw.forms.selectPhone.placeholder',
      options: phoneListOptions,
      'data-role': 'wallet-select'
    },
    {
      type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
      name: 'amount',
      key: `${name}-amount-input`,
      label: 'personalOffice.balance.sw.forms.withdraw.phoneAmount',
      placeholder: 'personalOffice.balance.sw.forms.phoneAmount.placeholder',
      currency: shouldShowAmountCurrency ? currency : '',
      hint: isAtw
        ? t('web.balance.withdrawal.atw.available', [
            atwInfo?.atw,
            atwInfo?.currency
          ])
        : t('personalOffice.balance.sw.forms.withdraw.phoneAmount.hint', [
            minWithdraw,
            maxWithdraw,
            currency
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
            minWithdraw,
            'balance.withdraw.form.minAmount',
            [currency]
          ]
        },
        {
          type: FORM_VALIDATION_TYPES.MAX_VALIDATOR,
          parameters: maxWithdrawValidatorParams
        }
      ],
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
      isOnChangeValidation: true,
      disableAutocompleteFieldsAbove: true,
      'data-role': 'password-input'
    },
    {
      type: FORM_COMPONENTS_TYPES.BONUS_NOTIFICATION
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'personalOffice.balance.sw.forms.withdraw.phoneCard.makeWithdraw',
      enableIsValid: true,
      classNames: {
        className: `${styles.submitButton}`
      }
    }
  ];

  const onSubmit = async (data: OnSubmitData, methods: FormMethods) => {
    await onWithdraw(
      {
        amount: data.amount,
        password: data.password,
        paymentToken: data.selectedToken
      },
      { methods }
    );
  };

  return (
    <PaymentFormWrapper
      activePaymentName={paymentSystemsMethodsType.PHONE_PS}
      hasInfoMessage={false}
      isUserCardsLoaded={!isFetchingCards}
      isLoading={isFetchingCards}
    >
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
