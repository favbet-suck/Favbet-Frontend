import { useCallback, useMemo } from 'react';
import { useStatuses } from '@namespace/account/src/hooks/useStatuses';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { asyncAttempt } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { Flag } from '@namespace/icons2';
import {
  MisPhoneTokenObject,
  MisrBankCardTokenObject,
  MisrIbanTokenObject,
  PaymentFormModal,
  STORE_PROPS,
  usePaymentsStore,
  useTokens
} from '@namespace/payments-sw';
import { useUserStore } from '@namespace/user/src/store';
import { EgyptIBANValidator } from '../../../../../../utils/EgyptIBANValidator';
import { getModalTitle } from './utils/getModalTitle';
import { normalizeTokenData } from './utils/normalizeTokenData';

import styles from './index.module.css';

const { ACTIVE_PAYMENT_TYPE } = STORE_PROPS;

export const EXTENDED_FORM_VALIDATION_TYPES = {
  EGYPT_IBAN: 'EGYPT_IBAN'
};

export const validationMap = {
  [EXTENDED_FORM_VALIDATION_TYPES.EGYPT_IBAN]: EgyptIBANValidator
};

type AddNewTokenModalProps = {
  type?: 'IBAN' | 'bankCard' | 'phone';
  amount: string;
  minWithdrawal: number;
  maxWithdrawal: number;
  currency: string;
  swiftCodes?: Record<string, string>;
  isCreatingTransaction: boolean;
  onSuccess: (amount: string, paymentToken: string) => void;
  hideModal: () => void;
};

type TokenData =
  | MisPhoneTokenObject
  | MisrBankCardTokenObject
  | MisrIbanTokenObject;

type FormData = {
  amount: string;
} & TokenData;

export const AddNewTokenModal = ({
  type,
  amount,
  minWithdrawal,
  maxWithdrawal,
  currency,
  swiftCodes,
  isCreatingTransaction,
  onSuccess,
  hideModal
}: AddNewTokenModalProps) => {
  const { t } = useI18n();

  const { firstName, lastName, middleName } = useUserStore([
    'firstName',
    'lastName',
    'middleName'
  ]);
  const { isPassportVerifiedByRisk } = useStatuses();

  const activePaymentType = usePaymentsStore(ACTIVE_PAYMENT_TYPE);

  const { onAddToken } = useTokens(
    activePaymentType as string,
    'paymentTokenObject'
  );

  const bankOptionsList = useMemo(
    () =>
      Object.keys(swiftCodes ?? {}).map((bankName) => ({
        title: bankName,
        value: bankName
      })),
    [swiftCodes]
  );

  const fullName = useMemo(
    () =>
      [firstName, middleName, lastName]
        .map((value) => value?.trim())
        .filter(Boolean)
        .join(' '),
    [firstName, lastName, middleName]
  );

  const defaultValues = {
    amount,
    accountHolderName: isPassportVerifiedByRisk ? fullName : ''
  };

  const componentsList: object[] = [
    {
      type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
      name: 'amount',
      key: 'amount-input',
      label: 'web.balance.withdrawal.amount.title',
      placeholder: t('web.balance.withdrawal.amount.placeholder', [
        minWithdrawal,
        currency
      ]),
      'data-role': 'amount-input',
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        FORM_VALIDATION_TYPES.AMOUNT,
        {
          type: FORM_VALIDATION_TYPES.MIN_VALIDATOR,
          parameters: [
            minWithdrawal,
            'balance.withdraw.form.minAmount',
            [currency]
          ]
        },
        {
          type: FORM_VALIDATION_TYPES.MAX_VALIDATOR,
          parameters: [
            maxWithdrawal,
            'balance.withdraw.form.maxAmount',
            [currency]
          ]
        }
      ],
      isOnChangeValidation: true,
      inputType: 'text',
      classNames: {
        labelClassName: styles.fieldLabel
      }
    }
  ];

  if (type === 'IBAN') {
    componentsList.push({
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'iban',
      label: 'web.balance.iban.title',
      placeholder: t('web.balance.iban.placeholder'),
      mask: 'EG 99 9999 9999 99999999999999999',
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        EXTENDED_FORM_VALIDATION_TYPES.EGYPT_IBAN
      ],
      classNames: {
        labelClassName: styles.fieldLabel
      }
    });
  }

  if (type === 'bankCard') {
    componentsList.push({
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'cardNumber',
      label: 'web.balance.card.title',
      mask: '9999 9999 9999 9999',
      placeholder: 'web.balance.card.placeholder',
      'data-role': 'card-number-input',
      validationTypes: [
        {
          type: FORM_VALIDATION_TYPES.CREDIT_CARD_NUMBER_VALIDATOR,
          parameters: [
            'web.balance.validator.cardnumber',
            [16],
            ['2', '4', '5']
          ]
        },
        FORM_VALIDATION_TYPES.REQUIRED
      ],
      classNames: {
        labelClassName: styles.fieldLabel
      }
    });
  }

  if (type === 'phone') {
    componentsList.push({
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'phoneNumber',
      key: 'phone-input',
      placeholder: `+20 ${t('web.balance.phonenumber.placeholder')}`,
      label: 'web.balance.phonenumber.title',
      mask: '+209999999999',
      maskChar: null,
      iconLeft: <Flag iso="EG" name="Egypt" className={styles.flag} />,
      validationTypes: [
        FORM_VALIDATION_TYPES.PHONE_SPECIFIC_FORMAT,
        FORM_VALIDATION_TYPES.REQUIRED
      ]
    });
  }

  if (type === 'IBAN' || type === 'bankCard') {
    componentsList.push({
      type: FORM_COMPONENTS_TYPES.SELECT,
      name: 'bankName',
      label: 'web.balance.bank.title',
      placeholder: 'web.balance.bank.placeholder',
      options: bankOptionsList,
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      classNames: {
        labelClassName: styles.fieldLabel
      }
    });
  }

  componentsList.push(
    ...[
      {
        type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
        name: 'accountHolderName',
        label: 'web.balance.accountholder.title',
        placeholder: 'web.balance.accountholder.placeholder',
        validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
        inputType: 'text',
        isOnChangeValidation: true,
        'data-role': 'accountHolderName',
        classNames: {
          labelClassName: styles.fieldLabel
        }
      },
      {
        type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
        value: 'web.balance.button.withdrawal',
        enableIsValid: true,
        defaultValues
      }
    ]
  );

  const onSubmit = useCallback(
    async (formData: FormData) => {
      const { amount: amountValue, ...tokenData } = formData;

      const unmaskedTokenData = normalizeTokenData<TokenData>(tokenData);

      const [error, result] = await asyncAttempt(onAddToken, unmaskedTokenData);
      const { paymentToken } = result || {};

      if (!error && paymentToken) {
        onSuccess(amountValue, paymentToken);
      }
    },
    [onAddToken, onSuccess]
  );

  const title = useMemo(() => getModalTitle(type), [type]);

  return (
    <PaymentFormModal
      title={t(title)}
      modalClassName={styles.modalClassName}
      headerClassName={styles.headerClassName}
      titleColor="po_txt_color_1"
      hideModal={hideModal}
    >
      <FormBuilder
        wrapperClassName={styles.formWrapper}
        components={componentsList}
        onSubmit={onSubmit}
        formConfig={{ mode: 'onBlur', defaultValues }}
        validationMap={validationMap}
        formProps={{ isLoading: isCreatingTransaction }}
      />
    </PaymentFormModal>
  );
};
