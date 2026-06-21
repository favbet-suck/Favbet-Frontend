import { AText } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import {
  CUSTOM_MSG_ERRORS_TYPES,
  DocRequestedMsg,
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';
import {
  getCardIssuer,
  PAYMENT_SYSTEMS_COMPONENTS_MAP_BC_FORM,
  PaymentFormWrapper,
  paymentSystemsMethodsType,
  Tax,
  useGetServiceProperties,
  useSupportMail
} from '@namespace/payments-sw';

import styles from './index.module.css';

export const BCWithdrawForm = (props) => {
  const { t } = useI18n();

  const {
    handleSubmit,
    BCManagement,
    onChange,
    options,
    handleSelect,
    paymentServiceData,
    isCreatingTransaction,
    isWallet
  } = props;

  const { selectedCard, cardList, isCardsLoaded } = BCManagement;

  const {
    payments = {},
    isMinDateCardCheckDisabled,
    isMaxDateCardCheckDisabled,
    globalDisable: { withdraw: disabledWithdraw = false } = {}
  } = useOtherSettings();
  const { amount: withdrawAmount } = useGetServiceProperties();
  const {
    isWithdrawalWithCentsAllowed = false,
    shouldShowAmountCurrency = false
  } = payments;

  const {
    currency,
    limits = {},
    default: defaultServiceValue = ''
  } = paymentServiceData;
  const { min: minWithdraw, max: maxWithdraw } = limits;
  const supportMailWithSubject = useSupportMail();

  const defaultValues = {
    cardNumber: options?.length ? options[0].value : '',
    amount: defaultServiceValue
  };

  const updatedCards = options
    ? options.map((option) => {
        const cardType = getCardIssuer(option.title);
        if (cardType) {
          return {
            ...option,
            iconElement: (
              <Image
                name={`payments/${cardType}`}
                alt={cardType}
                className={styles.paymentsLogo}
              />
            )
          };
        }
        return option;
      })
    : false;

  const { hasNtf: hasNotification } = selectedCard ?? {};

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
      name: 'amount',
      size: 'm',
      label: 'personalOffice.balance.sw.forms.withdraw.cardAmount',
      placeholder:
        'personalOffice.balance.sw.forms.withdraw.cardAmount.placeholder',
      currency: shouldShowAmountCurrency ? currency : '',
      icon: <AText color="input_txt_placeholder">{currency}</AText>,
      iconSize: 'l',
      hint: t('personalOffice.balance.sw.forms.cardAmount.casinoUa.hint', [
        minWithdraw,
        maxWithdraw,
        withdrawAmount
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
            [currency]
          ]
        },
        {
          type: FORM_VALIDATION_TYPES.MAX_VALIDATOR,
          parameters: [
            maxWithdraw,
            'balance.withdraw.form.maxAmount',
            [currency]
          ]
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
      taxComponent: (
        <Tax
          withAccordion={true}
          textColor="po_txt_color_1"
          textSize="s"
          wrapperClassNames={{
            containerClassName: styles.wrapperContainer
          }}
        />
      )
    },
    {
      type: FORM_COMPONENTS_TYPES.CARD_SELECT,
      name: 'cardNumber',
      label: 'pankeeper.label.selectcard',
      size: 'm',
      contentSize: 's',
      options: updatedCards,
      resetFieldsOnSelect: ['expiryDate'],
      onChange,
      customSelectHandler: handleSelect,
      hasDesktopSelect: true,
      classNames: {
        containerClassName: styles.fieldsWrapper,
        labelClassName: styles.labelClass
      },
      additionSelectStyles: {
        triggerContentClass: styles.inputClass,
        inputClassName: styles.inputClass,
        arrowColor: styles.arrow
      },
      additionSelectOptionStyle: {
        item: styles.item,
        activeTitle: styles.activeCheck
      },
      validationTypesMsgs: {
        [CUSTOM_MSG_ERRORS_TYPES.DOC_REQUESTED]: (
          <DocRequestedMsg email={supportMailWithSubject} />
        )
      },
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        {
          type: FORM_VALIDATION_TYPES.DOC_REQUESTED,
          parameters: [options, CUSTOM_MSG_ERRORS_TYPES.DOC_REQUESTED]
        }
      ]
    },
    ...(isWallet
      ? [
          {
            type: FORM_COMPONENTS_TYPES.CARD_EXPIRATION_DATE,
            name: 'expiryDate',
            size: 'm',
            isMinDateCardCheckDisabled,
            isMaxDateCardCheckDisabled,
            placeholder: 'MM/YY',
            noErrorMsg: true,
            specificHighlight: true,
            extraPadding: true,
            validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
            classNames: {
              datePickerWrapperClassName: styles.fieldWrapper
            }
          }
        ]
      : [])
  ];

  componentsList.push({
    type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
    value: 'balance.deposit.creditCard.makeWithdraw',
    isNextButton: true,
    size: 'xl',
    disabled: disabledWithdraw || hasNotification,
    enableIsValid: true
  });

  return (
    <>
      <PaymentFormWrapper
        customFormWrapper={styles.wrapper}
        hasInfoMessage={false}
        isUserCardsLoaded={isCardsLoaded}
        haveServiceProperties={false}
        cardList={cardList}
        activePaymentName={paymentSystemsMethodsType.BANK_CARD_PS}
        isLoading={!isCardsLoaded}
      >
        <FormBuilder
          wrapperClassName={styles.wrapperForm}
          components={componentsList}
          componentsMap={PAYMENT_SYSTEMS_COMPONENTS_MAP_BC_FORM}
          onSubmit={handleSubmit}
          formConfig={{ mode: 'onBlur', defaultValues }}
          formProps={{ isLoading: isCreatingTransaction }}
        />
      </PaymentFormWrapper>
    </>
  );
};
