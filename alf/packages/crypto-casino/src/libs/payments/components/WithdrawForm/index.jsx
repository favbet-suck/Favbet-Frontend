import { useCallback, useEffect, useState } from 'react';
import { Box } from '@alf/uikit';
import { useStatuses } from '@namespace/account';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useActiveBsWithdrawBonus } from '@namespace/bonuses';
import { useOtherSettings } from '@namespace/cms';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder,
  useFormMethods
} from '@namespace/forms';
import { getCountryIdFromCookie } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { NOTIFICATION_TYPES, useNotifications } from '@namespace/notifications';
import {
  PAYMENT_TYPES,
  PreWagerConfirmModal,
  useGetPaymentService,
  useWithdraw,
  useWithdrawHandlers
} from '@namespace/payments-sw';
import { WITHDRAWAL_REQUIRED_MEMO_TOKENS } from '@namespace/payments-sw/src/constants';
import { Alert } from '../../common/Alert';
import { PASSPORT_NOT_VERIFIED_FOR_WITHDRAWAL } from '../../constants';
import { usePaymentNetwork, usePaymentService } from '../../hooks';
import { usePreWagerBonusesObserverOnWithdraw } from '../../hooks/usePreWagerBonusesObserverOnWithdraw';
import { Currency } from './Currency';
import { PassportInVerificationMessage } from './PassportInVerificationMessage';
import { Tax } from './Tax';

import styles from './index.module.css';

const countryId = getCountryIdFromCookie();

