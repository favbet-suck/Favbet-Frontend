import { useCallback, useEffect, useState } from 'react';
import { Box } from '@alf/uikit';
import { useStatuses } from '@namespace/account';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useActiveBsWithdrawBonus } from '@namespace/bonuses';
import { useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import {
  AmountInputField,
  FORM_VALIDATION_TYPES,
  FormBuilder,
  FormRow,
  InputField,
  SelectField,
  SubmitButton,
  TextareaField,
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
import { usePaymentNetwork } from '../../hooks';
import { usePreWagerBonusesObserverOnWithdraw } from '../../hooks/usePreWagerBonusesObserverOnWithdraw';
import { Currency } from './Currency';
import { PassportInVerificationMessage } from './PassportInVerificationMessage';
import { Tax } from './Tax';

import styles from './index.module.css';

const countryId = getCountryIdFromCookie();

export const WithdrawForm = ({ currencyCodeCrypto }) => {
  const [showPreWagerModal, setShowPreWagerModal] = useState(null);
  const { t } = useI18n();
  const { isDesktop } = useDeviceStore();
  const {
    serviceId: activeServiceId,
    currencyCode,
    activeNetwork = {}
  } = useGetPaymentService(PAYMENT_TYPES.WITHDRAW);

  const activeWagerBonus = useActiveBsWithdrawBonus();

  const { min: minAmount, network: activeNetworkValue } = activeNetwork;

  const { networkOptions, handleNetworkChange } = usePaymentNetwork();

  const { onWithdraw, isFetching: isCreatingTransaction } = useWithdraw();
  const { handleError } = useWithdrawHandlers();
  const { customNotification } = useNotifications();

  const { isPassportInVerification } = useStatuses();

  const { payments = {} } = useOtherSettings();

  const { isWithdrawalWithCentsAllowed = false } = payments;

  const amountHint = `${t('web.withdrawals.input.amount.hint.1')} ${minAmount}`;

  const defaultValues = {
    network: activeNetworkValue,
    address: '',
    amount: ''
  };

  const formMethods = useFormMethods({
    mode: 'onChange',
    defaultValues
  });
  const { resetField, watch, setValue } = formMethods;

  const { onSuccess } = usePreWagerBonusesObserverOnWithdraw({
    currencyCodeCrypto,
    setValue
  });

  const amountWatch = watch('amount');

  useEffect(() => {
    if (activeServiceId || activeNetworkValue) {
      resetField('amount');
      resetField('address');
    }
  }, [activeNetworkValue, activeServiceId, resetField]);

  const dynamicValues = {
    network: activeNetworkValue || ''
  };

  const tagFieldRequired =
    WITHDRAWAL_REQUIRED_MEMO_TOKENS.includes(activeServiceId);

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
        onSubmit={handleWithdraw}
        formConfig={{ defaultValues }}
        formMethods={formMethods}
        formProps={{ dynamicValues, isLoading: isCreatingTransaction }}
      >
        <FormRow
          classNames={{
            containerClassName: styles.rowContainer
          }}
        >
          <SelectField
            name="network"
            formProps={{ dynamicValues }}
            size="m"
            label="web.withdrawals.dropdown.network.label"
            onChange={handleNetworkChange}
            options={networkOptions}
            validationTypes={[FORM_VALIDATION_TYPES.REQUIRED]}
            classNames={{
              inputContainerClassName: styles.inputWrapper,
              inputLabelClassName: styles.inputLabel
            }}
          />
        </FormRow>
        <TextareaField
          name="address"
          size="m"
          label="web.withdrawals.input.address.label"
          placeholder="web.withdrawals.input.address.placeholder"
          isOnChangeValidation={true}
          autoSizeComponent={true}
          validationTypes={[
            FORM_VALIDATION_TYPES.REQUIRED,
            {
              type: FORM_VALIDATION_TYPES.CRYPTO_ADDRESS_VALIDATOR,
              parameters: [
                currencyCode,
                activeNetworkValue,
                t('web.withdrawals.input.address.invalid')
              ]
            }
          ]}
          autoComplete="off"
          classNames={{
            containerClassName: styles.inputWrapper,
            labelClassName: styles.inputLabel,
            className: styles.textarea
          }}
        />
        {tagFieldRequired && (
          <InputField
            name="tag"
            size="m"
            label="crypto.address.field.memo"
            placeholder="crypto.address.field.enter.memo"
            validationTypes={[FORM_VALIDATION_TYPES.REQUIRED]}
            autoComplete="off"
            classNames={{
              containerClassName: styles.inputWrapper,
              labelClassName: styles.inputLabel
            }}
          />
        )}
        <AmountInputField
          name="amount"
          size="m"
          label="web.withdrawals.input.amount.title"
          labelValues={[currencyCode]}
          placeholder="0.00000000"
          showHintPermanently={true}
          currency={currencyCode}
          currencyComponent={Currency}
          taxComponent={
            <Tax targetCurrency={currencyCode} amountHint={amountHint} />
          }
          autoComplete="off"
          formatRules={{ allowNull: true }}
          validationTypes={[
            FORM_VALIDATION_TYPES.REQUIRED,
            {
              type: FORM_VALIDATION_TYPES.AMOUNT,
              parameters: [
                !isWithdrawalWithCentsAllowed,
                minAmount,
                t('balance.withdraw.form.minAmount', [minAmount, currencyCode])
              ]
            }
          ]}
          classNames={{
            containerClassName: styles.amountContainer,
            inputClassName: styles.amountInput,
            hintClassName: styles.amountHint,
            labelClassName: styles.inputLabel
          }}
          isOnChangeValidation={true}
          inputType="text"
          disableChangeValueByScroll={true}
        />
        <Box className={styles.stickyFooter}>
          <SubmitButton
            type="submit"
            formProps={{ isLoading: isCreatingTransaction }}
            enableIsValid={true}
            size={isDesktop ? 'l' : 'xl'}
            classNames={{
              className: styles.submitButton
            }}
          >
            {t(`web.deposits.button.withdraw_with_iq.label`)}
            {amountWatch ? (
              <>
                {' '}
                {amountWatch} {currencyCode}
              </>
            ) : null}
          </SubmitButton>
        </Box>
      </FormBuilder>
    </Box>
  );
};
