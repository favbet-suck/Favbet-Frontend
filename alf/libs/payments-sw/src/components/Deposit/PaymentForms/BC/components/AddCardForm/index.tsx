import { FC, useContext } from 'react';
import { noop } from 'lodash-es';
import { SiteSettingsContext } from '@namespace/cms';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { PAYMENT_TYPES } from '../../../../../../constants';
import { PAYMENT_SYSTEMS_COMPONENTS_MAP } from '../../../../../../constants/formComponents';
import { useGetPaymentService } from '../../../../../../store/selectors/useGetPaymentService';
import { CARD_HOLDER_NAME_FORM_COMPONENT } from '../../constants';
import { AddCardFormProps, OnSubmitData } from './types';

import styles from '../../index.module.css';

const AddCardForm: FC<AddCardFormProps> = ({
  isHolderNameRequired,
  handleSubmit,
  isCreatingTransaction,
  defaultValues,
  hideModal = noop
}) => {
  const { t } = useI18n();
  // @ts-expect-error: TODO: remove once typescript will be added SiteSettingsContext
  const [siteSettings] = useContext(SiteSettingsContext);
  const { otherSettings = {} } = siteSettings;
  const { isMinDateCardCheckDisabled, isMaxDateCardCheckDisabled } =
    otherSettings;
  const { currency, limits } = useGetPaymentService(PAYMENT_TYPES.DEPOSIT);
  const { min: minDeposit, max: maxDeposit } = limits ?? {};
  const formComponents = [
    {
      type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
      name: 'amount',
      label: 'personalOffice.balance.sw.forms.cardAmount.placeholder',
      placeholder: t('web.balance.deposit.limits.placeholder', [
        minDeposit,
        maxDeposit,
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
      classNames: {
        wrapperClassName: styles.amountFieldWrapper,
        labelClassName: styles.labelClassName
      },
      inputType: 'text',
      disableChangeValueByScroll: true
    },
    {
      type: FORM_COMPONENTS_TYPES.FORM_ROW,
      label: 'web.balance.sw.card',
      fields: [
        {
          type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
          name: 'cardNumber',
          mask: '9999 - 9999 - 9999 - 9999',
          maskChar: '',
          placeholder: 'XXXX - XXXX - XXXX - XXXX',
          'data-role': 'card-number-input',
          validationTypes: [
            {
              type: FORM_VALIDATION_TYPES.CREDIT_CARD_NUMBER_VALIDATOR,
              parameters: ['panKeeper.card.validator.cardNumber']
            },
            FORM_VALIDATION_TYPES.REQUIRED
          ]
        },
        {
          type: FORM_COMPONENTS_TYPES.CARD_EXPIRATION_DATE,
          name: 'expiryDate',
          isMinDateCardCheckDisabled,
          isMaxDateCardCheckDisabled,
          placeholder: t('web.balance.sw.forms.MmYy'),
          'data-role': 'expire-date-input',
          noErrorMsg: true,
          validationTypes: [FORM_VALIDATION_TYPES.REQUIRED_DATE_INPUT],
          classNames: {
            datePickerWrapperClassName: styles.shortFieldWrapper
          }
        },
        {
          type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
          name: 'cvv',
          mask: '999',
          maskChar: '',
          label: t('web.balance.sw.forms.CVV'),
          placeholder: t('web.balance.sw.forms.CVV'),
          'data-role': 'cvv-input',
          postInputLabel: true,
          noErrorMsg: true,
          validationTypes: [
            FORM_VALIDATION_TYPES.REQUIRED,
            {
              type: FORM_VALIDATION_TYPES.MIN_LENGTH_VALIDATOR,
              parameters: [3]
            }
          ],
          classNames: {
            labelClassName: styles.cvvLabelClassName,
            containerClassName: styles.shortFieldWrapper,
            wrapperClassName: styles.shortFieldWrapper,
            inputClassName: styles.inputCVV
          }
        }
      ],
      classNames: {
        wrapperClassName: styles.fieldWrapperS,
        containerClassName: styles.rowContainer,
        labelClassName: styles.labelClassName
      }
    },
    ...(isHolderNameRequired
      ? [
          {
            ...CARD_HOLDER_NAME_FORM_COMPONENT,
            classNames: {
              wrapperClassName: styles.fieldWrapperS,
              labelClassName: styles.labelClassName
            }
          }
        ]
      : []),
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      label: 'web.balance.sw.cardName',
      name: 'description',
      placeholder: 'web.balance.sw.cardIdentify',
      hint: t('web.balance.sw.cardSymbols'),
      'data-role': 'card-name-input',
      validationTypes: [
        {
          type: FORM_VALIDATION_TYPES.MAX_LENGTH_VALIDATOR,
          parameters: [15]
        }
      ],
      classNames: {
        wrapperClassName: styles.fieldWrapperS,
        labelClassName: styles.labelClassName
      }
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'balance.deposit.creditCard.makeDeposit',
      classNames: {
        className: `${styles.submitButton}`
      }
    }
  ];

  const onSubmit = async (data: OnSubmitData) => {
    handleSubmit(data);
    return hideModal();
  };

  return (
    <FormBuilder
      wrapperClassName={styles.modalFormWrapper}
      components={formComponents}
      componentsMap={PAYMENT_SYSTEMS_COMPONENTS_MAP}
      onSubmit={onSubmit}
      formConfig={{
        mode: 'onBlur',
        defaultValues
      }}
      formProps={{ isLoading: isCreatingTransaction }}
    />
  );
};

export default AddCardForm;
