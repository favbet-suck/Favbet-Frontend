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
import { useThemeComponents } from '@namespace/themes';
import { PaymentFormWrapper } from '../../../../common/PaymentFormWrapper';
import { Tax } from '../../../../common/Tax';
import { MODAL_FORM_VIEW_TYPES, PAYMENT_TYPES } from '../../../../constants';
import {
  usePaymentFormModal,
  useSupportMail,
  useTokens
} from '../../../../hooks';
import {
  STORE_PROPS,
  useGetPaymentService,
  usePaymentsStore
} from '../../../../store';
import { FormMethods } from '../../../../types/formMethods';
import { WithdrawPaymentForm } from '../../../../types/withdraw';
import { createWithdrawCardListOptions } from '../../../../utils/createWithdrawCardListOptions';
import { paymentSystemsComponentsMap } from '../constants';
import { shouldUseAtwLimit } from '../utils';
import { AddNewCardModal } from './components/AddNewCardModal';

import styles from './index.module.css';

type OnSubmitData = {
  amount: string;
  password?: string;
  token: string;
  selectedToken?: string;
};

const { USER_TOKENS } = STORE_PROPS;
const isNeedSuccessDeposit = false;

export const AvePay: WithdrawPaymentForm = ({
  onWithdraw,
  isCreatingTransaction,
  isAtw,
  atwInfo
}) => {
  const { t } = useI18n();
  const { AvePayWithdrawForm: PartnerAvePayWithdrawForm } =
    useThemeComponents();

  const { userTokens = [] } = usePaymentsStore([USER_TOKENS]);
  const paymentServiceData = useGetPaymentService(PAYMENT_TYPES.WITHDRAW);
  const {
    default: defaultServiceValue,
    currency,
    limits,
    isNodePayments = false,
    isWithdrawHasDocRequestedNotification,
    isPasswordRequired
  } = paymentServiceData;
  const { isFetchingCards, onAddToken } = useTokens(
    PAYMENT_TYPES.WITHDRAW,
    'paymentTokenObject',
    isNeedSuccessDeposit
  );

  const { showModal, hideModal, modalTitle, isOpenModal } =
    usePaymentFormModal();

  const { min: minWithdraw, max: maxWithdraw } = limits ?? {};

  const getCurrencySymbol = useGetCurrencySymbol();
  const currencySymbol = getCurrencySymbol(currency);

  const defaultValues = {
    selectedToken: userTokens?.length ? userTokens[0].paymentToken : '',
    token: '',
    amount: defaultServiceValue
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
  const maxWithdrawValidatorParams = shouldUseAtwLimit({
    isAtw,
    atw: atwInfo?.atw,
    maxWithdraw
  })
    ? [atwInfo?.atw, 'web.balance.withdrawal.atw.error', [atwInfo?.currency]]
    : [maxWithdraw, 'balance.withdraw.form.maxAmount', [currencySymbol]];

  const onChange = useCallback(
    (token: string) => {
      if (token) {
        return token;
      }

      return selectedToken;
    },
    [selectedToken]
  );

  const handleSelect = useCallback(
    ({ value }: { value: string }, cb = noop) => {
      if (!value) {
        // handle click on option with button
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
        ]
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
        ...(isWithdrawHasDocRequestedNotification && {
          enableInstantFieldValidation: true,
          hasDesktopSelect: true,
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

      inputType: 'text',
      disableChangeValueByScroll: true,
      taxComponent: <Tax withAccordion={true} />
    },
    secondControl,
    {
      ...(isPasswordRequired
        ? {
            type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
            name: 'password',
            label: 'personaloffice.balance.sw.forms.withdraw.password',
            placeholder:
              'personalOffice.balance.sw.forms.withdraw.password.placeholder',
            validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
            inputType: 'password',
            isOnChangeValidation: true,
            'data-role': 'password-input'
          }
        : {})
    },
    {
      type: FORM_COMPONENTS_TYPES.BONUS_NOTIFICATION
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'balance.deposit.creditCard.makeWithdraw',
      enableIsValid: true
    }
  ];

  const onSubmit = async (
    {
      amount,
      password,
      selectedToken: selectedTokenValue,
      token
    }: OnSubmitData,
    methods: FormMethods
  ) => {
    let tokenValue = selectedTokenValue;
    if (!tokenValue) {
      const { paymentToken } = await onAddToken({
        type: 'card',
        cardNumber: token.replace(/\D/g, '')
      });
      tokenValue = paymentToken as string;
    }
    if (tokenValue) {
      await onWithdraw(
        {
          amount,
          password,
          paymentToken: tokenValue,
          isNodePayments
        },
        { methods }
      );
    }
  };

  if (PartnerAvePayWithdrawForm) {
    return (
      <PartnerAvePayWithdrawForm
        handleSubmit={onSubmit}
        paymentServiceData={paymentServiceData}
        cardListOptions={cardListOptions}
        onChange={onChange}
        handleSelect={handleSelect}
        showAddCardModal={showAddCardModal}
        isFetchingCards={isFetchingCards}
        modalProps={{
          isOpen: isOpenModal,
          title: modalTitle,
          hideModal,
          currentAmount
        }}
        isCreatingTransaction={isCreatingTransaction}
      />
    );
  }

  return (
    <PaymentFormWrapper
      haveServiceProperties={false}
      isLoading={isFetchingCards}
      customInfoMessage="web.balance.withdrawal.avepay.attentionMessage"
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
        <AddNewCardModal
          amount={currentAmount}
          title={modalTitle}
          hideModal={hideModal}
          onSubmit={onSubmit}
          isCreatingTransaction={isCreatingTransaction}
        />
      )}
    </PaymentFormWrapper>
  );
};
