import { useCallback, useMemo, useState } from 'react';
import { useOtherSettings } from '@namespace/cms';
import {
  CUSTOM_MSG_ERRORS_TYPES,
  DocRequestedMsg,
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { PaymentFormWrapper } from '../../../../common/PaymentFormWrapper';
import { Tax } from '../../../../common/Tax';
import { PAYMENT_TYPES } from '../../../../constants';
import { useSupportMail, useTokens } from '../../../../hooks';
import {
  STORE_PROPS,
  useGetPaymentService,
  usePaymentsStore
} from '../../../../store';
import { FormMethods } from '../../../../types/formMethods';
import { WithdrawPaymentForm } from '../../../../types/withdraw';
import {
  createWithdrawCardListOptions,
  WithdrawCardListOption
} from '../../../../utils/createWithdrawCardListOptions';
import { getInitialSelectedToken } from '../../../../utils/getInitialSelectedToken';
import {
  paymentSystemsComponentsMap,
  paymentSystemsMethodsType
} from '../constants';
import { getAmountInputHint, shouldUseAtwLimit } from '../utils';

import styles from './index.module.css';

type OnSubmitData = {
  amount: string;
  password: string;
  selectedToken: string;
};

const { USER_TOKENS } = STORE_PROPS;

export const SafeChargeWithdrawForm: WithdrawPaymentForm = ({
  onWithdraw,
  isCreatingTransaction,
  shouldShowAmountCurrency,
  isAtw,
  atwInfo
}) => {
  const [selectedCard, setSelectedCard] = useState<WithdrawCardListOption>();
  const { t } = useI18n();

  const userTokens = usePaymentsStore(USER_TOKENS);
  const { isFetchingCards } = useTokens(PAYMENT_TYPES.WITHDRAW);
  const {
    name,
    default: defaultServiceValue,
    currency,
    limits,
    isWithdrawHasDocRequestedNotification,
    isNodePayments
  } = useGetPaymentService(PAYMENT_TYPES.WITHDRAW);

  const { min: minWithdraw, max: maxWithdraw } = limits ?? {};

  const defaultValues = {
    selectedToken: getInitialSelectedToken(userTokens),
    amount: defaultServiceValue
  };
  const maxWithdrawValidatorParams = shouldUseAtwLimit({
    isAtw,
    atw: atwInfo?.atw,
    maxWithdraw
  })
    ? [atwInfo?.atw, 'web.balance.withdrawal.atw.error', [atwInfo?.currency]]
    : [maxWithdraw, 'balance.withdraw.form.maxAmount', [currency]];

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

  const onChange = useCallback(
    (token: string) => {
      const currentCard = cardListOptions.find(({ value }) => token === value);
      setSelectedCard(currentCard);
    },
    [cardListOptions]
  );

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.SELECT,
      name: 'selectedToken',
      key: `${name}-select`,
      label: 'personalOffice.balance.sw.forms.selectCardNumber',
      placeholder:
        'personalOffice.balance.sw.forms.selectCardNumber.placeholder',
      onChange,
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
            parameters: [cardListOptions, CUSTOM_MSG_ERRORS_TYPES.DOC_REQUESTED]
          }
        ]
      }),
      'data-role': 'card-select'
    },
    {
      type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
      name: 'amount',
      key: `${name}-amount-input`,
      label: 'personalOffice.balance.sw.forms.withdraw.cardAmount',
      placeholder:
        'personalOffice.balance.sw.forms.safechargeAmount.placeholder',
      currency: shouldShowAmountCurrency ? currency : '',
      hint: getAmountInputHint({ isAtw, atwInfo, limits, currency, t }),
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        {
          type: FORM_VALIDATION_TYPES.AMOUNT,
          parameters: [
            !isWithdrawalWithCentsAllowed,
            minWithdraw,
            t('balance.withdraw.form.minAmount', [minWithdraw, currency]),
            maxWithdraw,
            t('balance.withdraw.form.maxAmount', [maxWithdraw, currency])
          ]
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
      disableAutocompleteFieldsAbove: true,
      isOnChangeValidation: true,
      'data-role': 'password-input'
    },
    {
      type: FORM_COMPONENTS_TYPES.BONUS_NOTIFICATION
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'personalOffice.balance.sw.forms.withdraw.safecharge.makeWithdraw',
      classNames: {
        className: styles.submitButton
      },
      disabled: isWithdrawHasDocRequestedNotification && selectedCard?.hasNtf,
      enableIsValid: true
    }
  ];

  const onSubmit = async (data: OnSubmitData, methods: FormMethods) => {
    await onWithdraw(
      {
        amount: data.amount,
        password: data.password,
        paymentToken: data.selectedToken,
        isNodePayments
      },
      { methods }
    );
  };

  return (
    <PaymentFormWrapper
      activePaymentName={paymentSystemsMethodsType.SAFE_CHARGE_PS}
      hasInfoMessage={false}
      isUserCardsLoaded={true}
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
