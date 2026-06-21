import { useCallback, useMemo } from 'react';
import { noop } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms';
import { useGetCurrencySymbol } from '@namespace/common';
import {
  CUSTOM_MSG_ERRORS_TYPES,
  DocRequestedMsg,
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { asyncAttempt } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useThemeComponents } from '@namespace/themes';
import { CreateMicrotransactionModal } from '../../../../common/CreateMicrotransactionModal';
import { PaymentFormWrapper } from '../../../../common/PaymentFormWrapper';
import { Tax } from '../../../../common/Tax';
import {
  MODAL_FORM_VIEW_TYPES,
  PAN_TYPE,
  PAYMENT_TYPES
} from '../../../../constants';
import { PAYMENT_SYSTEMS_COMPONENTS_MAP } from '../../../../constants/formComponents';
import {
  NewCard,
  useBCManagement,
  usePaymentFormModal,
  usePaymentMessages,
  useSupportMail
} from '../../../../hooks';
import {
  STORE_PROPS,
  useGetPaymentService,
  usePaymentsStore
} from '../../../../store';
import { FormMethods } from '../../../../types/formMethods';
import { WithdrawPaymentForm } from '../../../../types/withdraw';
import { paymentSystemsMethodsType } from '../constants';
import { shouldUseAtwLimit } from '../utils';

import styles from './index.module.css';

type OnSubmitData = {
  amount: string;
  password?: string;
  cardNumber: string;
};

type WithdrawParams = {
  amount: string;
  cardHash: string;
  password?: string;
};

