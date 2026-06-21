import { useCallback, useEffect, useMemo, useState } from 'react';
import { noop } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms';
import { useGetCurrencySymbol } from '@namespace/common';
import {
  CUSTOM_MSG_ERRORS_TYPES,
  DocRequestedMsg,
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder,
  useFormMethods
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
// import { Icon, Image } from '@namespace/icons2';
import {
  createWithdrawCardListOptions,
  MODAL_FORM_VIEW_TYPES,
  PAYMENT_TYPES,
  PaymentFormWrapper,
  paymentSystemsComponentsMap,
  STORE_PROPS,
  Tax,
  useGetPaymentMethod,
  usePaymentFormModal,
  usePaymentsStore,
  useSupportMail,
  useTokens
} from '@namespace/payments-sw';
import { PaymentFormModal } from '../../../../common/PaymentFormModal';
import { AddNewCardModal } from './components/AddNewCardModal';

import styles from './index.module.css';

const { USER_TOKENS } = STORE_PROPS;

const isNeedSuccessDeposit = false;

const P2PWithdrawPaymentMethodForm = ({
  onWithdraw,
  isCreatingTransaction
}) => {
  const { t } = useI18n();

  const {
    currency,
    limits,
    isWithdrawHasDocRequestedNotification,
    isPasswordRequired
  } = useGetPaymentMethod(PAYMENT_TYPES.WITHDRAW);

  const { isFetchingCards, onAddToken } = useTokens(
    PAYMENT_TYPES.WITHDRAW,
    'paymentTokenObject',
    isNeedSuccessDeposit
  );

  const { userTokens = [] } = usePaymentsStore([USER_TOKENS]);

  const { showModal, hideModal, modalTitle, isOpenModal } =
    usePaymentFormModal();

  const { min: minWithdraw, max: maxWithdraw } = limits ?? {};

  const getCurrencySymbol = useGetCurrencySymbol();
  const currencySymbol = getCurrencySymbol(currency);

  const defaultValues = {
    selectedToken: userTokens?.length ? userTokens[0].paymentToken : '',
    token: '',
    amount: ''
  };

  const [selectedToken, setSelectedToken] = useState(
    defaultValues.selectedToken
  );

  const dynamicValues = useMemo(
    () => ({
      selectedToken: userTokens?.length ? userTokens[0].paymentToken : ''
    }),
    [userTokens]
  );

  const formMethods = useFormMethods({ defaultValues, dynamicValues });
  const { watch } = formMethods;
  const currentAmount = watch('amount');
  const currentSelectedToken = watch('selectedToken');

  useEffect(() => {
    setSelectedToken(currentSelectedToken);
  }, [currentSelectedToken]);

  const cardListOptions = useMemo(
    () =>
      createWithdrawCardListOptions({
        userTokens,
        styles,
        t,
        isWithdrawHasDocRequestedNotification
      }),
    [userTokens, isWithdrawHasDocRequestedNotification, t]
  );

  const { payments = {} } = useOtherSettings();
  const { isWithdrawalWithCentsAllowed = false } = payments;
  const supportMailWithSubject = useSupportMail();

  const onChange = useCallback(
    (token) => {
      if (token) {
        return token;
      }

      return selectedToken;
    },
    [selectedToken]
  );

  const handleSelect = useCallback(
    ({ value }, cb = noop) => {
      if (!value) {
        cb();
        return selectedToken;
      }
      return value;
    },
    [selectedToken]
  );

  const showAddCardModal = () => {
    showModal(t('personaloffice.balance.add.card'), MODAL_FORM_VIEW_TYPES.ADD);
  };

  const secondControl = !userTokens?.length
    ? {
        type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
        name: 'token',
        label: 'personalOffice.balance.sw.forms.cardNumber',
        placeholder: 'XXXX - XXXX - XXXX - XXXX',
        mask: '9999 - 9999 - 9999 - 9999',
        maskChar: '',
        validationTypes: [
          FORM_VALIDATION_TYPES.CREDIT_CARD_NUMBER_VALIDATOR,
          FORM_VALIDATION_TYPES.REQUIRED
        ],
        classNames: {
          containerClassName: styles.inputWrapper,
          labelClassName: styles.labelClass
        }
      }
    : {
        label: 'web.balance.sw.add.select.card',
        type: FORM_COMPONENTS_TYPES.CARD_SELECT,
        name: 'selectedToken',
        validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
        options: cardListOptions,
        customSelectHandler: handleSelect,
        onAddCardHandler: showAddCardModal,
        onChange,
        hasDesktopSelect: true,
        iconDropDownName: 'icons/general/nav/down',
        icon: 'icons/general/add',
        iconColor: 'input_dropdown_txt_1',
        additionSelectStyles: {
          triggerContentClass: styles.triggerStyle,
          arrowColor: styles.arrow
        },
        additionSelectOptionStyle: {
          item: styles.item,
          activeTitle: styles.activeCheck
        },
        classNames: {
          containerClassName: styles.fieldsWrapper,
          labelClassName: styles.labelClass
        },
        ...(isWithdrawHasDocRequestedNotification && {
          enableInstantFieldValidation: true,
          validationTypesMsgs: {
            [CUSTOM_MSG_ERRORS_TYPES.DOC_REQUESTED]: (
              <DocRequestedMsg email={supportMailWithSubject} />
            )
          },
          validationTypes: [
            {
              type: FORM_VALIDATION_TYPES.DOC_REQUESTED,
              parameters: [
                cardListOptions,
                CUSTOM_MSG_ERRORS_TYPES.DOC_REQUESTED
              ]
            }
          ]
        })
      };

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
      classNames: {
        containerClassName: styles.inputWrapper,
        buttonClassName: styles.autoAmountButton,
        hintClassName: styles.hintClassName,
        hintErrorClassName: styles.hintErrorClassName,
        labelClassName: styles.labelClass
      },
      taxComponent: <Tax withAccordion={true} />
    },
    secondControl,
    ...(isPasswordRequired
      ? [
          {
            type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
            name: 'password',
            label: 'personaloffice.balance.sw.forms.withdraw.password',
            placeholder:
              'personalOffice.balance.sw.forms.withdraw.password.placeholder',
            validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
            inputType: 'password',
            isOnChangeValidation: true,
            'data-role': 'password-input',
            classNames: {
              containerClassName: styles.inputWrapper,
              labelClassName: styles.labelClass
            }
          }
        ]
      : []),
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'balance.deposit.creditCard.makeWithdraw',
      size: 'xl',
      classNames: {
        className: styles.submitButton
      },
      enableIsValid: true
    }
  ];

  const onSubmit = async (
    { amount, password, selectedToken: selectedTokenValue, token },
    methods
  ) => {
    let tokenValue = selectedTokenValue;
    if (!tokenValue) {
      const { paymentToken } = await onAddToken(
        {
          type: 'card',
          cardNumber: token.replace(/\D/g, '')
        },
        noop,
        'v2'
      );
      tokenValue = paymentToken;
    }
    if (tokenValue) {
      await onWithdraw(
        {
          amount,
          password,
          paymentToken: tokenValue
        },
        { methods }
      );
    }
  };

  return (
    <PaymentFormWrapper
      isLoading={isFetchingCards}
      isNeedSuccessDeposit={false}
      customInfoMessage="web.balance.withdrawal.avepay.attentionMessage"
      customFormWrapper={styles.wrapper}
    >
      <FormBuilder
        wrapperClassName={styles.wrapperForm}
        components={componentsList}
        onSubmit={onSubmit}
        componentsMap={paymentSystemsComponentsMap}
        formConfig={{ mode: 'onBlur', defaultValues }}
        formProps={{ isLoading: isCreatingTransaction, dynamicValues }}
        formMethods={formMethods}
      />
      {isOpenModal && (
        <PaymentFormModal
          isOpen={isOpenModal}
          title={modalTitle}
          hideModal={hideModal}
          modalType={MODAL_FORM_VIEW_TYPES.ADD}
        >
          <AddNewCardModal
            amount={currentAmount}
            title={modalTitle}
            hideModal={hideModal}
            onSubmit={onSubmit}
            isCreatingTransaction={isCreatingTransaction}
          />
        </PaymentFormModal>
      )}
    </PaymentFormWrapper>
  );
};

export default P2PWithdrawPaymentMethodForm;
