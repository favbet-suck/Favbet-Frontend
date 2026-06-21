import { FC, useCallback } from 'react';
import { noop } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms';
import { useGetCurrencySymbol } from '@namespace/common';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { paymentSystemsComponentsMap } from '@namespace/payments-sw/src/components/Withdraw/PaymentForms/constants';
import { PAYMENT_TYPES } from '@namespace/payments-sw/src/constants';
import { useGetPaymentService } from '@namespace/payments-sw/src/store';
import { FormMethods } from '@namespace/payments-sw/src/types/formMethods';

import styles from './index.module.css';

type OnSubmitData = {
  amount: string;
  password?: string;
  iban?: string;
  taxId?: string;
  name?: string;
  token?: string;
};

type AddIbanFormDefaultValues = {
  amount: string;
};

type AddIbanFormProps = {
  defaultValues: AddIbanFormDefaultValues;
  hideModal?: () => void;
  handleSubmit: (data: OnSubmitData, methods: FormMethods) => Promise<void>;
  isCreatingTransaction: boolean;
};

export const AddIbanForm: FC<AddIbanFormProps> = ({
  defaultValues,
  hideModal = noop,
  handleSubmit,
  isCreatingTransaction
}) => {
  const { t } = useI18n();
  const { payments = {} } = useOtherSettings();
  const { isWithdrawalWithCentsAllowed = false } = payments;
  const { limits, currency, isPasswordRequired } = useGetPaymentService(
    PAYMENT_TYPES.WITHDRAW
  );
  const { min: minWithdraw, max: maxWithdraw } = limits ?? {};
  const getCurrencySymbol = useGetCurrencySymbol();
  const currencySymbol = getCurrencySymbol(currency);

  const dynamicValues = {
    amount: defaultValues.amount
  };

  const formComponents = [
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
      disableChangeValueByScroll: true
    },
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
    },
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
      enableIsValid: true,
      enableIsDirty: true,
      dirtyFields: Object.keys(defaultValues),
      defaultValues
    }
  ];

  const onSubmit = useCallback(
    (data: OnSubmitData & { surname?: string }, formMethods: FormMethods) => {
      handleSubmit(data, formMethods);
      return hideModal();
    },
    [handleSubmit, hideModal]
  );

  return (
    <FormBuilder
      wrapperClassName={styles.wrapperForm}
      components={formComponents}
      componentsMap={paymentSystemsComponentsMap}
      onSubmit={onSubmit}
      formConfig={{
        mode: 'onBlur',
        defaultValues
      }}
      formProps={{ isLoading: isCreatingTransaction, dynamicValues }}
    />
  );
};
