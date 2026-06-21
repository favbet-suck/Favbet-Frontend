import { useCallback, useEffect, useMemo, useState } from 'react';
import { noop } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms';
import { useGetCurrencySymbol } from '@namespace/common';
import {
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
import { FormMethods } from '@namespace/payments-sw/src/types/formMethods';
import { PaymentFormModal } from '../../../common/PaymentFormModal';
import { AddIbanForm } from './components/AddIbanForm';

import styles from './index.module.css';

type OnSubmitData = {
  amount: string;
  password?: string;
  iban?: string;
  taxId?: string;
  name?: string;
  token?: string;
};

type GetaPayIbanWithdrawFormProps = {
  handleSubmit: (data: OnSubmitData, methods: FormMethods) => Promise<void>;
  paymentServiceData: {
    currency: string;
    limits?: { min?: number; max?: number };
    default: string;
    isPasswordRequired?: boolean;
  };
  tokenListOptions: Array<{
    title: string;
    value: string;
  }>;
  onChange: (data: { value: string }, cb?: () => void) => string;
  showAddIbanModal: (params: { amount: string }) => void;
  isFetchingCards: boolean;
  modalProps: {
    isOpen: boolean;
    title: string;
    hideModal: () => void;
    modalType: string;
    defaultValues: { amount: string };
  };
  isCreatingTransaction: boolean;
};

const { USER_TOKENS } = STORE_PROPS;

export const GetaPayIbanWithdrawForm = ({
  handleSubmit,
  paymentServiceData,
  tokenListOptions,
  onChange,
  showAddIbanModal,
  isFetchingCards,
  modalProps,
  isCreatingTransaction
}: GetaPayIbanWithdrawFormProps) => {
  const { t } = useI18n();
  const { userTokens = [] } = usePaymentsStore([USER_TOKENS]);
  const {
    currency,
    limits = {},
    default: defaultServiceValue,
    isPasswordRequired
  } = paymentServiceData;

  const { min: minWithdraw, max: maxWithdraw } = limits;

  const getCurrencySymbol = useGetCurrencySymbol();
  const currencySymbol = getCurrencySymbol(currency);

  const defaultValues = {
    amount: defaultServiceValue,
    token: userTokens?.length ? userTokens[0].paymentToken : ''
  };

  const dynamicValues = useMemo(
    () => ({
      token: userTokens?.length ? userTokens[0].paymentToken : ''
    }),
    [userTokens]
  );

  const isNoTokens = !userTokens?.length;

  const formMethods = useFormMethods({ defaultValues, dynamicValues });
  const { watch } = formMethods;
  const currentSelectedToken = watch('token');

  const [currentToken, setCurrentToken] = useState<string>('');

  useEffect(() => {
    setCurrentToken(currentSelectedToken);
  }, [currentSelectedToken]);

  const wrappedHandleSelect = useCallback(
    (data: { value: string }, cb = noop) => {
      if (!data.value) {
        if (cb) {
          cb();
        }
        return onChange(data, cb) || currentToken;
      }
      setCurrentToken(data.value);
      return onChange(data, cb);
    },
    [onChange, currentToken]
  );

  const { payments = {} } = useOtherSettings();
  const { isWithdrawalWithCentsAllowed = false } = payments;

  const normalizedHandleSubmit = useCallback(
    (data: OnSubmitData & { surname?: string }, methods: FormMethods) => {
      const { surname, name, ...restData } = data;
      const normalizedData: OnSubmitData = {
        ...restData,
        name: name && surname ? `${name.trim()} ${surname.trim()}` : name
      };

      return handleSubmit(normalizedData, methods);
    },
    [handleSubmit]
  );

  const tokenControls = isNoTokens
    ? [
        {
          type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
          name: 'iban',
          label: 'personalOffice.balance.sw.forms.iban',
          placeholder: 'UAXXXXXXXXXXXXXXXXXXXXXXXXXXX',
          mask: 'UA999999999999999999999999999',
          maskChar: '',
          validationTypes: [
            FORM_VALIDATION_TYPES.IBAN_ASYNC,
            FORM_VALIDATION_TYPES.REQUIRED
          ]
        },
        {
          type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
          name: 'taxId',
          label: 'web.balance.withdrawal.taxId.label',
          placeholder: t('web.balance.withdrawal.taxId.placeholder'),
          mask: '9999999999',
          maskChar: '',
          validationTypes: [
            {
              type: FORM_VALIDATION_TYPES.MIN_LENGTH_VALIDATOR,
              parameters: [10]
            },
            FORM_VALIDATION_TYPES.REQUIRED
          ]
        },
        {
          type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
          name: 'name',
          label: 'web.balance.withdrawal.name.label',
          placeholder: t('web.balance.withdrawal.name.placeholder'),
          validationTypes: [
            {
              type: FORM_VALIDATION_TYPES.REGEXP_VALIDATOR,
              parameters: [
                /^[a-zA-Z\s.\-']+$/,
                'web.balance.withdrawal.name.validator'
              ]
            },
            FORM_VALIDATION_TYPES.REQUIRED,
            {
              type: FORM_VALIDATION_TYPES.MAX_LENGTH_VALIDATOR,
              parameters: [32]
            }
          ]
        },
        {
          type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
          name: 'surname',
          label: 'web.balance.withdrawal.surname.label',
          placeholder: t('web.balance.withdrawal.surname.placeholder'),
          validationTypes: [
            {
              type: FORM_VALIDATION_TYPES.REGEXP_VALIDATOR,
              parameters: [
                /^[a-zA-Z\s.\-']+$/,
                'web.balance.withdrawal.name.validator'
              ]
            },
            FORM_VALIDATION_TYPES.REQUIRED,
            {
              type: FORM_VALIDATION_TYPES.MAX_LENGTH_VALIDATOR,
              parameters: [32]
            }
          ]
        }
      ]
    : [
        {
          type: FORM_COMPONENTS_TYPES.CARD_SELECT,
          name: 'token',
          label: 'web.balance.withdrawal.select.token.label',
          options: tokenListOptions,
          validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
          iconDropDownName: 'icons/general/nav/down',
          dependedOnFieldName: 'amount',
          customSelectHandler: wrappedHandleSelect,
          onAddCardHandler: showAddIbanModal,
          addOptionTitle: 'web.balance.withdrawal.add.iban'
        }
      ];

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
    ...tokenControls,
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
      value: 'balance.deposit.creditcard.makewithdraw',
      enableIsValid: true
    }
  ];

  return (
    <PaymentFormWrapper
      isUserCardsLoaded={!isFetchingCards}
      isLoading={isFetchingCards}
      isNeedSuccessDeposit={false}
      customInfoMessage="web.balance.withdrawal.getapay.iban.attentionMessage"
    >
      {modalProps.isOpen && (
        <PaymentFormModal
          title={modalProps.title}
          hideModal={modalProps.hideModal}
        >
          <AddIbanForm
            defaultValues={modalProps.defaultValues}
            hideModal={modalProps.hideModal}
            handleSubmit={normalizedHandleSubmit as typeof handleSubmit}
            isCreatingTransaction={isCreatingTransaction}
          />
        </PaymentFormModal>
      )}
      <FormBuilder
        wrapperClassName={styles.wrapperForm}
        components={componentsList}
        componentsMap={paymentSystemsComponentsMap}
        onSubmit={normalizedHandleSubmit}
        formConfig={{ mode: 'onBlur', defaultValues }}
        formProps={{ isLoading: isCreatingTransaction, dynamicValues }}
        formMethods={formMethods}
      />
    </PaymentFormWrapper>
  );
};
