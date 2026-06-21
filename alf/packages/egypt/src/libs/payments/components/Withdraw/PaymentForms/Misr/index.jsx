import { useCallback, useEffect, useMemo, useState } from 'react';
import { noop } from 'lodash-es';
import { AText } from '@alf/uikit';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder,
  useFormMethods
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
import { AddNewTokenModal } from './components/AddNewTokenModal';
import { formatIban } from './utils/formatIban';
import { getAddNewTokenButtonTitle } from './utils/getAddNewTokenButtonTitle';
import { getPaymenServiceType } from './utils/getPaymenServiceType';
import { getSelectFieldLabel } from './utils/getSelectFieldLabel';

import styles from './index.module.css';

const { USER_TOKENS, ACTIVE_SERVICE_ID } = STORE_PROPS;

export const MisrWithdrawForm = ({
  isCreatingTransaction,
  onWithdraw,
  resultData
}) => {
  const [selectedToken, setSelectedToken] = useState('');

  const { t } = useI18n();
  const { isFetchingCards } = useTokens(PAYMENT_TYPES.WITHDRAW_FIAT);
  const { showModal, hideModal, isOpenModal } = usePaymentFormModal();

  const { userTokens, activeServiceId } = usePaymentsStore([
    USER_TOKENS,
    ACTIVE_SERVICE_ID
  ]);

  const { currency, minWithdrawal, maxWithdrawal, swiftCodes } =
    useGetPaymentService(PAYMENT_TYPES.WITHDRAW_FIAT);

  const normalizedMinWithdrawal = Math.ceil(minWithdrawal);
  const normalizedMaxWithdrawal = Math.ceil(maxWithdrawal);

  const type = useMemo(
    () => getPaymenServiceType(activeServiceId),
    [activeServiceId]
  );

  const options = useMemo(() => {
    return userTokens.map(({ paymentToken, name }) => ({
      title: type === 'IBAN' ? formatIban(name) : name,
      value: paymentToken
    }));
  }, [type, userTokens]);

  const defaultValues = useMemo(
    () => ({
      paymentToken: options?.length ? options[0].value : '',
      amount: ''
    }),
    [options]
  );

  const dynamicValues = useMemo(
    () => ({
      paymentToken: options?.length ? options[0].value : ''
    }),
    [options]
  );

  const selectFieldLabel = useMemo(() => getSelectFieldLabel(type), [type]);
  const addCardOptionTitle = useMemo(
    () => getAddNewTokenButtonTitle(type),
    [type]
  );

  const formMethods = useFormMethods({ defaultValues });
  const { watch } = formMethods;
  const amount = watch('amount');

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

  const onAddCardHandler = useCallback(() => {
    showModal();
  }, [showModal]);

  const onSubmit = useCallback(
    async ({ amount: amountValue }) => {
      if (!selectedToken) {
        onAddCardHandler();
        return;
      }

      onWithdraw(amountValue, selectedToken);
    },
    [onWithdraw, onAddCardHandler, selectedToken]
  );

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
      name: 'amount',
      key: 'amount-input',
      label: 'web.balance.withdrawal.amount.title',
      placeholder: t('web.balance.withdrawal.amount.placeholder', [
        normalizedMinWithdrawal,
        currency
      ]),
      'data-role': 'amount-input',
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        FORM_VALIDATION_TYPES.AMOUNT,
        {
          type: FORM_VALIDATION_TYPES.MIN_VALIDATOR,
          parameters: [
            normalizedMinWithdrawal,
            'balance.withdraw.form.minAmount',
            [currency]
          ]
        },
        {
          type: FORM_VALIDATION_TYPES.MAX_VALIDATOR,
          parameters: [
            maxWithdrawal,
            'balance.withdraw.form.maxAmount',
            [currency]
          ]
        }
      ],
      isOnChangeValidation: true,
      inputType: 'text'
    }
  ];

  if (userTokens.length) {
    componentsList.push({
      type: FORM_COMPONENTS_TYPES.CARD_SELECT,
      name: 'paymentToken',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      options,
      label: selectFieldLabel,
      icon: 'icons/general/add-filled',
      iconColor: 'input_dropdown_txt_1',
      addCardOptionTitle,
      customSelectHandler: onSelect,
      onAddCardHandler,
      onChange
    });
  }

  componentsList.push(
    ...[
      {
        type: FORM_COMPONENTS_TYPES.INFO_MESSAGE,
        icon: 'icons/general/state/info',
        color: 'state_warning',
        label: (
          <AText
            color="txt_color_1"
            dangerouslySetInnerHTML={{
              __html: t('web.balance.withdrawal.notification')
            }}
          />
        ),
        classNames: {
          wrapperClassName: styles.infoMessage
        }
      },
      {
        type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
        value: 'web.balance.button.withdrawal',
        enableIsValid: true,
        defaultValues
      }
    ]
  );

  useEffect(() => {
    if (userTokens.length) {
      setSelectedToken(userTokens[0].paymentToken);
    }
  }, [userTokens]);

  useEffect(() => {
    if (resultData && isOpenModal) {
      hideModal();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resultData]);

  return (
    <PaymentFormWrapper
      hasInfoMessage={false}
      isLoading={isFetchingCards}
      customFormWrapper={styles.customFormWrapper}
    >
      <FormBuilder
        formMethods={formMethods}
        wrapperClassName={styles.formWrapper}
        components={componentsList}
        onSubmit={onSubmit}
        formConfig={{ mode: 'onBlur', defaultValues }}
        formProps={{ isLoading: isCreatingTransaction, dynamicValues }}
      />
      {isOpenModal && (
        <AddNewTokenModal
          type={type}
          minWithdrawal={normalizedMinWithdrawal}
          maxWithdrawal={normalizedMaxWithdrawal}
          currency={currency}
          amount={amount}
          swiftCodes={swiftCodes}
          onSuccess={onWithdraw}
          hideModal={hideModal}
          isCreatingTransaction={isCreatingTransaction}
        />
      )}
    </PaymentFormWrapper>
  );
};
