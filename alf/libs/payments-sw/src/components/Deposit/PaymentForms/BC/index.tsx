import { FC, useCallback, useMemo, useState } from 'react';
import clsx from 'clsx';
import { noop } from 'lodash-es';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { BonusSlider } from '@namespace/bonuses';
import { useOtherSettings } from '@namespace/cms';
import { useGetCurrencySymbol } from '@namespace/common';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { asyncAttempt } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useThemeComponents } from '@namespace/themes';
import { Card } from '../../../../api/bankCard/types';
import { PaymentFormModal } from '../../../../common/PaymentFormModal';
import { PaymentFormWrapper } from '../../../../common/PaymentFormWrapper';
import {
  FINGERPRINT_REQUIRED_SIDS,
  MODAL_FORM_VIEW_TYPES,
  PAYMENT_TYPES,
  SETTINGS_ACTION_TYPES
} from '../../../../constants';
import { PAYMENT_SYSTEMS_COMPONENTS_MAP } from '../../../../constants/formComponents';
import {
  useBCManagement,
  useGetDefaultDepositAmount,
  usePaymentFormModal,
  usePaymentMessages
} from '../../../../hooks';
import {
  STORE_PROPS,
  useGetPaymentService,
  usePaymentsStore
} from '../../../../store';
import { DepositPaymentFormProps } from '../../../../types/depositPaymentForm';
import { isWallet, isWalletType } from '../../../../utils';
import AddCardForm from './components/AddCardForm';
import { AddCardFormDefaultValues } from './components/AddCardForm/types';
import AddDetailsForm from './components/AddDetailsForm';
import { AddDetailsFormDefaultValues } from './components/AddDetailsForm/types';
import DeleteForm from './components/DeleteForm';
import EditForm from './components/EditForm';
import { EditFormDefaultValues } from './components/EditForm/types';
import { isCardHolderNameRequired } from './utils';

import styles from './index.module.css';

export type BCDepositFormProps = Omit<
  DepositPaymentFormProps,
  'shouldShowAmountCurrency'
>;

type ShowModalParams = {
  amount: number;
};

type DepositPayload = {
  amount: number;
  cardHash: string;
  screenHeight?: number;
  screenWidth?: number;
};

type OnSubmitData = {
  amount: number;
  cardNumber: string;
  cvv: string;
  expiryDate: string;
  description: string;
};

type ModalFormDefaultValues =
  | AddCardFormDefaultValues
  | AddDetailsFormDefaultValues
  | EditFormDefaultValues;

const MODAL_FORM_COMPONENTS = {
  [MODAL_FORM_VIEW_TYPES.ADD]: AddCardForm,
  [MODAL_FORM_VIEW_TYPES.INFO]: AddDetailsForm,
  [MODAL_FORM_VIEW_TYPES.DELETE]: DeleteForm,
  [MODAL_FORM_VIEW_TYPES.EDIT]: EditForm
};