export const BCWithdrawForm: WithdrawPaymentForm = ({
  onWithdraw,
  isCreatingTransaction,
  isAtw,
  atwInfo
}) => {
  const { t } = useI18n();
  const { BCWithdrawForm: PartnerBCWithdrawForm } = useThemeComponents();
  const { showModal, hideModal, modalTitle, isOpenModal } =
    usePaymentFormModal();

  const { activeServiceId } = usePaymentsStore([STORE_PROPS.ACTIVE_SERVICE_ID]);

  const isWithdraw = true;
  const BCManagement = useBCManagement(isWithdraw);
  const {
    getCardHash,
    selectedCard,
    setSelectedCard,
    cardList,
    isCardsLoaded,
    fetchCards
  } = BCManagement;

  const { paymentServiceMessages, paymentSchemeMessages, bankMessages } =
    usePaymentMessages({
      type: 'withdrawal',
      serviceId: activeServiceId,
      scheme: selectedCard?.scheme,
      bank: selectedCard?.bankName
    });

  const paymentServiceMessage = paymentServiceMessages[0]?.withdrawalMessage;

  const hasSchemeMessage =
    !paymentServiceMessages.length && !!paymentSchemeMessages.length;

  const hasBankMessage =
    !paymentServiceMessages.length &&
    !paymentSchemeMessages.length &&
    !!bankMessages.length;

  const isWallet = selectedCard?.type === PAN_TYPE.WALLET;

  const paymentServiceData = useGetPaymentService(PAYMENT_TYPES.WITHDRAW);
  const {
    currency,
    limits,
    default: defaultServiceValue = '',
    isWithdrawHasDocRequestedNotification = true // true by default only for BC payment method right now, to avoid breaking most of the partners. because this setting was not used before for this payment method.
  } = paymentServiceData;

  const options = useMemo(
    () =>
      isCardsLoaded && cardList
        ? cardList.map(
            ({
              cardNumber,
              cardHash,
              cardMask,
              description = '',
              hasNtf,
              type
            }) => {
              const ntfParams =
                hasNtf && isWithdrawHasDocRequestedNotification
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
              const option = {
                value: type === PAN_TYPE.WALLET ? cardNumber : cardHash,
                title: `${cardMask} ${description}`
              };
              return hasNtf ? { ...ntfParams, ...option } : option;
            }
          )
        : [],
    [cardList, isCardsLoaded, t, isWithdrawHasDocRequestedNotification]
  );

  const {
    payments = {},
    isMinDateCardCheckDisabled,
    isMaxDateCardCheckDisabled,
    isPasswordSkipped
  } = useOtherSettings();
  const {
    isWithdrawalWithCentsAllowed = false,
    globalDisable,
    isMicrotransactionsEnabled
  } = payments;
  const { withdraw: isWithdrawDisabled = false } = globalDisable ?? {};

  const supportMailWithSubject = useSupportMail();

  const { min: minWithdraw, max: maxWithdraw } = limits ?? {};
  const getCurrencySymbol = useGetCurrencySymbol();
  const currencySymbol = getCurrencySymbol(currency);

  const dynamicValues = useMemo(() => {
    if (selectedCard && options?.length) {
      if (selectedCard.type === PAN_TYPE.WALLET) {
        return { cardNumber: selectedCard?.cardNumber };
      }
      return { cardNumber: selectedCard?.cardHash };
    }

    return { cardNumber: '' };
  }, [selectedCard, options]);

  const defaultValues = {
    cardNumber: options?.length ? options[0].value : '',
    amount: defaultServiceValue
  };

  const { hasNtf: hasNotification } = selectedCard ?? {};
  const maxWithdrawValidatorParams = shouldUseAtwLimit({
    isAtw,
    atw: atwInfo?.atw,
    maxWithdraw
  })
    ? [atwInfo?.atw, 'web.balance.withdrawal.atw.error', [atwInfo?.currency]]
    : [maxWithdraw, 'balance.withdraw.form.maxAmount', [currencySymbol]];

  const showAddCardModal = () => {
    showModal(
      t('web.balance.verification.add_new_card'),
      MODAL_FORM_VIEW_TYPES.CREATE_MICROTRANSACTION
    );
  };

  const onChange = useCallback(
    (value: string) => {
      const currentCard = cardList?.find(
        ({ cardHash, type: panType, cardNumber: panNumber }) =>
          panType === PAN_TYPE.WALLET ? panNumber === value : cardHash === value
      );
      setSelectedCard(currentCard || selectedCard);
    },
    [selectedCard, cardList, setSelectedCard]
  );

  const handleSelect = useCallback(
    ({ value }: { value: string }, cb = noop) => {
      if (!value) {
        // handle click on option with button
        cb();
      }
      return value;
    },
    []
  );

  const componentsList: unknown[] = [
    {
      type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
      name: 'amount',
      label: 'personalOffice.balance.sw.forms.withdraw.cardAmount',
      placeholder: t('web.balance.withdrawal.limits.placeholder', [
        minWithdraw,
        maxWithdraw,
        currencySymbol
      ]),
      hint: isAtw
        ? t('web.balance.withdrawal.atw.available', [
            atwInfo?.atw,
            atwInfo?.currency
          ])
        : null,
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
          parameters: maxWithdrawValidatorParams
        }
      ],
      isOnChangeValidation: true,
      classNames: {
        labelClassName: styles.labelClassName
      },
      inputType: 'text',
      disableChangeValueByScroll: true,
      taxComponent: <Tax withAccordion={true} />
    },
    {
      type: FORM_COMPONENTS_TYPES.FORM_ROW,
      label: 'personalOffice.balance.sw.forms.selectCardNumber',
      fields: [
        {
          type: FORM_COMPONENTS_TYPES.CARD_SELECT,
          name: 'cardNumber',
          options,
          resetFieldsOnSelect: ['expiryDate'],
          onChange,
          customSelectHandler: handleSelect,
          onAddCardHandler: isMicrotransactionsEnabled
            ? showAddCardModal
            : undefined,
          hasDesktopSelect: true,
          classNames: {
            labelClassName: styles.labelClassName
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
                isMinDateCardCheckDisabled,
                isMaxDateCardCheckDisabled,
                placeholder: t('web.balance.sw.forms.MmYy'),
                noErrorMsg: true,
                validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
                classNames: {
                  datePickerWrapperClassName: styles.shortFieldWrapper
                }
              }
            ]
          : [])
      ],
      classNames: {
        containerClassName: styles.rowContainer,
        labelClassName: styles.labelClassName
      }
    }
  ];

  if (hasSchemeMessage || hasBankMessage) {
    const message = hasSchemeMessage
      ? paymentSchemeMessages[0]?.withdrawalMessage
      : bankMessages[0]?.withdrawalMessage;

    if (message) {
      componentsList.push({
        type: FORM_COMPONENTS_TYPES.INFO_MESSAGE,
        icon: '',
        label: t(message),
        classNames: {
          wrapperClassName: styles.infoMessage
        }
      });
    }
  }

  if (!isPasswordSkipped) {
    componentsList.push({
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'password',
      label: 'personaloffice.balance.sw.forms.withdraw.password',
      placeholder:
        'personalOffice.balance.sw.forms.withdraw.password.placeholder',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      inputType: 'password',
      isOnChangeValidation: true,
      disableAutocompleteFieldsAbove: true,
      classNames: {
        labelClassName: styles.labelClassName
      },
      'data-role': 'password-input'
    });
  }

  componentsList.push(
    {
      type: FORM_COMPONENTS_TYPES.BONUS_NOTIFICATION
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'balance.deposit.creditCard.makeWithdraw',
      disabled:
        (isWithdrawHasDocRequestedNotification && hasNotification) ||
        isWithdrawDisabled
    }
  );

  const handleSubmit = async (
    { amount, password, cardNumber, ...rest }: OnSubmitData,
    methods: FormMethods
  ) => {
    let hash = cardNumber;
    let reqError;

    if (isWallet) {
      const [requestError, response] = await asyncAttempt(getCardHash, {
        cardNumber,
        ...rest
      } as NewCard);
      hash = response?.cardHash || '';
      reqError = requestError;
    }

    if (!reqError) {
      const withdrawParams: WithdrawParams = {
        amount,
        cardHash: hash
      };

      if (!isPasswordSkipped) {
        withdrawParams.password = password;
      }

      await onWithdraw(withdrawParams, { methods });
    }
  };

  if (PartnerBCWithdrawForm) {
    return (
      <PartnerBCWithdrawForm
        handleSubmit={handleSubmit}
        BCManagement={BCManagement}
        onChange={onChange}
        options={options}
        handleSelect={handleSelect}
        paymentServiceData={paymentServiceData}
        isCreatingTransaction={isCreatingTransaction}
        isWallet={isWallet}
      />
    );
  }

  return (
    <PaymentFormWrapper
      hasInfoMessage={false}
      isUserCardsLoaded={isCardsLoaded}
      cardList={cardList}
      activePaymentName={paymentSystemsMethodsType.BANK_CARD_PS}
      isLoading={!isCardsLoaded}
      isMicrotransactionsEnabled={isMicrotransactionsEnabled}
      paymentServiceMessage={paymentServiceMessage}
      customServiceWrapper={
        paymentServiceMessage ? styles.customServiceWrapper : undefined
      }
    >
      <FormBuilder
        wrapperClassName={styles.wrapperForm}
        components={componentsList}
        componentsMap={PAYMENT_SYSTEMS_COMPONENTS_MAP}
        onSubmit={handleSubmit}
        formConfig={{ mode: 'onBlur', defaultValues }}
        formProps={{ isLoading: isCreatingTransaction, dynamicValues }}
      />
      {isMicrotransactionsEnabled && isOpenModal && (
        <CreateMicrotransactionModal
          title={modalTitle}
          hideModal={hideModal}
          fetchCards={fetchCards}
        />
      )}
    </PaymentFormWrapper>
  );
};
