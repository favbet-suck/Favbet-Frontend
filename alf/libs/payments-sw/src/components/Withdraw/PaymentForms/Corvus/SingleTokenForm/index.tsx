import { useCallback, useEffect, useState } from 'react';
import { identity } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms';
import { useCurrencyConvertation } from '@namespace/common';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { PaymentFormWrapper } from '../../../../../common/PaymentFormWrapper';
import { PAYMENT_TYPES, SETTINGS_ACTION_TYPES } from '../../../../../constants';
import {
  useEditIban,
  usePaymentFormModal,
  useTokens
} from '../../../../../hooks';
import {
  STORE_PROPS,
  useGetPaymentService,
  usePaymentsStore
} from '../../../../../store';
import { FormMethods } from '../../../../../types/formMethods';
import { WithdrawPaymentForm } from '../../../../../types/withdraw';
import { createAmountFieldValidationTypes } from '../../../../../utils/createAmountFieldValidationTypes';
import { formatCurrencyWithConversion } from '../../../../../utils/formatCurrencyWithConversion';
import {
  PAYMENT_SYSTEMS_COMPONENTS_MAP,
  paymentSystemsComponentsMap
} from '../../constants';
import { getAmountInputHint, shouldUseAtwLimit } from '../../utils';
import { EditIbanModal } from './EditIbanModal';

import styles from './index.module.css';

type OnSubmitData = {
  amount: string;
  password: string;
  token: string;
};

type ModalDataType = { currentValue: string; resetField: () => void };

type Action = {
  actionType: string;
  cb?: (data: ModalDataType) => void;
  padding?: string;
};

const { USER_TOKENS } = STORE_PROPS;

