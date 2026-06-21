import { useCallback } from 'react';
import { noop } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms';
import { useGetCurrencySymbol } from '@namespace/common';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { PAYMENT_TYPES } from '@namespace/payments-sw/src/constants';
import { useGetPaymentService } from '@namespace/payments-sw/src/store';
import { FormMethods } from '@namespace/payments-sw/src/types/formMethods';
import {
  PaymentFormModal,
  type PaymentFormModalProps
} from '../../../../../common/PaymentFormModal';

import styles from './index.module.css';

type FormData = {
  amount: string;
  token: string;
};

type AddNewCardModalProps = {
  amount: string;
  isCreatingTransaction: boolean;
  onSubmit: (data: FormData, methods: FormMethods) => Promise<void>;
} & Omit<PaymentFormModalProps, 'children'>;

export const AddNewCardModal = ({
  amount,
  title,
  isCreatingTransaction,
  onSubmit,
  hideModal = noop
}: AddNewCardModalProps) => {
  const { t } = useI18n();
  const { currency, limits } = useGetPaymentService(PAYMENT_TYPES.WITHDRAW);
  const { payments = {} } = useOtherSettings();
  const { isWithdrawalWithCentsAllowed = false } = payments;

  const { min: minWithdraw, max: maxWithdraw } = limits ?? {};

  const getCurrencySymbol = useGetCurrencySymbol();
  const currencySymbol = getCurrencySymbol(currency);

  const defaultValues = {
    amount
  };

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
      name: 'amount',
      label: 'personaloffice.balance.sw.forms.cardamount.placeholder',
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
      inputType: 'text'
    },
    {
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
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      size: 'xl',
      actionType: 'color1',
      value: 'balance.deposit.creditCard.makeWithdraw',
      enableIsValid: true
    }
  ];

  const handleSubmit = useCallback(
    (data: FormData, formMethods: FormMethods) => {
      onSubmit(data, formMethods);

      hideModal();
    },
    [hideModal, onSubmit]
  );

  return (
    <PaymentFormModal title={title} hideModal={hideModal}>
      <FormBuilder
        wrapperClassName={styles.wrapperForm}
        components={componentsList}
        onSubmit={handleSubmit}
        formConfig={{ mode: 'onBlur', defaultValues }}
        formProps={{ isLoading: isCreatingTransaction }}
      />
    </PaymentFormModal>
  );
};
