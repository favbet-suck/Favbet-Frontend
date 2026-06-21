import { useState } from 'react';
import { BonusSlider } from '@namespace/bonuses';
import { useOtherSettings } from '@namespace/cms';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { getLocalStorageValue, LOCAL_STORAGE_KEYS } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';
import {
  getCardIssuer,
  MODAL_FORM_VIEW_TYPES,
  PAYMENT_SYSTEMS_COMPONENTS_MAP_BC_FORM,
  PaymentFormWrapper,
  SETTINGS_ACTION_TYPES,
  useGetServiceProperties
} from '@namespace/payments-sw';
import { useGetIsUserSelfExcluded } from '../../../../hooks/useGetIsUserSelfExcluded';
import { PaymentFormModal } from '../../../common/PaymentFormModal';
import useIsMandatoryLimit from '../../hooks/useIsMandatoryLimit';
import useIsShouldVerifyBeforeLimitFlow from '../../hooks/useIsShouldVerifyBeforeLimitFlow';
import AddCardForm from './components/AddCardForm';
import AddDetailsForm from './components/AddDetailsForm';
import DeleteForm from './components/DeleteForm';
import EditForm from './components/EditForm';
import MoreOptions from './components/MoreOptions';

import styles from './index.module.css';

const MODAL_FORM_COMPONENTS = {
  [MODAL_FORM_VIEW_TYPES.EDIT]: EditForm,
  [MODAL_FORM_VIEW_TYPES.INFO]: AddDetailsForm,
  [MODAL_FORM_VIEW_TYPES.ADD]: AddCardForm,
  [MODAL_FORM_VIEW_TYPES.DELETE]: DeleteForm,
  [MODAL_FORM_VIEW_TYPES.MORE_OPTIONS]: MoreOptions
};

