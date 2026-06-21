import { useState } from 'react';
import { BonusSlider } from '@namespace/bonuses';
import { useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { getLocalStorageValue, LOCAL_STORAGE_KEYS } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import {
  MODAL_FORM_VIEW_TYPES,
  PAYMENT_SYSTEMS_COMPONENTS_MAP_BC_FORM,
  PaymentFormWrapper,
  SETTINGS_ACTION_TYPES
  // useGetServiceProperties
} from '@namespace/payments-sw';
import { PaymentFormModal } from '../../../common/PaymentFormModal';
import { roundUpLastDepositAmount } from '../../utils';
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
  const {
    payments = {},
    globalDisable: { deposit: disabledDeposit = false } = {}
  } = useOtherSettings();
  // const { amount } = useGetServiceProperties();
  const amountFromBonusSelection = getLocalStorageValue(
    LOCAL_STORAGE_KEYS.BONUS_SELECTION_AMOUNT,
    null
  );
  const {
    shouldShowAmountCurrency = false,
    isRoundUpLastDepositAmount = false
  } = payments;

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

  const roundedUpLastDepositAmount = isRoundUpLastDepositAmount
    ? roundUpLastDepositAmount(lastDepositAmount)
    : lastDepositAmount;

  const defaultServiceValue =
    roundedUpLastDepositAmount || amountFromBonusSelection || defaultAmount;
  const { min: minDeposit, max: maxDeposit } = limits;

  const formattedCurrentCurrency = c.formatCurrencySymbol(currency);

  const defaultValues = {
    amount: defaultServiceValue,
    cardNumber: options?.length ? options[0].value : ''
  };

  const { hideModal, modalTitle, isOpenModal, modalType } =
    paymentFormModalData;

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
      name: 'amount',
      label: 'personalOffice.balance.sw.forms.cardAmount',
      size: 'm',
      key: `${name}-amount-input`,
      placeholder: t('web.balance.deposit.limits.placeholder', [
        minDeposit,
        maxDeposit,
        currency
      ]),
      currency: shouldShowAmountCurrency ? currency : '',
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
      align: 'center',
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
      autoAmountProps: {
        buttonSize: 'm',
        intent: 'primary',
        actionType: 'color2',
        amountBreed: 'B'
      },
      setAmountValue: setDepositAmount
    }
  ];

  const rowFields = [
    {
      type: FORM_COMPONENTS_TYPES.CARD_SELECT,
      name: 'cardNumber',
      size: 's',
      contentSize: 's',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      options,
      resetFieldsOnSelect: ['cvv'],
      dependedOnFieldName: 'amount',
      customSelectHandler: handleSelect,
      onAddCardHandler: () => {
        showAddCardModal({ amount: defaultServiceValue });
      },
      hasDesktopSelect: true,
      iconDropDownName: 'icons/general/nav/down',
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
    size: 's',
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

  const { isMobile } = useDeviceStore();
  const [isTokenSettingsOpen, setIsTokenSettingsOpen] = useState(false);

  const deleteAction = {
    actionType: SETTINGS_ACTION_TYPES.DELETE,
    cb: () => {
      showDeleteModal(t('web.pankeeper.delete.card'));
    },
    padding: 's'
  };
  const editAction = {
    actionType: SETTINGS_ACTION_TYPES.EDIT,
    cb: showEditModal,
    padding: 's'
  };

  const actions = [
    ...(cardHash ? [editAction] : []),
    deleteAction,
    ...(isMobile
      ? [{ actionType: SETTINGS_ACTION_TYPES.CLOSE, padding: 's' }]
      : [])
  ];

  const otherModalsTypes = [...(cardHash ? [editAction] : []), deleteAction];

  const settingsField = {
    type: FORM_COMPONENTS_TYPES.TOKEN_SETTINGS,
    isOpen: isMobile ? isTokenSettingsOpen : true,
    ...(isMobile && { setIsOpen: setIsTokenSettingsOpen }),
    actions,
    settingsConfig: {
      icon: 'icons/general/state/settings',
      size: 'l',
      paddings: 's xs',
      color: 'state_info'
    }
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
      value: 'personalOffice.balance.sw.deposit.card.makeDeposit',
      ...(depositAmount >= minDeposit && {
        valueParams: [depositAmount, formattedCurrentCurrency]
      }),
      size: 'xl',
      actionType: 'color1',
      classNames: {
        className: `${styles.submitButton}`
      },
      disabled: disabledDeposit,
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
            otherModalsTypes={otherModalsTypes}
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