export const BCDepositForm: FC<BCDepositFormProps> = ({
  onDeposit,
  isCreatingTransaction
}) => {
  const { BCDepositForm: PartnerBCDepositForm } = useThemeComponents();
  const { recommendedDepositAmount, activeServiceId } = usePaymentsStore([
    STORE_PROPS.RECOMMENDED_DEPOSIT_AMOUNT,
    STORE_PROPS.ACTIVE_SERVICE_ID
  ]);
  const { payments } = useOtherSettings();
  const { globalDisable } = payments ?? {};
  const { deposit: isDepositDisabled = false } = globalDisable ?? {};

  const { t } = useI18n();
  const logAmplitude = useLogAmplitude();

  const isHolderNameRequired = isCardHolderNameRequired(
    activeServiceId as number
  );

  const BCManagement = useBCManagement();

  const {
    getCardHash,
    deleteCard,
    updateCard,
    setSelectedCard,
    selectedCard,
    cardList,
    isCardsLoaded
  } = BCManagement;

  const { paymentServiceMessages, paymentSchemeMessages, bankMessages } =
    usePaymentMessages({
      type: 'deposit',
      serviceId: activeServiceId,
      scheme: selectedCard?.scheme,
      bank: selectedCard?.bankName
    });

  const paymentServiceMessage = paymentServiceMessages[0]?.depositMessage;

  const hasSchemeMessage =
    !paymentServiceMessages.length &&
    !!paymentSchemeMessages[0]?.depositMessage;

  const hasBankMessage =
    !paymentServiceMessages.length &&
    !paymentSchemeMessages.length &&
    !!bankMessages[0]?.depositMessage;

  const isSelectedCardWallet = isWallet(selectedCard);

  const options = useMemo(
    () =>
      isCardsLoaded && cardList
        ? cardList.map((card) => {
            const {
              cardNumber,
              cardHash,
              cardMask,
              description = '',
              type
            } = card;
            return {
              value: isWalletType(type) ? cardNumber : cardHash,
              title: `${cardMask} ${description}`
            };
          })
        : [],
    [cardList, isCardsLoaded]
  );

  const paymentServiceData = useGetPaymentService(PAYMENT_TYPES.DEPOSIT);
  const {
    preset,
    currency,
    limits,
    lastDepositAmount = '',
    hasBonus = false
  } = paymentServiceData;
  const getCurrencySymbol = useGetCurrencySymbol();
  const currencySymbol = getCurrencySymbol(currency);

  const { min: minDeposit, max: maxDeposit } = limits ?? {};
  const defaultDepositAmount = useGetDefaultDepositAmount(lastDepositAmount);
  const defaultServiceValue = recommendedDepositAmount ?? defaultDepositAmount;

  const defaultValues = {
    cardNumber: options?.length ? options[0].value : '',
    amount: defaultServiceValue
  };

  const paymentFormModalData = usePaymentFormModal();
  const [shouldValidateOnOpen, setShouldValidateOnOpen] = useState(false);

  const { showModal, hideModal, modalTitle, isOpenModal, modalType } =
    paymentFormModalData;

  const {
    cardNumber,
    cardMask,
    description,
    expMonth,
    expYear,
    cardHolderName
  } = selectedCard ?? {};

  const [modalFormDefaultValues, setModalFormDefaultValues] =
    useState<ModalFormDefaultValues>({} as ModalFormDefaultValues);

  const closeModal = () => {
    setShouldValidateOnOpen(false);
    hideModal();
  };

  const showAddCardModal = ({ amount }: ShowModalParams) => {
    setModalFormDefaultValues({ amount });
    showModal(t('personaloffice.balance.add.card'), MODAL_FORM_VIEW_TYPES.ADD);
  };

  const showAddDetailsModal = ({ amount }: ShowModalParams) => {
    setModalFormDefaultValues({ amount, cardMask });
    showModal(
      t('web.monowallet.balance.cardDetails'),
      MODAL_FORM_VIEW_TYPES.INFO
    );
  };

  const componentsList: unknown[] = [
    {
      type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
      name: 'amount',
      label: 'personalOffice.balance.sw.forms.cardAmount',
      placeholder: t('web.balance.deposit.limits.placeholder', [
        minDeposit,
        maxDeposit,
        currencySymbol
      ]),
      'data-role': 'amount-input',
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        FORM_VALIDATION_TYPES.AMOUNT,
        {
          type: FORM_VALIDATION_TYPES.MIN_VALIDATOR,
          parameters: [
            minDeposit,
            'balance.deposit.form.minAmount',
            [currencySymbol]
          ]
        },
        {
          type: FORM_VALIDATION_TYPES.MAX_VALIDATOR,
          parameters: [
            maxDeposit,
            'balance.deposit.form.maxAmount',
            [currencySymbol]
          ]
        }
      ],
      isOnChangeValidation: true,
      classNames: {
        containerClassName: styles.amountFieldWrapper,
        buttonClassName: styles.autoAmountButton,
        autoAmountClassName: styles.autoAmountWrapper,
        labelClassName: styles.labelClassName
      },
      autoAmount: preset,
      inputType: 'text',
      disableChangeValueByScroll: true,
      analyticAction: LOG_ACTIONS.DEPOSIT_AMOUNT_ENTERED
    }
  ];

  const handleSelect = useCallback(
    ({ value: v }: { value: string }, cb = noop) => {
      const { cardHash, cardNumber: panNumber } = selectedCard as Card;
      const selectedCardValue = cardHash || panNumber;
      if (!v) {
        // handle click on option with button
        cb();
        return selectedCardValue;
      }
      return v;
    },
    [selectedCard]
  );

  const onChange = useCallback(
    (value: string) => {
      const currentCard = cardList?.find(
        ({ cardHash, type: panType, cardNumber: panNumber }) =>
          isWalletType(panType) ? panNumber === value : cardHash === value
      );
      if (selectedCard && selectedCard !== currentCard) {
        logAmplitude({ actionName: LOG_ACTIONS.DEPOSIT_CHANGE_CARD });
      }
      setSelectedCard(currentCard || selectedCard);
    },
    [cardList, setSelectedCard, selectedCard, logAmplitude]
  );

  const rowFields: unknown[] = [
    {
      type: FORM_COMPONENTS_TYPES.CARD_SELECT,
      name: 'cardNumber',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      options,
      resetFieldsOnSelect: ['cvv'],
      dependedOnFieldName: 'amount',
      customSelectHandler: handleSelect,
      onAddCardHandler: showAddCardModal,
      onChange
    }
  ];

  const cvvField = {
    type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
    label: t('web.balance.sw.forms.CVV'),
    name: 'cvv',
    mask: '999',
    maskChar: '',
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
  };

  if (!isSelectedCardWallet) {
    rowFields.push(cvvField);
  }

  const showDeleteModal = () => {
    showModal(t('web.pankeeper.delete.card'), MODAL_FORM_VIEW_TYPES.DELETE);
  };
  const showEditModal = () => {
    setModalFormDefaultValues({
      cardMask,
      cardHolderName,
      description,
      expiryDate: expMonth ? `${expMonth}/${expYear}` : null
    } as EditFormDefaultValues);
    showModal(t('web.pankeeper.edit.card'), MODAL_FORM_VIEW_TYPES.EDIT);
  };

  const deleteAction = {
    actionType: SETTINGS_ACTION_TYPES.DELETE,
    cb: showDeleteModal
  };
  const editAction = {
    actionType: SETTINGS_ACTION_TYPES.EDIT,
    cb: showEditModal
  };
  const closeAction = {
    actionType: SETTINGS_ACTION_TYPES.CLOSE
  };

  const actions: unknown[] = [deleteAction];
  if (!isSelectedCardWallet) {
    actions.push(editAction);
  }
  actions.push(closeAction);

  const settingsField = {
    type: FORM_COMPONENTS_TYPES.TOKEN_SETTINGS,
    actions
  };

  const cardListRow = {
    type: FORM_COMPONENTS_TYPES.FORM_ROW,
    label: 'web.balance.sw.add.select.card',
    fields: [...rowFields, settingsField],
    classNames: {
      wrapperClassName: styles.fieldWrapperM,
      containerClassName: styles.rowContainer,
      labelClassName: styles.labelClassName
    }
  };

  if (options?.length) {
    componentsList.push(cardListRow);
  }

  if (hasSchemeMessage || hasBankMessage) {
    const message = hasSchemeMessage
      ? paymentSchemeMessages[0]?.depositMessage
      : bankMessages[0]?.depositMessage;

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

  componentsList.push(
    {
      type: FORM_COMPONENTS_TYPES.EXTERNAL_COMPONENT,
      children: <BonusSlider hasBonus={hasBonus} />
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'balance.deposit.creditCard.makeDeposit',
      classNames: {
        className: `${styles.submitButton}`
      },
      analyticAction: LOG_ACTIONS.DEPOSIT_CLICK_DEPOSIT_BTN,
      disabled: isDepositDisabled
    }
  );

  const handleSubmit = async (
    { amount, ...rest }: OnSubmitData = {} as OnSubmitData
  ) => {
    setShouldValidateOnOpen(false);
    logAmplitude({
      actionName: LOG_ACTIONS.DEPOSIT_SUBMIT,
      attributes: {
        deposit_amount: Number(amount),
        ...(activeServiceId && {
          service_id: activeServiceId
        })
      }
    });
    if (modalType === MODAL_FORM_VIEW_TYPES.DELETE) {
      return await deleteCard();
    }
    if (modalType === MODAL_FORM_VIEW_TYPES.EDIT) {
      return await updateCard(rest);
    }
    if (
      isHolderNameRequired &&
      !cardHolderName &&
      modalType !== MODAL_FORM_VIEW_TYPES.ADD
    ) {
      setShouldValidateOnOpen(true);
      return showEditModal();
    }
    const { cardNumber: card, ...restData } = rest;
    // in case of no cardNumber parameter it should be taken from selected card for retrieving cardHash
    const data = card ? rest : { cardNumber, ...restData };
    const [requestError, { cardHash = '' } = {}] = await asyncAttempt(
      getCardHash,
      data as {
        cvv: string;
        expiryDate: string;
        description: string;
        cardNumber: string;
      }
    );

    if (!requestError) {
      const depositPayload: DepositPayload = {
        amount,
        cardHash
      };

      if (FINGERPRINT_REQUIRED_SIDS.includes(activeServiceId as number)) {
        depositPayload.screenHeight = window.screen.height;
        depositPayload.screenWidth = window.screen.width;
      }

      return await onDeposit(depositPayload, t('balance.deposit.form.success'));
    }
    return requestError;
  };

  const onSubmit = async (data: OnSubmitData) => {
    if (!options?.length) {
      return showAddCardModal(data);
    }
    if (isSelectedCardWallet) {
      return showAddDetailsModal(data);
    }
    return handleSubmit(data);
  };

  const ModalFormComponent = MODAL_FORM_COMPONENTS[modalType];

  if (PartnerBCDepositForm) {
    return (
      <PartnerBCDepositForm
        options={options}
        handleSubmit={handleSubmit}
        onSubmit={onSubmit}
        onChange={onChange}
        handleSelect={handleSelect}
        paymentFormModalData={paymentFormModalData}
        paymentServiceData={paymentServiceData}
        BCManagement={BCManagement}
        isCreatingTransaction={isCreatingTransaction}
        isSelectedCardWallet={isSelectedCardWallet}
        showDeleteModal={showDeleteModal}
        showEditModal={showEditModal}
        showAddCardModal={showAddCardModal}
        modalFormDefaultValues={modalFormDefaultValues}
      />
    );
  }

  return (
    <PaymentFormWrapper
      hasInfoMessage={false}
      haveServiceProperties={false}
      isLoading={!isCardsLoaded}
      paymentServiceMessage={paymentServiceMessage}
      customFormWrapper={clsx(
        paymentServiceMessage && styles.customFormWrapper
      )}
    >
      {isOpenModal && (
        <PaymentFormModal
          data-role={modalType}
          title={modalTitle}
          hideModal={closeModal}
        >
          <ModalFormComponent
            defaultValues={
              modalFormDefaultValues as Required<
                AddCardFormDefaultValues &
                  AddDetailsFormDefaultValues &
                  EditFormDefaultValues
              >
            } // TODO: investigate how to replace with type guard or other alternative
            hideModal={closeModal}
            handleSubmit={handleSubmit}
            isCreatingTransaction={isCreatingTransaction}
            isHolderNameRequired={isHolderNameRequired}
            shouldValidateOnOpen={isHolderNameRequired && shouldValidateOnOpen}
          />
        </PaymentFormModal>
      )}
      <FormBuilder
        wrapperClassName={styles.wrapperForm}
        components={componentsList}
        componentsMap={PAYMENT_SYSTEMS_COMPONENTS_MAP}
        onSubmit={onSubmit}
        formConfig={{ mode: 'onBlur', defaultValues }}
        formProps={{ isLoading: isCreatingTransaction }}
      />
    </PaymentFormWrapper>
  );
};