export const BCDepositForm = (props) => {
  const { t, c } = useI18n();
  const [depositAmount, setDepositAmount] = useState('');
  const isMandatoryLimit = useIsMandatoryLimit();
  const isShouldVerifyBeforeLimitFlow = useIsShouldVerifyBeforeLimitFlow();
  const { isUserSelfExcluded } = useGetIsUserSelfExcluded();
  const {
    payments = {},
    globalDisable: { deposit: disabledDeposit = false } = {}
  } = useOtherSettings();
  const { amount } = useGetServiceProperties();
  const amountFromBonusSelection = getLocalStorageValue(
    LOCAL_STORAGE_KEYS.BONUS_SELECTION_AMOUNT,
    null
  );
  const { shouldShowAmountCurrency = false } = payments;

  const {
    options,
    isSelectedCardWallet,
    handleSubmit,
    onSubmit,
    onChange,
    handleSelect,
    paymentFormModalData,
    paymentServiceData,
    BCManagement,
    isCreatingTransaction,
    showDeleteModal,
    showEditModal,
    showAddCardModal,
    modalFormDefaultValues
  } = props;

  const { isCardsLoaded, selectedCard } = BCManagement;
  const { cardHash } = selectedCard || {};

  const {
    preset,
    currency,
    name,
    lastDepositAmount,
    limits = {},
    hasBonus = false,
    defaultAmount
  } = paymentServiceData;

  const defaultServiceValue =
    lastDepositAmount || amountFromBonusSelection || defaultAmount || 500;
  const { min: minDeposit, max: maxDeposit } = limits;

  const formattedCurrentCurrency = c.formatCurrencySymbol(currency);

  const defaultValues = {
    amount: defaultServiceValue,
    cardNumber: options?.length ? options[0].value : ''
  };

  const showMoreActionsModal = () => {
    showModal('', MODAL_FORM_VIEW_TYPES.MORE_OPTIONS);
  };

  const { showModal, hideModal, modalTitle, isOpenModal, modalType } =
    paymentFormModalData;

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
      name: 'amount',
      key: `${name}-amount-input`,
      placeholder: 'personalOffice.balance.sw.forms.cardAmount.placeholder',
      currency: shouldShowAmountCurrency ? currency : '',
      hint: t('personalOffice.balance.sw.forms.cardAmount.casinoUa.hint', [
        minDeposit,
        maxDeposit,
        amount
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
        containerClassName: styles.amountInputWrapper,
        buttonClassName: styles.autoAmountButton,
        hintClassName: styles.hintClassName,
        hintErrorClassName: styles.hintErrorClassName,
        autoAmountClassName: styles.autoAmount,
        labelClassName: styles.labelClass
      },
      autoAmount: preset,
      inputType: 'text',
      disableChangeValueByScroll: true,
      withButtons: true,
      setAmountValue: setDepositAmount
    }
  ];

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

  const rowFields = [
    {
      type: FORM_COMPONENTS_TYPES.CARD_SELECT,
      name: 'cardNumber',
      size: 'm',
      contentSize: 's',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      options: updatedCards,
      resetFieldsOnSelect: ['cvv'],
      dependedOnFieldName: 'amount',
      customSelectHandler: handleSelect,
      onAddCardHandler: () => {
        showAddCardModal({ amount: defaultServiceValue });
      },
      hasDesktopSelect: true,
      icon: 'icons/general/add',
      iconColor: 'input_dropdown_txt_1',
      onChange,
      additionSelectStyles: {
        triggerContentClass: styles.inputClass,
        arrowColor: styles.arrow
      },
      additionSelectOptionStyle: {
        item: styles.item,
        activeTitle: styles.activeCheck
      },
      additionSelectTitleStyle: styles.title
    }
  ];

  const cvvField = {
    type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
    label: t('web.balance.sw.forms.CVV'),
    size: 'm',
    name: 'cvv',
    mask: '999',
    maskChar: '',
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
      labelClassName: styles.cvvLabelClassName,
      containerClassName: styles.shortFieldWrapperS,
      wrapperClassName: styles.shortFieldWrapperS,
      inputClassName: styles.inputCVV
    }
  };

  if (!isSelectedCardWallet) {
    rowFields.push(cvvField);
  }

  const deleteAction = {
    actionType: SETTINGS_ACTION_TYPES.DELETE,
    cb: () => {
      showDeleteModal(t('web.pankeeper.delete.card'));
    }
  };
  const editAction = {
    actionType: SETTINGS_ACTION_TYPES.EDIT,
    cb: showEditModal
  };
  const displayMoreActions = {
    cb: showMoreActionsModal
  };

  const defaultAction = [deleteAction];
  if (cardHash) {
    defaultAction.push(editAction);
  }

  const actions = {
    defaultAction,
    mobileAction: displayMoreActions
  };

  const settingsField = {
    type: FORM_COMPONENTS_TYPES.USER_CARD_ACTIONS_PANEL,
    actions
  };

  const cardListRow = {
    type: FORM_COMPONENTS_TYPES.FORM_ROW,
    label: 'web.balance.sw.add.select.card',
    fields: [...rowFields, settingsField],
    classNames: {
      wrapperClassName: styles.fieldWrapperS,
      containerClassName: styles.rowContainer,
      labelClassName: styles.labelClassName
    }
  };

  if (options?.length) {
    componentsList.push(cardListRow);
  }

  componentsList.push(
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'personalOffice.balance.sw.deposit.card.casinoUa.makeDeposit',
      ...(depositAmount >= minDeposit && {
        valueParams: [depositAmount, formattedCurrentCurrency]
      }),
      size: 'xl',
      actionType: 'color4',
      classNames: {
        className: `${styles.submitButton}`
      },
      disabled:
        disabledDeposit ||
        isMandatoryLimit ||
        isShouldVerifyBeforeLimitFlow ||
        isUserSelfExcluded,
      enableIsValid: true
    },
    {
      type: FORM_COMPONENTS_TYPES.EXTERNAL_COMPONENT,
      children: (
        <BonusSlider hasBonus={hasBonus} depositAmount={depositAmount} />
      )
    }
  );

  const ModalFormComponent = MODAL_FORM_COMPONENTS[modalType];

  return (
    <PaymentFormWrapper
      hasInfoMessage={false}
      haveServiceProperties={false}
      isLoading={!isCardsLoaded}
    >
      {isOpenModal && (
        <PaymentFormModal
          isOpen={isOpenModal}
          title={modalTitle}
          hideModal={hideModal}
          modalType={modalType}
          classNames={{
            modalClassNames: styles.modalClassNames
          }}
        >
          <ModalFormComponent
            defaultValues={modalFormDefaultValues}
            hideModal={hideModal}
            handleSubmit={handleSubmit}
            isCreatingTransaction={isCreatingTransaction}
            otherModalsTypes={defaultAction}
          />
        </PaymentFormModal>
      )}
      <FormBuilder
        wrapperClassName={styles.wrapperForm}
        components={componentsList}
        componentsMap={PAYMENT_SYSTEMS_COMPONENTS_MAP_BC_FORM}
        onSubmit={onSubmit}
        formConfig={{ mode: 'onBlur', defaultValues }}
        formProps={{ isLoading: isCreatingTransaction }}
      />
    </PaymentFormWrapper>
  );
};