export const WithdrawForm = () => {
  const [showPreWagerModal, setShowPreWagerModal] = useState(null);
  const { t } = useI18n();
  const {
    serviceId: activeServiceId,
    currencyCode,
    activeNetwork = {}
  } = useGetPaymentService(PAYMENT_TYPES.WITHDRAW);

  const activeWagerBonus = useActiveBsWithdrawBonus();

  const { min: minAmount, network: activeNetworkValue } = activeNetwork;
  const { currencyOptions, handleCurrencyChange } = usePaymentService();
  const { networkOptions, handleNetworkChange } = usePaymentNetwork();

  const { onWithdraw, isFetching: isCreatingTransaction } = useWithdraw();
  const { handleError } = useWithdrawHandlers();
  const { customNotification } = useNotifications();

  const { isPassportInVerification } = useStatuses();

  const { payments = {} } = useOtherSettings();

  const { isWithdrawalWithCentsAllowed = false } = payments;

  const amountHint = `${t('web.withdrawals.input.amount.hint.1')} ${minAmount}`;

  const defaultValues = {
    sid: '',
    network: '',
    address: '',
    amount: ''
  };

  const formMethods = useFormMethods({
    mode: 'onChange',
    defaultValues
  });
  const { onSuccess } = usePreWagerBonusesObserverOnWithdraw({ formMethods });

  const { resetField } = formMethods;

  useEffect(() => {
    if (activeServiceId || activeNetworkValue) {
      resetField('amount');
    }
  }, [activeNetworkValue, activeServiceId, resetField]);

  const dynamicValues = {
    sid: activeServiceId || '',
    network: activeNetworkValue || ''
  };

  const tagFieldRequired =
    WITHDRAWAL_REQUIRED_MEMO_TOKENS.includes(activeServiceId);

  const addressFields = [
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'address',
      key: `${currencyCode}-${activeNetworkValue}`,
      label: 'web.withdrawals.input.address.label',
      placeholder: 'web.withdrawals.input.address.placeholder',
      isOnChangeValidation: true,
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        {
          type: FORM_VALIDATION_TYPES.CRYPTO_ADDRESS_VALIDATOR,
          parameters: [
            currencyCode,
            activeNetworkValue,
            t('web.withdrawals.input.address.invalid')
          ]
        }
      ],
      autoComplete: 'off'
    }
  ];

  if (tagFieldRequired) {
    addressFields.push({
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'tag',
      label: 'crypto.address.field.memo',
      placeholder: 'crypto.address.field.enter.memo',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      autoComplete: 'off'
    });
  }

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.FORM_ROW,
      classNames: {
        containerClassName: styles.rowContainer
      },
      fields: [
        {
          type: FORM_COMPONENTS_TYPES.SELECT,
          name: 'sid',
          label: 'web.withdrawals.dropdown.currency.label',
          onChange: handleCurrencyChange,
          options: currencyOptions,
          validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
          classNames: {
            wrapperClassName: styles.currencySelect
          },
          dataTestId: 'withdraw-crypto-currency-select'
        },
        {
          type: FORM_COMPONENTS_TYPES.SELECT,
          name: 'network',
          label: 'web.withdrawals.dropdown.network.label',
          onChange: handleNetworkChange,
          options: networkOptions,
          validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
          classNames: {
            inputContainerClassName: styles.inputWrapper
          },
          dataTestId: 'withdraw-crypto-network-select'
        }
      ]
    },
    {
      type: FORM_COMPONENTS_TYPES.FORM_ROW,
      name: 'addressRow',
      classNames: {
        containerClassName: styles.rowContainer
      },
      fields: addressFields
    },
    {
      type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
      name: 'amount',
      label: 'web.withdrawals.input.amount.title',
      placeholder: '0.00000000',
      hint: amountHint,
      showHintPermanently: true,
      currency: currencyCode,
      currencyComponent: Currency,
      taxComponent: <Tax targetCurrency={currencyCode} />,
      autoComplete: 'off',
      formatRules: { allowNull: true },
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        {
          type: FORM_VALIDATION_TYPES.AMOUNT,
          parameters: [
            !isWithdrawalWithCentsAllowed,
            minAmount,
            t('balance.withdraw.form.minAmount', [minAmount, currencyCode])
          ]
        }
      ],
      classNames: {
        containerClassName: styles.amountContainer,
        inputClassName: styles.amountInput,
        hintClassName: styles.amountHint
      },
      isOnChangeValidation: true,
      inputType: 'text',
      disableChangeValueByScroll: true
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'web.withdrawals.button.withdraw.label',
      enableIsValid: true,
      classNames: {
        className: styles.submitButton
      }
    }
  ];

  const onError = useCallback(
    (errorCode) => {
      if (errorCode !== PASSPORT_NOT_VERIFIED_FOR_WITHDRAWAL) {
        handleError(errorCode);
      } else {
        customNotification({
          notificationType: NOTIFICATION_TYPES.WITHDRAWAL_LIMIT,
          timeout: null
        });
      }
    },
    [customNotification, handleError]
  );

  const executeWithdraw = useCallback(
    async ({ network, address, tag, ...rest }) => {
      const payload = {
        currency: currencyCode,
        network,
        cryptoAddress: address,
        isNodePayments: true,
        tag: tagFieldRequired ? tag : undefined,
        ...rest
      };

      logAction(LOG_ACTIONS.WITHDRAW_BTN_CLICK, {
        location: countryId
      });

      await onWithdraw(payload, onSuccess, onError);
    },
    [onSuccess, currencyCode, onError, onWithdraw, tagFieldRequired]
  );

  const handleWithdraw = useCallback(
    async (...args) => {
      const execute = () => {
        executeWithdraw(...args);
      };
      if (activeWagerBonus) {
        setShowPreWagerModal(() => execute);
      } else {
        execute();
      }
    },
    [activeWagerBonus, executeWithdraw]
  );

  return (
    <Box direction="column" className={styles.formWrapper}>
      {activeWagerBonus && <Alert />}
      {isPassportInVerification && <PassportInVerificationMessage />}
      {showPreWagerModal && (
        <PreWagerConfirmModal
          onConfirm={showPreWagerModal}
          onClose={() => setShowPreWagerModal(null)}
        />
      )}
      <FormBuilder
        wrapperClassName={styles.formContainer}
        components={componentsList}
        onSubmit={handleWithdraw}
        formConfig={{ defaultValues }}
        formMethods={formMethods}
        formProps={{ dynamicValues, isLoading: isCreatingTransaction }}
      />
    </Box>
  );
};
