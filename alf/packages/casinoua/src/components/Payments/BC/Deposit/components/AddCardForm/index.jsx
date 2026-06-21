import { useContext, useState } from 'react';
import { noop } from 'lodash-es';
import { SiteSettingsContext, useOtherSettings } from '@namespace/cms';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import {
  PAYMENT_SYSTEMS_COMPONENTS_MAP_BC_FORM,
  PAYMENT_TYPES,
  useGetPaymentService
} from '@namespace/payments-sw';
import { useGetIsUserSelfExcluded } from '../../../../../../hooks/useGetIsUserSelfExcluded';
import useIsMandatoryLimit from '../../../../hooks/useIsMandatoryLimit';
import useIsShouldVerifyBeforeLimitFlow from '../../../../hooks/useIsShouldVerifyBeforeLimitFlow';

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
  const { isUserSelfExcluded } = useGetIsUserSelfExcluded();
  const { otherSettings = {} } = siteSettings;
  const {
    isMinDateCardCheckDisabled,
    isMaxDateCardCheckDisabled,
    globalDisable: { deposit: disabledDeposit = false } = {}
  } = otherSettings;
  const { currency, limits = {} } = useGetPaymentService(PAYMENT_TYPES.DEPOSIT);

  const isMandatoryLimit = useIsMandatoryLimit();
  const isShouldVerifyBeforeLimitFlow = useIsShouldVerifyBeforeLimitFlow();
  const formattedCurrentCurrency = c.formatCurrencySymbol(currency);
  const { payments = {} } = useOtherSettings();
  const { shouldShowAmountCurrency = false } = payments;

  const { min: minDeposit, max: maxDeposit } = limits;

  const formComponents = [
    {
      type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
      name: 'amount',
      label: 'personalOffice.balance.sw.forms.cardAmount.placeholder',
      size: 'm',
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
        ...(isMandatoryLimit
          ? []
          : [
              {
                type: FORM_VALIDATION_TYPES.MAX_VALIDATOR,
                parameters: [
                  maxDeposit,
                  'balance.deposit.form.maxAmount',
                  [currency]
                ]
              }
            ])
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
      size: 'm',
      iconSize: 's',
      iconLeft: (
        <Icon
          className={styles.icon}
          size="s"
          name="icons/general/credit_card"
        />
      ),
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
          size: 'm',
          noErrorMsg: true,
          specificHighlight: true,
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
          size: 'm',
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
        wrapperClassName: styles.fieldWrapperM,
        containerClassName: styles.rowContainer,
        labelClassName: styles.labelClassName
      }
    },
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      label: 'web.balance.sw.cardName',
      name: 'description',
      size: 'm',
      placeholder: 'web.balance.sw.cardIdentify',
      hint: t('web.balance.sw.cardSymbols'),
      validationTypes: [
        {
          type: FORM_VALIDATION_TYPES.MAX_LENGTH_VALIDATOR,
          parameters: [15]
        }
      ],
      classNames: {
        wrapperClassName: styles.fieldWrapperM,
        labelClassName: styles.labelClassName,
        inputClassName: styles.inputClass
      }
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'personalOffice.balance.sw.deposit.card.casinoUa.makeDeposit',
      classNames: {
        className: `${styles.submitButtonAddCard}`
      },
      ...(depositAmount >= minDeposit && {
        valueParams: [depositAmount, formattedCurrentCurrency]
      }),
      size: 'xl',
      actionType: 'color4',
      disabled:
        disabledDeposit ||
        isMandatoryLimit ||
        isShouldVerifyBeforeLimitFlow ||
        isUserSelfExcluded,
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