export const SingleTokenForm: WithdrawPaymentForm = ({
  onWithdraw,
  isCreatingTransaction,
  shouldShowAmountCurrency,
  isAtw,
  atwInfo
}) => {
  const { t } = useI18n();

  const userTokens = usePaymentsStore(USER_TOKENS);
  const hasNoTokens = !userTokens.length;
  const {
    default: defaultServiceValue,
    currency,
    token: serviceToken,
    limits,
    serviceId,
    isNodePayments
  } = useGetPaymentService(PAYMENT_TYPES.WITHDRAW);
  const { onAddToken, isFetchingCards, getTokens } = useTokens(
    PAYMENT_TYPES.WITHDRAW,
    serviceToken?.type
  );

  const { min: minWithdraw, max: maxWithdraw } = limits ?? {};

  const { convertationEnabled, getConvertedAmount } = useCurrencyConvertation();
  const {
    amounts: convertedMinWithdrawAmount,
    currency: convertedMinWithdrawCurrency
  } = getConvertedAmount({
    amount: `${minWithdraw}`,
    additionalFormatting: true,
    currency
  });
  const {
    amounts: convertedMaxWithdrawAmount,
    currency: convertedMaxWithdrawCurrency
  } = getConvertedAmount({
    amount: `${maxWithdraw}`,
    additionalFormatting: true,
    currency
  });
  const minCurrencyWithConversion = formatCurrencyWithConversion({
    currency,
    convertationEnabled,
    convertedAmount: convertedMinWithdrawAmount,
    convertedCurrency: convertedMinWithdrawCurrency
  });
  const maxCurrencyWithConversion = formatCurrencyWithConversion({
    currency,
    convertationEnabled,
    convertedAmount: convertedMaxWithdrawAmount,
    convertedCurrency: convertedMaxWithdrawCurrency
  });

  const defaultValues = {
    token: !hasNoTokens ? userTokens[0].name : '',
    amount: defaultServiceValue
  };
  const [isIbanFieldDisabled, setIbanFieldDisabled] = useState(false);

  useEffect(() => {
    setIbanFieldDisabled(Boolean(defaultValues.token));
  }, [defaultValues.token]);

  const { payments = {} } = useOtherSettings();
  const { isWithdrawalWithCentsAllowed = false } = payments;

  const minWithdrawHint = `${minWithdraw} ${minCurrencyWithConversion}`;
  const maxWithdrawHint = `${maxWithdraw} ${maxCurrencyWithConversion}`;
  const shouldUseAtwMaxLimit = shouldUseAtwLimit({
    isAtw,
    atw: atwInfo?.atw,
    maxWithdraw
  });
  const maxAmountValue = shouldUseAtwMaxLimit ? atwInfo?.atw : maxWithdraw;
  const maxAmountMessage = shouldUseAtwMaxLimit
    ? t('web.balance.withdrawal.atw.error', [atwInfo?.atw, atwInfo?.currency])
    : t('balance.withdraw.form.maxAmount', [
        maxWithdraw,
        maxCurrencyWithConversion
      ]);

  const { isFetching, updateIban } = useEditIban();
  const { showModal, hideModal, isOpenModal } = usePaymentFormModal();
  const [modalData, setModalData] = useState<ModalDataType>({
    currentValue: '',
    resetField: identity
  });
  const { currentValue, resetField } = modalData;

  const shouldValidateIban = (value: string) => value !== defaultValues.token;

  const tokenInputField = {
    type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
    label: hasNoTokens ? 'personalOffice.balance.sw.forms.iban' : '',
    name: 'token',
    placeholder: 'HRXXXXXXXXXXXXXXXXXXX',
    mask: 'HR9999999999999999999',
    maskChar: '',
    errorTextHandler: ({
      text,
      value,
      clearErrors
    }: {
      text: string;
      value: string;
      clearErrors: () => void;
    }) => {
      const isValuesEqual = value === defaultValues.token;
      if (isValuesEqual && text) {
        clearErrors();
      }
    },
    validationTypes: [
      {
        type: FORM_VALIDATION_TYPES.IBAN_ASYNC,
        parameters: [shouldValidateIban]
      },
      FORM_VALIDATION_TYPES.REQUIRED
    ],
    disabled: isIbanFieldDisabled,
    classNames: {
      wrapperClassName: hasNoTokens && styles.fieldWrapper
    }
  };

  const closeAction = {
    actionType: SETTINGS_ACTION_TYPES.CLOSE,
    cb: (data: ModalDataType) => {
      const { resetField: resetIban } = data;
      resetIban();
    }
  };
  const doneAction = {
    actionType: SETTINGS_ACTION_TYPES.DONE,
    cb: (data: ModalDataType) => {
      setModalData(data);
      showModal(
        t('web.personaloffice.withdrawal.iban.delete.confirmation'),
        'edit-iban'
      );
    },
    padding: 's xxs s s'
  };
  const actions: Action[] = [doneAction, closeAction];
  const [isTokenSettingsOpen, setIsTokenSettingsOpen] = useState(false);
  const settingsField = {
    type: FORM_COMPONENTS_TYPES.TOKEN_SETTINGS,
    linkedField: {
      enableWatchingLinkedField: true,
      fieldName: tokenInputField.name
    },
    isOpen: isTokenSettingsOpen,
    setIsOpen: setIsTokenSettingsOpen,
    settingsConfig: {
      icon: 'icons/general/action/edit',
      size: 'l',
      paddings: 's 0 0 s',
      customCb: () => setIbanFieldDisabled(!isIbanFieldDisabled)
    },
    actions
  };
  const tokenRow = {
    type: FORM_COMPONENTS_TYPES.FORM_ROW,
    label: 'personalOffice.balance.sw.forms.iban',
    fields: [tokenInputField, settingsField],
    classNames: {
      wrapperClassName: styles.fieldWrapper,
      containerClassName: styles.rowContainer,
      labelClassName: styles.fieldLabel
    }
  };
  const tokenField = userTokens.length ? tokenRow : tokenInputField;

  const componentsList = [
    {
      type: PAYMENT_SYSTEMS_COMPONENTS_MAP.ALERT_BOX,
      label: 'web.personaloffice.withdrawal.iban.infomessage'
    },
    tokenField,
    {
      type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
      name: 'amount',
      label: 'personalOffice.balance.sw.forms.withdraw.cardAmount',
      placeholder:
        'personalOffice.balance.sw.forms.withdraw.cardAmount.placeholder',
      currency: shouldShowAmountCurrency ? currency : '',
      hint: getAmountInputHint({
        isAtw,
        atwInfo,
        limits: { min: minWithdrawHint, max: maxWithdrawHint },
        currency,
        t
      }),
      displayCurrencyConvertation: true,
      validationTypes: createAmountFieldValidationTypes({
        isIntegers: !isWithdrawalWithCentsAllowed,
        minAmount: minWithdraw,
        minAmountMessage: t('balance.withdraw.form.minAmount', [
          minWithdraw,
          minCurrencyWithConversion
        ]),
        maxAmount: maxAmountValue,
        maxAmountMessage
      }),
      isOnChangeValidation: true,
      classNames: {
        containerClassName: styles.amountInputWrapper,
        buttonClassName: styles.autoAmountButton,
        hintClassName: styles.hintClassName
      },
      inputType: 'text',
      disableChangeValueByScroll: true
    },
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'password',
      label: 'personalOffice.balance.sw.forms.withdraw.password',
      placeholder:
        'personalOffice.balance.sw.forms.withdraw.password.placeholder',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      inputType: 'password',
      classNames: {
        wrapperClassName: styles.amountInputWrapper
      },
      isOnChangeValidation: true,
      disableAutocompleteFieldsAbove: true,
      'data-role': 'password-input'
    },
    {
      type: FORM_COMPONENTS_TYPES.BONUS_NOTIFICATION
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'balance.deposit.creditCard.makeWithdraw',
      enableIsValid: true,
      enableIsDirty: true,
      disabled: isTokenSettingsOpen,
      dirtyFields: Object.keys(defaultValues),
      defaultValues,
      classNames: {
        className: `${styles.submitButton}`
      }
    }
  ];

  const onSubmit = async (data: OnSubmitData, methods: FormMethods) => {
    const currentToken = userTokens.find((token) => token.name === data.token);
    let tokenValue = currentToken?.paymentToken;
    if (!tokenValue) {
      const { paymentToken = '' } = await onAddToken(data.token);
      tokenValue = paymentToken;
    }
    if (tokenValue) {
      await onWithdraw(
        {
          amount: data.amount,
          password: data.password,
          paymentToken: tokenValue,
          isNodePayments,
          version: isNodePayments ? 'v2' : undefined
        },
        { methods }
      );
    }
  };

  const onCancel = useCallback(() => {
    hideModal();
    setIsTokenSettingsOpen(false);
    resetField();
    setIbanFieldDisabled(true);
  }, [hideModal, resetField]);

  const onSave = useCallback(async () => {
    const isValuesEqual = currentValue === defaultValues.token;
    if (!isFetching && !isValuesEqual) {
      try {
        await updateIban({
          old: defaultValues.token,
          new: currentValue,
          service_id: serviceId
        });
        await getTokens();
      } catch (e) {
        console.warn(e);
      }
    }
    hideModal();
    setIsTokenSettingsOpen(false);
    setIbanFieldDisabled(true);
  }, [
    currentValue,
    defaultValues.token,
    isFetching,
    hideModal,
    updateIban,
    serviceId,
    getTokens
  ]);

  return (
    <PaymentFormWrapper
      haveServiceProperties={false}
      customInfoMessage="personalOffice.balance.sw.withdraw.corvus.forms.attentionMessage"
      isLoading={isFetchingCards}
    >
      {isOpenModal && (
        <EditIbanModal
          onCancel={onCancel}
          onSave={onSave}
          text={t('web.personaloffice.withdrawal.iban.delete.confirmation')}
          cancelText={t('web.personaloffice.withdrawal.iban.button.cancel')}
          saveText={t('web.personaloffice.withdrawal.iban.button.submit')}
        />
      )}
      <FormBuilder
        wrapperClassName={styles.wrapperForm}
        components={componentsList}
        componentsMap={paymentSystemsComponentsMap}
        onSubmit={onSubmit}
        formConfig={{ mode: 'onBlur', defaultValues }}
        formProps={{ isLoading: isCreatingTransaction }}
      />
    </PaymentFormWrapper>
  );
};
