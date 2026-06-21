import { useCallback } from 'react';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { Flag } from '@namespace/icons2';
import { PaymentFormModal } from '@namespace/payments-sw';

import styles from './index.module.css';

export const AddNewTokenModal = ({
  amount,
  minDeposit,
  maxDeposit,
  currency,
  onSuccess,
  hideModal,
  title
}) => {
  const { t } = useI18n();

  const defaultValues = {
    amount,
    paymentToken: ''
  };

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
      name: 'amount',
      key: 'amount-input',
      label: 'web.balance.deposit.amount.title',
      placeholder: t('web.balance.deposit.amount.placeholder', [
        minDeposit,
        currency
      ]),
      'data-role': 'amount-input',
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        FORM_VALIDATION_TYPES.AMOUNT,
        {
          type: FORM_VALIDATION_TYPES.MIN_VALIDATOR,
          parameters: [minDeposit, 'balance.deposit.form.minAmount', [currency]]
        },
        {
          type: FORM_VALIDATION_TYPES.MAX_VALIDATOR,
          parameters: [maxDeposit, 'balance.deposit.form.maxAmount', [currency]]
        }
      ],
      isOnChangeValidation: true,
      inputType: 'text',
      classNames: {
        labelClassName: styles.fieldLabel
      }
    },
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'phone',
      key: 'phone-input',
      placeholder: `+20 ${t('web.balance.phonenumber.placeholder')}`,
      label: 'web.balance.phonenumber.title',
      hint: t('web.balance.popup.addphone.hint'),
      mask: '+209999999999',
      maskChar: null,
      iconLeft: <Flag iso="EG" name="Egypt" className={styles.flag} />,
      validationTypes: [
        FORM_VALIDATION_TYPES.PHONE_SPECIFIC_FORMAT,
        FORM_VALIDATION_TYPES.REQUIRED
      ],
      classNames: {
        hintClassName: styles.hint
      }
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'web.balance.button.deposit'
    }
  ];

  const onSubmit = useCallback(
    async ({ amount: amountValue, phone: phoneNumber }) => {
      const cleanPhoneNumber = phoneNumber.replace(/^\+/, '');

      if (cleanPhoneNumber) {
        onSuccess({ amount: amountValue, phone: cleanPhoneNumber });
        hideModal();
      }
    },
    [onSuccess, hideModal]
  );

  return (
    <PaymentFormModal
      title={title}
      modalClassName={styles.modal}
      headerClassName={styles.header}
      titleColor="po_txt_color_1"
      hideModal={hideModal}
    >
      <FormBuilder
        wrapperClassName={styles.formWrapper}
        components={componentsList}
        onSubmit={onSubmit}
        formConfig={{ mode: 'onBlur', defaultValues }}
      />
    </PaymentFormModal>
  );
};
