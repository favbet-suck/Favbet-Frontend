import type { JSX } from 'react';
import { useCallback, useMemo } from 'react';
import { useOtherSettings } from '@namespace/cms';
import { useGetCurrencySymbol } from '@namespace/common';
import {
  CUSTOM_MSG_ERRORS_TYPES,
  DocRequestedMsg,
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder,
  useFormMethods
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import {
  PaymentFormWrapper,
  paymentSystemsComponentsMap,
  STORE_PROPS,
  Tax,
  usePaymentsStore
} from '@namespace/payments-sw';
import { useSupportMail } from '@namespace/payments-sw/src/hooks';
import { FormMethods } from '@namespace/payments-sw/src/types/formMethods';
import { AddNewCardModal } from './components/AddNewCardModal';

import styles from './index.module.css';

type OnSubmitData = {
  amount: string;
  password?: string;
  token: string;
  selectedToken?: string;
};

type AvePayWithdrawFormProps = {
  handleSubmit: (data: OnSubmitData, methods: FormMethods) => Promise<void>;
  paymentServiceData: {
    currency: string;
    limits?: { min?: number; max?: number };
    default: string;
    isPasswordRequired?: boolean;
    isWithdrawHasDocRequestedNotification?: boolean;
  };
  cardListOptions: Array<{
    title: string;
    value: string;
    hasNtf?: boolean;
    ntf?: string;
    iconElement?: JSX.Element;
  }>;
  onChange: (token: string) => string;
  handleSelect: (data: { value: string }, cb?: () => void) => string;
  showAddCardModal: () => void;
  isFetchingCards: boolean;
  modalProps: {
    isOpen: boolean;
    title: string;
    hideModal: () => void;
    currentAmount: string;
  };
  isCreatingTransaction: boolean;
};

const { USER_TOKENS } = STORE_PROPS;
const isNeedSuccessDeposit = false;

export const AvePayWithdrawForm = ({
  handleSubmit,
  paymentServiceData,
  cardListOptions,
  onChange,
  handleSelect,
  showAddCardModal,
  isFetchingCards,
  modalProps,
  isCreatingTransaction
}: AvePayWithdrawFormProps) => {
  const { t } = useI18n();
  const { userTokens = [] } = usePaymentsStore([USER_TOKENS]);
  const {
    currency,
    limits = {},
    default: defaultServiceValue,
    isPasswordRequired,
    isWithdrawHasDocRequestedNotification
  } = paymentServiceData;

  const { min: minWithdraw, max: maxWithdraw } = limits;

  const getCurrencySymbol = useGetCurrencySymbol();
  const currencySymbol = getCurrencySymbol(currency);

  const defaultValues = {
    selectedToken: userTokens?.length ? userTokens[0].paymentToken : '',
    token: '',
    amount: defaultServiceValue
  };

  const dynamicValues = useMemo(
    () => ({
      selectedToken: userTokens?.length ? userTokens[0].paymentToken : ''
    }),
    [userTokens]
  );

  const formMethods = useFormMethods({ defaultValues, dynamicValues });
  const { watch } = formMethods;

  const { payments = {} } = useOtherSettings();
  const { isWithdrawalWithCentsAllowed = false } = payments;
  const supportMailWithSubject = useSupportMail();

  const wrappedHandleSelect = useCallback(
    (data: { value: string }, cb?: () => void) => {
      if (!data.value) {
        const currentValue = watch('selectedToken');
        if (cb) {
          cb();
        }
        return handleSelect(data, cb) || currentValue;
      }
      return handleSelect(data, cb);
    },
    [handleSelect, watch]
  );

  const secondControl = !userTokens?.length
    ? {
        type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
        name: 'token',
        label: 'personalOffice.balance.sw.forms.cardNumber',
        placeholder: 'XXXX - XXXX - XXXX - XXXX',
        mask: '9999 - 9999 - 9999 - 9999',
        maskChar: '',
        validationTypes: [
          FORM_VALIDATION_TYPES.CREDIT_CARD_NUMBER_VALIDATOR,
          FORM_VALIDATION_TYPES.REQUIRED
        ]
      }
    : {
        label: 'web.balance.sw.add.select.card',
        type: FORM_COMPONENTS_TYPES.CARD_SELECT,
        name: 'selectedToken',
        iconDropDownName: 'icons/general/nav/down',
        validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
        options: cardListOptions,
        customSelectHandler: wrappedHandleSelect,
        onAddCardHandler: showAddCardModal,
        onChange,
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
        })
      };

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
      name: 'amount',
      label: 'personalOffice.balance.sw.forms.withdraw.cardAmount',
      placeholder: t('web.balance.withdrawal.limits.placeholder', [
        minWithdraw,
        maxWithdraw,
        currencySymbol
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
            [currencySymbol]
          ]
        },
        {
          type: FORM_VALIDATION_TYPES.MAX_VALIDATOR,
          parameters: [
            maxWithdraw,
            'balance.withdraw.form.maxAmount',
            [currencySymbol]
          ]
        }
      ],
      isOnChangeValidation: true,
      inputType: 'text',
      disableChangeValueByScroll: true,
      taxComponent: <Tax withAccordion={true} />
    },
    secondControl,
    {
      ...(isPasswordRequired
        ? {
            type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
            name: 'password',
            label: 'personaloffice.balance.sw.forms.withdraw.password',
            placeholder:
              'personalOffice.balance.sw.forms.withdraw.password.placeholder',
            validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
            inputType: 'password',
            isOnChangeValidation: true,
            'data-role': 'password-input'
          }
        : {})
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      size: 'xl',
      actionType: 'color1',
      value: 'balance.deposit.creditCard.makeWithdraw',
      enableIsValid: true
    }
  ];

  return (
    <PaymentFormWrapper
      isLoading={isFetchingCards}
      isNeedSuccessDeposit={isNeedSuccessDeposit}
      customInfoMessage="web.balance.withdrawal.avepay.attentionMessage"
    >
      <FormBuilder
        wrapperClassName={styles.wrapperForm}
        components={componentsList}
        onSubmit={handleSubmit}
        componentsMap={paymentSystemsComponentsMap}
        formConfig={{ mode: 'onBlur', defaultValues }}
        formProps={{ isLoading: isCreatingTransaction, dynamicValues }}
        formMethods={formMethods}
      />
      {modalProps.isOpen && (
        <AddNewCardModal
          amount={modalProps.currentAmount}
          title={modalProps.title}
          hideModal={modalProps.hideModal}
          onSubmit={handleSubmit}
          isCreatingTransaction={isCreatingTransaction}
        />
      )}
    </PaymentFormWrapper>
  );
};
