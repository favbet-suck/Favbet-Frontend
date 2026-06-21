import { useCallback, useEffect, useMemo, useState } from 'react';
import { noop } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms';
import { useGetCurrencySymbol } from '@namespace/common';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder,
  useFormMethods
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { useThemeComponents } from '@namespace/themes';
import { PaymentFormModal } from '../../../../common/PaymentFormModal';
import { PaymentFormWrapper } from '../../../../common/PaymentFormWrapper';
import {
  MODAL_FORM_VIEW_TYPES,
  PAYMENT_TOKEN_TYPES,
  PAYMENT_TYPES
} from '../../../../constants';
import { usePaymentFormModal, useTokens } from '../../../../hooks';
import {
  STORE_PROPS,
  useGetPaymentService,
  usePaymentsStore
} from '../../../../store';
import { FormMethods } from '../../../../types/formMethods';
import { WithdrawPaymentForm } from '../../../../types/withdraw';
import { getFullName } from '../../../../utils/getFullName';
import { paymentSystemsComponentsMap } from '../constants';
import { shouldUseAtwLimit } from '../utils';
import { AddIbanForm } from './components/AddIbanForm';
import { AddIbanFormDefaultValues } from './components/AddIbanForm/types';

import styles from './index.module.css';

type ShowModalParams = {
  amount: string;
};

type OnSubmitData = {
  amount: string;
  password?: string;
  iban?: string;
  taxId?: string;
  name?: string;
  surname?: string;
  token?: string;
};

const { USER_TOKENS } = STORE_PROPS;
const isNeedSuccessDeposit = false;

