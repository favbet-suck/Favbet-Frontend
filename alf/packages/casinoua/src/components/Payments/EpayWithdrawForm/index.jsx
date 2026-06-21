import { useMemo } from 'react';
import { AText, Overlay } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { CommonLoader } from '@namespace/common';
import {
  CUSTOM_MSG_ERRORS_TYPES,
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { Icon, Image } from '@namespace/icons2';
import {
  PAYMENT_TYPES,
  PaymentFormWrapper,
  paymentSystemsComponentsMap,
  paymentSystemsMethodsType,
  STORE_PROPS,
  useGetPaymentService,
  useGetServiceProperties,
  usePaymentsStore,
  useTokens
} from '@namespace/payments-sw';
import { UATax } from './components/UATax';

import styles from './index.module.css';

const { USER_TOKENS } = STORE_PROPS;

const EpayWithdrawForm = ({
  onWithdraw,
  isCreatingTransaction,
  shouldShowAmountCurrency
}) => {
  const { t } = useI18n();
  const userTokens = usePaymentsStore(USER_TOKENS);
  const { isFetchingCards } = useTokens(PAYMENT_TYPES.WITHDRAW);
  const {
    default: defaultServiceValue,
    currency,
    limits = {},
    supportMail = 'support@casino.ua'
  } = useGetPaymentService(PAYMENT_TYPES.WITHDRAW);

  const { min: minWithdraw, max: maxWithdraw } = limits;

  const { amount: withdrawAmount } = useGetServiceProperties();

  const defaultValues = {
    selectedToken: userTokens?.length ? userTokens[0].paymentToken : '',
    amount: defaultServiceValue
  };

  const cardListOptions = useMemo(() => {
    if (userTokens?.length) {
      return userTokens.map(({ hasNtf, name, paymentToken }) => {
        const params = hasNtf
          ? {
              hasNtf,
              ntf: t(
                'personaloffice.balance.sw.forms.selectcardnumber.additionalVerificationNeeded.info'
              ),
              iconElement: (
                <Icon
                  className={styles.dropDownIcon}
                  name="icons/general/state/in-process"
                  color="input_error_txt"
                  size="s"
                />
              )
            }
          : {};
        return {
          ...params,
          title: name,
          value: paymentToken,
          iconElement: (
            <Image
              className={styles.icon}
              width="16px"
              height="16px"
              name="payments/Visa-Mastercard_vert_dark"
            />
          )
        };
      });
    }
    return [];
  }, [t, userTokens]);

  const docRequestErrorLink = `mailto: ${supportMail}`;

  const {
    payments = {},
    globalDisable: { withdraw: disabledWithdraw = false } = {}
  } = useOtherSettings();
  const { isWithdrawalWithCentsAllowed = false } = payments;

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
        <UATax classNames={{ wrapperClassName: styles.inputWrapper }} />
      )
    },
    {
      type: FORM_COMPONENTS_TYPES.SELECT,
      name: 'selectedToken',
      size: 'm',
      hasDesktopSelect: true,
      label: 'personalOffice.balance.sw.forms.selectCardNumber',
      placeholder:
        'personalOffice.balance.sw.forms.selectCardNumber.placeholder',
      options: cardListOptions,
      enableInstantFieldValidation: true,
      iconDropDownName: 'icons/general/nav/arrow-down',
      arrowSize: 'xs',
      classNames: {
        containerClassName: styles.fieldsWrapper,
        labelClassName: styles.labelClass
      },
      additionSelectStyles: {
        triggerContentClass: styles.triggerStyle,
        arrowColor: styles.arrow
      },
      additionSelectOptionStyle: {
        item: styles.item,
        activeTitle: styles.activeCheck
      },
      validationTypesMsgs: {
        [CUSTOM_MSG_ERRORS_TYPES.DOC_REQUESTED]: (
          <>
            {t(
              'personalOffice.balance.sw.forms.selectCardNumber.additionalVerificationNeeded.warning'
            )}
            <AText
              breed="R"
              size="s"
              component="a"
              color="input_error_txt"
              href={docRequestErrorLink}
              className={styles.link}
            >
              {supportMail}
            </AText>
          </>
        )
      },
      validationTypes: [
        {
          type: FORM_VALIDATION_TYPES.DOC_REQUESTED,
          parameters: [cardListOptions, CUSTOM_MSG_ERRORS_TYPES.DOC_REQUESTED]
        }
      ]
    },
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'password',
      size: 'm',
      label: 'personalOffice.balance.sw.forms.withdraw.password',
      placeholder:
        'personalOffice.balance.sw.forms.withdraw.password.placeholder',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      inputType: 'password',
      classNames: {
        wrapperClassName: styles.inputWrapper,
        hintClassName: styles.hintClassName,
        hintErrorClassName: styles.hintErrorClassName,
        labelClassName: styles.labelClass
      },
      disableAutocompleteFieldsAbove: true
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'personalOffice.balance.sw.forms.withdraw.creditCard.makeWithdraw',
      classNames: {
        className: `${styles.submitButton}`
      },
      isNextButton: true,
      size: 'xl',
      enableIsValid: true,
      enableIsDirty: true,
      dirtyFields: Object.keys(defaultValues),
      defaultValues,
      disabled: disabledWithdraw
    }
  ];

  const onSubmit = async ({ amount, password, selectedToken }, methods) => {
    await onWithdraw(
      {
        amount,
        password,
        paymentToken: selectedToken
      },
      { methods }
    );
  };

  if (isFetchingCards) {
    return (
      <Overlay>
        <CommonLoader />
      </Overlay>
    );
  }

  return (
    <PaymentFormWrapper
      customFormWrapper={styles.wrapper}
      activePaymentName={paymentSystemsMethodsType.BANK_CARD_PS}
      hasInfoMessage={false}
      isUserCardsLoaded={true}
      haveServiceProperties={false}
    >
      <FormBuilder
        wrapperClassName={styles.wrapperForm}
        components={componentsList}
        onSubmit={onSubmit}
        componentsMap={paymentSystemsComponentsMap}
        formConfig={{ mode: 'onChange', defaultValues }}
        formProps={{ isLoading: isCreatingTransaction }}
      />
    </PaymentFormWrapper>
  );
};

export default EpayWithdrawForm;
