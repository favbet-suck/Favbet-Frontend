import { useCallback, useMemo, useState } from 'react';
import { noop } from 'lodash-es';
import { BonusSlider } from '@namespace/bonuses';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import {
  PAYMENT_TYPES,
  PaymentFormWrapper,
  STORE_PROPS,
  useGetPaymentService,
  usePaymentFormModal,
  usePaymentsStore,
  useTokens
} from '@namespace/payments-sw';
import { useDepositHandlers } from '../../../../hooks';
import { normalizeAmountLimits } from '../../../../utils';
import { AddNewTokenModal } from '../../components/AddNewTokenModal';
import { componentsMap, DEPOSIT_COMPONENTS_TYPES } from '../../constants';

import styles from './index.module.css';

const { USER_TOKENS } = STORE_PROPS;

export const UPGDepositForm = ({ onDeposit, isCreatingTransaction }) => {
  const [selectedToken, setSelectedToken] = useState('');
  const { t, c } = useI18n();
  const { showModal, hideModal, isOpenModal, modalTitle } =
    usePaymentFormModal();
  const {
    currency,
    minDeposit: min,
    maxDeposit: max,
    preset,
    supportedOperators,
    hasBonus = true
  } = useGetPaymentService(PAYMENT_TYPES.DEPOSIT_FIAT);

  const { min: minDeposit, max: maxDeposit } = normalizeAmountLimits(min, max);

  const [depositAmount, setDepositAmount] = useState('');
  const formattedCurrentCurrency = c.formatCurrencySymbol(currency);
  const userTokens = usePaymentsStore(USER_TOKENS);
  const { isFetchingCards } = useTokens(PAYMENT_TYPES.DEPOSIT_FIAT);
  const { onSuccess } = useDepositHandlers();

  const defaultValues = {
    amount: '',
    paymentToken: userTokens?.length ? userTokens[0].paymentToken : ''
  };

  const amountPlaceholder = t('web.balance.deposit.amount.placeholder', [
    minDeposit,
    currency
  ]);

  const options = useMemo(
    () =>
      userTokens.map(({ name: title, paymentToken }) => ({
        title: `+${title}`,
        value: paymentToken
      })),
    [userTokens]
  );

  const onSelect = useCallback(
    ({ value }, callback = noop) => {
      if (!value) {
        callback();
        return selectedToken;
      }
      return value;
    },
    [selectedToken]
  );

  const onAddCardHandler = useCallback(() => {
    showModal();
  }, [showModal]);

  const onChange = useCallback(
    (value) => {
      if (value) {
        setSelectedToken(value);
      } else {
        showModal();
      }
    },
    [showModal]
  );

  const handleDeposit = useCallback(
    async (data) => {
      await onDeposit(
        {
          ...data,
          isNodePayments: true,
          version: 'v2'
        },
        '',
        false,
        onSuccess
      );
    },
    [onDeposit, onSuccess]
  );

  const onSubmit = useCallback(
    (data) => {
      if (!options?.length) {
        return showModal('web.balance.popup.addphone.title', 'addphone');
      }
      return handleDeposit(data);
    },
    [options, showModal, handleDeposit]
  );

  const tokenControl = {
    type: FORM_COMPONENTS_TYPES.CARD_SELECT,
    name: 'paymentToken',
    label: 'web.balance.phonenumber.title',
    validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
    options,
    icon: 'icons/general/add-filled',
    iconColor: 'input_dropdown_txt_1',
    addCardOptionTitle: 'web.balance.phonenumber.add.title',
    customSelectHandler: onSelect,
    onAddCardHandler,
    onChange
  };

  const componentsList = [
    {
      type: DEPOSIT_COMPONENTS_TYPES.MOBILE_OPERATOR_LOGO_LIST,
      key: 'mobile-operator-logo-list',
      iconsList: supportedOperators
    },
    {
      type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
      name: 'amount',
      key: 'amount-input',
      label: 'web.balance.deposit.amount.title',
      placeholder: amountPlaceholder,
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
      autoAmount: preset,
      isOnChangeValidation: true,
      classNames: {
        labelClassName: styles.label,
        containerClassName: styles.amountInputWrapper,
        hintClassName: styles.hintClassName,
        autoAmountClassName: styles.autoAmountWrapper,
        buttonClassName: styles.autoAmountButton
      },
      inputType: 'text',
      disableChangeValueByScroll: true,
      setAmountValue: setDepositAmount
    }
  ];

  if (options.length) {
    componentsList.push(tokenControl);
  }

  componentsList.push(
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'web.balance.button.deposit',
      ...(depositAmount >= minDeposit && {
        valueParams: [depositAmount, formattedCurrentCurrency]
      }),
      enableIsValid: true,
      defaultValues,
      classNames: {
        className: styles.submitButton
      }
    },
    {
      type: FORM_COMPONENTS_TYPES.EXTERNAL_COMPONENT,
      children: (
        <BonusSlider hasBonus={hasBonus} depositAmount={depositAmount} />
      )
    }
  );

  return (
    <PaymentFormWrapper
      hasInfoMessage={false}
      isLoading={isFetchingCards}
      customFormWrapper={styles.customFormWrapper}
      className={styles.customWrapper}
    >
      <FormBuilder
        wrapperClassName={styles.wrapper}
        onSubmit={onSubmit}
        components={componentsList}
        componentsMap={componentsMap}
        formConfig={{ defaultValues }}
        formProps={{ isLoading: isCreatingTransaction }}
      />

      {isOpenModal && (
        <AddNewTokenModal
          minDeposit={minDeposit}
          maxDeposit={maxDeposit}
          currency={currency}
          amount={depositAmount}
          onSuccess={handleDeposit}
          hideModal={hideModal}
          title={t(modalTitle)}
        />
      )}
    </PaymentFormWrapper>
  );
};