export const GetaPayIbanWithdrawForm: WithdrawPaymentForm = ({
  onWithdraw,
  isCreatingTransaction,
  isAtw,
  atwInfo
}) => {
  const { t } = useI18n();
  const { GetaPayIbanWithdrawForm: PartnerGetaPayIbanWithdrawForm } =
    useThemeComponents();

  const paymentServiceData = useGetPaymentService(PAYMENT_TYPES.WITHDRAW);
  const {
    default: defaultServiceValue = '',
    limits,
    currency,
    isPasswordRequired
  } = paymentServiceData;
  const userTokens = usePaymentsStore(USER_TOKENS);
  const { min: minWithdraw, max: maxWithdraw } = limits ?? {};

  const { isFetchingCards, onAddToken } = useTokens(
    PAYMENT_TYPES.WITHDRAW,
    PAYMENT_TOKEN_TYPES.TOKEN_OBJECT,
    isNeedSuccessDeposit
  );

  const getCurrencySymbol = useGetCurrencySymbol();
  const currencySymbol = getCurrencySymbol(currency);

  const defaultValues = {
    amount: defaultServiceValue,
    token: userTokens?.length ? userTokens[0].paymentToken : ''
  };
  const dynamicValues = useMemo(
    () => ({
      token: userTokens?.length ? userTokens[0].paymentToken : ''
    }),
    [userTokens]
  );
  const isNoTokens = !userTokens?.length;

  const tokenListOptions = useMemo(
    () =>
      userTokens.map(({ name: title, paymentToken }) => ({
        title,
        value: paymentToken
      })),
    [userTokens]
  );

  const { payments = {} } = useOtherSettings();
  const { isWithdrawalWithCentsAllowed = false } = payments;
  const maxWithdrawValidatorParams = shouldUseAtwLimit({
    isAtw,
    atw: atwInfo?.atw,
    maxWithdraw
  })
    ? [atwInfo?.atw, 'web.balance.withdrawal.atw.error', [atwInfo?.currency]]
    : [maxWithdraw, 'balance.withdraw.form.maxAmount', [currencySymbol]];

  const paymentFormModalData = usePaymentFormModal();

  const { showModal, hideModal, modalTitle, isOpenModal, modalType } =
    paymentFormModalData;

  const [modalFormDefaultValues, setModalFormDefaultValues] =
    useState<AddIbanFormDefaultValues>({} as AddIbanFormDefaultValues);

  const showAddIbanModal = ({ amount }: ShowModalParams) => {
    setModalFormDefaultValues({ amount });
    showModal(t('web.balance.withdrawal.add.iban'), MODAL_FORM_VIEW_TYPES.ADD);
  };

  const [currentToken, setCurrentToken] = useState<string>('');

  const formMethods = useFormMethods({ defaultValues, dynamicValues });
  const { watch } = formMethods;
  const currentSelectedToken = watch('token');

  useEffect(() => {
    setCurrentToken(currentSelectedToken);
  }, [currentSelectedToken]);

  const handleSelect = useCallback(
    ({ value: v }: { value: string }, cb = noop) => {
      if (!v) {
        // handle click on option with button
        cb();
        return currentToken;
      }
      setCurrentToken(v);
      return v;
    },
    [currentToken]
  );

  const tokenControls = isNoTokens
    ? [
        {
          type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
          name: 'iban',
          label: 'personalOffice.balance.sw.forms.iban',
          placeholder: 'UAXXXXXXXXXXXXXXXXXXXXXXXXXXX',
          mask: 'UA999999999999999999999999999',
          maskChar: '',
          validationTypes: [
            FORM_VALIDATION_TYPES.IBAN_ASYNC,
            FORM_VALIDATION_TYPES.REQUIRED
          ]
        },
        {
          type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
          name: 'taxId',
          label: 'web.balance.withdrawal.taxId.label',
          placeholder: t('web.balance.withdrawal.taxId.placeholder'),
          mask: '9999999999',
          maskChar: '',
          validationTypes: [
            {
              type: FORM_VALIDATION_TYPES.MIN_LENGTH_VALIDATOR,
              parameters: [10]
            },
            FORM_VALIDATION_TYPES.REQUIRED
          ]
        },
        {
          type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
          name: 'name',
          label: 'web.balance.withdrawal.name.label',
          placeholder: t('web.balance.withdrawal.name.placeholder'),
          validationTypes: [
            {
              type: FORM_VALIDATION_TYPES.REGEXP_VALIDATOR,
              parameters: [
                /^[a-zA-Z\s.\-']+$/,
                'web.balance.withdrawal.name.validator'
              ]
            },
            FORM_VALIDATION_TYPES.REQUIRED,
            {
              type: FORM_VALIDATION_TYPES.MAX_LENGTH_VALIDATOR,
              parameters: [32]
            }
          ]
        }
      ]
    : [
        {
          type: FORM_COMPONENTS_TYPES.CARD_SELECT,
          name: 'token',
          label: 'web.balance.withdrawal.select.token.label',
          options: tokenListOptions,
          validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
          dependedOnFieldName: 'amount',
          customSelectHandler: handleSelect,
          onAddCardHandler: showAddIbanModal,
          addCardOptionTitle: 'web.balance.withdrawal.add.iban'
        }
      ];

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
      disableChangeValueByScroll: true
    },
    ...tokenControls,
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
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'balance.deposit.creditcard.makewithdraw',
      enableIsValid: true,
      enableIsDirty: true,
      dirtyFields: Object.keys(defaultValues),
      defaultValues
    }
  ];

  const onSubmit = async (
    {
      iban = '',
      taxId = '',
      name: userName = '',
      surname = '',
      token,
      amount,
      password
    }: OnSubmitData,
    methods: FormMethods
  ) => {
    let tokenValue = token;
    if (!tokenValue) {
      const tokenObj = {
        type: 'iban',
        iban,
        taxId,
        name: getFullName(userName, surname)
      };
      const { paymentToken } = await onAddToken(tokenObj);
      tokenValue = paymentToken;
    }

    if (tokenValue) {
      await onWithdraw(
        {
          amount,
          paymentToken: tokenValue,
          password,
          isNodePayments: true,
          version: 'v2'
        },
        { methods }
      );
    }
  };

  if (PartnerGetaPayIbanWithdrawForm) {
    return (
      <PartnerGetaPayIbanWithdrawForm
        handleSubmit={onSubmit}
        paymentServiceData={paymentServiceData}
        tokenListOptions={tokenListOptions}
        onChange={handleSelect}
        showAddIbanModal={showAddIbanModal}
        isFetchingCards={isFetchingCards}
        modalProps={{
          isOpen: isOpenModal,
          title: modalTitle,
          hideModal,
          modalType,
          defaultValues: modalFormDefaultValues
        }}
        isCreatingTransaction={isCreatingTransaction}
      />
    );
  }

  return (
    <PaymentFormWrapper
      isUserCardsLoaded={!isFetchingCards}
      isLoading={isFetchingCards}
      customInfoMessage="web.balance.withdrawal.getapay.iban.attentionMessage"
    >
      {isOpenModal && (
        <PaymentFormModal
          data-role={modalType}
          title={modalTitle}
          hideModal={hideModal}
        >
          <AddIbanForm
            defaultValues={modalFormDefaultValues}
            hideModal={hideModal}
            handleSubmit={onSubmit}
            isCreatingTransaction={isCreatingTransaction}
          />
        </PaymentFormModal>
      )}
      <FormBuilder
        wrapperClassName={styles.wrapperForm}
        components={componentsList}
        componentsMap={paymentSystemsComponentsMap}
        onSubmit={onSubmit}
        formConfig={{ mode: 'onBlur', defaultValues }}
        formProps={{ isLoading: isCreatingTransaction, dynamicValues }}
        formMethods={formMethods}
      />
    </PaymentFormWrapper>
  );
};
