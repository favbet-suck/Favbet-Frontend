import { useOtherSettings } from '@namespace/cms';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { useActiveWalletFields } from '@namespace/user/src/store';
import { WithdrawResult } from '../../../../common/CashDeskFields/WithdrawResult';
import { PaymentFormWrapper } from '../../../../common/PaymentFormWrapper';
import { PAYMENT_TYPES } from '../../../../constants';
import { useGetPaymentService } from '../../../../store';
import { FormMethods } from '../../../../types/formMethods';
import { WithdrawPaymentForm } from '../../../../types/withdraw';
import {
  PAYMENT_SYSTEMS_COMPONENTS_MAP,
  paymentSystemsComponentsMap
} from '../constants';
import { getAmountInputHint, shouldUseAtwLimit } from '../utils';

import styles from './index.module.css';

type OnSubmitData = {
  amount: string;
  password: string;
  cashdesk: number;
  city: string;
};

export const AvazaWithdrawForm: WithdrawPaymentForm = ({
  onWithdraw,
  resultData,
  isCreatingTransaction,
  shouldShowAmountCurrency,
  isAtw,
  atwInfo
}) => {
  const { t } = useI18n();
  const { walletHash, cashdesk } = useActiveWalletFields([
    'walletHash',
    'cashdesk'
  ]);

  const {
    default: defaultServiceValue,
    currency,
    limits
  } = useGetPaymentService(PAYMENT_TYPES.WITHDRAW);

  const { min: minWithdraw, max: maxWithdraw } = limits ?? {};

  const defaultValues = {
    password: '',
    city: undefined,
    cashdesk: undefined,
    amount: defaultServiceValue
  };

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
      type: PAYMENT_SYSTEMS_COMPONENTS_MAP.CITY_FIELD,
      name: 'city',
      walletHash,
      cashdesk,
      label: 'personalOffice.balance.sw.withdraw.poslovnica.forms.city',
      placeholder: 'balance.withdraw.form.city',
      classNames: { containerClassName: styles.fieldWrap },
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED]
    },
    {
      type: PAYMENT_SYSTEMS_COMPONENTS_MAP.CASH_DESK,
      name: 'cashdesk',
      walletHash,
      amount: '',
      label: 'personalOffice.balance.sw.withdraw.poslovnica.forms.cashDesk',
      placeholder:
        'personalOffice.balance.sw.withdraw.poslovnica.forms.cashDesk',
      classNames: { containerClassName: styles.fieldWrap },
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED]
    },
    {
      type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
      name: 'amount',
      label: 'personalOffice.balance.sw.forms.withdraw.cardAmount',
      placeholder:
        'personalOffice.balance.sw.forms.withdraw.cardAmount.placeholder',
      currency: shouldShowAmountCurrency ? currency : '',
      hint: getAmountInputHint({ isAtw, atwInfo, limits, currency, t }),
      displayCurrencyConvertation: true,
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
        containerClassName: styles.fieldWrap,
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
        wrapperClassName: styles.fieldWrap
      },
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
    await onWithdraw(
      {
        amount: data.amount,
        password: data.password,
        frontCashDesk: data.cashdesk,
        cityId: data.city
      },
      { methods }
    );
  };

  if (resultData) {
    return <WithdrawResult data={resultData} isAvaza={true} />;
  }

  return (
    <PaymentFormWrapper hasInfoMessage={true} haveServiceProperties={false}>
      <FormBuilder
        wrapperClassName={styles.wrapperForm}
        components={componentsList}
        componentsMap={paymentSystemsComponentsMap}
        onSubmit={onSubmit}
        formConfig={{ mode: 'onChange', defaultValues }}
        formProps={{ isLoading: isCreatingTransaction }}
        isNeedFirstDeposit={false}
      />
    </PaymentFormWrapper>
  );
};
