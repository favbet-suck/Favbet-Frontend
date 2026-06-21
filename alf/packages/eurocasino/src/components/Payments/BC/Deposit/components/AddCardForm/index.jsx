import { useContext, useState } from 'react';
import { noop } from 'lodash-es';
import { Box } from '@alf/uikit';
import { SiteSettingsContext, useOtherSettings } from '@namespace/cms';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import {
  PAYMENT_SYSTEMS_COMPONENTS_MAP_BC_FORM,
  PAYMENT_TYPES,
  useGetPaymentMethod,
  useGetPaymentService,
  usePaymentMode
} from '@namespace/payments-sw';
import pciCertifiedImage from './images/pci_certified.png';

import styles from '../../index.module.css';

const AddCardForm = ({
  handleSubmit,
  isCreatingTransaction,
  defaultValues,
  hideModal = noop
}) => {
  const [depositAmount, setDepositAmount] = useState('');
  const { t, c } = useI18n();
  const [siteSettings] = useContext(SiteSettingsContext);
  const { otherSettings = {} } = siteSettings;
  const {
    isMinDateCardCheckDisabled,
    isMaxDateCardCheckDisabled,
    globalDisable: { deposit: disabledDeposit = false } = {}
  } = otherSettings;
  const { isPaymentMethodMode } = usePaymentMode();
  const paymentServiceData = useGetPaymentService(PAYMENT_TYPES.DEPOSIT);
  const paymentMethodData = useGetPaymentMethod(PAYMENT_TYPES.DEPOSIT);
  const { currency, limits = {} } = isPaymentMethodMode
    ? paymentMethodData
    : paymentServiceData;

  const formattedCurrentCurrency = c.formatCurrencySymbol(currency);
  const { payments = {} } = useOtherSettings();
  const { shouldShowAmountCurrency = false } = payments;

  const { min: minDeposit, max: maxDeposit } = limits;

  const formComponents = [
    {
      type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
      name: 'amount',
      label: 'personalOffice.balance.sw.forms.cardAmount.placeholder',
      size: 's',
      currency: shouldShowAmountCurrency ? currency : '',
      placeholder: t('web.balance.deposit.limits.placeholder', [
        minDeposit,
        maxDeposit,
        currency
      ]),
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
        buttonClassName: styles.autoAmountButton,
        hintClassName: styles.hintClassName,
        hintErrorClassName: styles.hintErrorClassName,
        inputClassName: styles.inputClass,
        labelClassName: styles.labelClass
      },
      inputType: 'text',
      disableChangeValueByScroll: true,
      setAmountValue: setDepositAmount
    },
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      label: 'web.balance.sw.card',
      name: 'cardNumber',
      mask: '9999 9999 9999 9999',
      placeholder: 'XXXX XXXX XXXX XXXX',
      size: 's',
      validationTypes: [
        {
          type: FORM_VALIDATION_TYPES.CREDIT_CARD_NUMBER_VALIDATOR,
          parameters: ['panKeeper.card.validator.cardNumber']
        },
        FORM_VALIDATION_TYPES.REQUIRED
      ],
      classNames: {
        wrapperClassName: styles.newCardWrapper,
        labelClassName: styles.labelClass,
        hintClassName: styles.hintClassName,
        hintErrorClassName: styles.hintErrorClassName
      }
    },

    {
      type: FORM_COMPONENTS_TYPES.FORM_ROW,
      fields: [
        {
          type: FORM_COMPONENTS_TYPES.CARD_EXPIRATION_DATE,
          name: 'expiryDate',
          isMinDateCardCheckDisabled,
          isMaxDateCardCheckDisabled,
          extraPadding: true,
          placeholder: 'MM/YY',
          size: 's',
          noErrorMsg: true,
          specificHighlight: false,
          validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
          classNames: {
            datePickerWrapperClassName: styles.dateAndCvv,
            datePickerContainerClassName: styles.dateAndCvv
          }
        },
        {
          type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
          name: 'cvv',
          mask: '999',
          size: 's',
          maskChar: '',
          label: t('web.balance.sw.forms.CVV'),
          placeholder: t('web.balance.sw.forms.CVV'),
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
            labelClassName: styles.cvvLabelClassNameAdd,
            containerClassName: styles.dateAndCvv,
            inputClassName: styles.inputCVV
          }
        }
      ],
      classNames: {
        wrapperClassName: styles.cvvRowWrapper,
        containerClassName: styles.rowContainer,
        labelClassName: styles.labelClassName
      }
    },
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      label: 'web.balance.sw.cardName',
      name: 'description',
      size: 's',
      placeholder: 'web.balance.sw.cardIdentify',
      validationTypes: [
        {
          type: FORM_VALIDATION_TYPES.MAX_LENGTH_VALIDATOR,
          parameters: [15]
        }
      ],
      classNames: {
        wrapperClassName: styles.cardNameWrapper,
        labelClassName: styles.labelClassName,
        inputClassName: styles.inputClass
      }
    },
    {
      type: FORM_COMPONENTS_TYPES.EXTERNAL_COMPONENT,
      children: (
        <Box justify="end" margin="m 0 0 0">
          <img
            src={pciCertifiedImage}
            className={styles.pciCertifiedImage}
            alt="PCI DSS Certified"
          />
        </Box>
      )
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'personalOffice.balance.sw.deposit.card.makeDeposit',
      classNames: {
        className: `${styles.submitButtonAddCard}`
      },
      ...(depositAmount >= minDeposit && {
        valueParams: [depositAmount, formattedCurrentCurrency]
      }),
      size: 'xl',
      actionType: 'color1',
      disabled: disabledDeposit,
      enableIsValid: true
    }
  ];

  const onSubmit = async (data) => {
    handleSubmit(data);
    return hideModal();
  };

  return (
    <FormBuilder
      wrapperClassName={styles.modalFormWrapper}
      components={formComponents}
      componentsMap={PAYMENT_SYSTEMS_COMPONENTS_MAP_BC_FORM}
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
