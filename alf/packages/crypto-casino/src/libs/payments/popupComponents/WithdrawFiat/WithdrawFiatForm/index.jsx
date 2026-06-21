import { useCallback, useState } from 'react';
import { Box } from '@alf/uikit';
import { useStatuses } from '@namespace/account';
import { useActiveBsWithdrawBonus } from '@namespace/bonuses';
import { useReferenceState } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import {
  AmountInputField,
  FORM_VALIDATION_TYPES,
  FormBuilder,
  SubmitButton,
  useFormMethods
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { PAYMENT_TYPES, PreWagerConfirmModal } from '@namespace/payments-sw';
import { useCryptoWallets } from '@namespace/user/src/store';
import { Alert } from '../../../common/Alert';
import { FIAT_IDS, PAYMENT_METHODS_TYPE } from '../../../constants';
import { useWithdrawFiat } from '../../../hooks';
import { useFiatCurrenciesConfig } from '../../../hooks/useFiatCurrenciesConfig';
import { usePreWagerBonusesObserverOnWithdraw } from '../../../hooks/usePreWagerBonusesObserverOnWithdraw';
import { PassportInVerificationMessage } from '../../WithdrawForm/PassportInVerificationMessage';
import { FiatTax } from './components/FiatTax';
import { SuccessModal } from './components/SuccessModal';
import {
  INTERAC_DEFAULT_VALUES,
  OPENBANKING_DEFAULT_VALUES,
  PIX_DEFAULT_VALUES,
  renderInteracFields,
  renderOpenbankingFields,
  renderPixFields,
  renderSepaFields,
  SEPA_DEFAULT_VALUES
} from './components';

import styles from './index.module.css';

const METHOD_REGISTRY = {
  [PAYMENT_METHODS_TYPE.INTERAC]: {
    renderFields: renderInteracFields,
    defaultValues: INTERAC_DEFAULT_VALUES
  },
  [PAYMENT_METHODS_TYPE.OPENBANKING]: {
    renderFields: renderOpenbankingFields,
    defaultValues: OPENBANKING_DEFAULT_VALUES
  },
  [PAYMENT_METHODS_TYPE.SEPA]: {
    renderFields: renderSepaFields,
    defaultValues: SEPA_DEFAULT_VALUES
  },
  [PAYMENT_METHODS_TYPE.PIX]: {
    renderFields: renderPixFields,
    defaultValues: PIX_DEFAULT_VALUES
  }
};

const getAmountValidationParameters = (
  min,
  max,
  baseBalance,
  selectedFiat,
  t
) => {
  const maxAmount = baseBalance < max ? baseBalance : max;
  const isMaxLimitedByBalance = baseBalance < max;

  return [
    false,
    min,
    t('balance.withdraw.form.minAmount', [min, selectedFiat]),
    maxAmount,
    t(
      `balance.withdraw.form.${isMaxLimitedByBalance ? 'maxAmountAvailable' : 'maxAmount'}`,
      [maxAmount, selectedFiat]
    )
  ];
};

const DATA_CONFIG_BUILDERS = {
  [PAYMENT_METHODS_TYPE.INTERAC]: (data) => ({
    receiver: {
      email: data.email,
      firstName: data.firstName,
      lastName: data.lastName
    },
    billingAddress: {
      countryCode: data.countryCode
    }
  }),
  [PAYMENT_METHODS_TYPE.OPENBANKING]: (data) => ({
    paymentMethod: PAYMENT_METHODS_TYPE.OPENBANKING,
    customer: {
      firstName: data.firstName,
      lastName: data.lastName,
      dateOfBirth: data.dateOfBirth,
      email: data.email
    },
    billingAddress: {
      countryCode: data.countryCode
    },
    receiver: {
      accountNumber: data.iban,
      bankCode: data.bic,
      bankName: data.bankName
    }
  }),
  [PAYMENT_METHODS_TYPE.SEPA]: (data) => ({
    paymentMethod: PAYMENT_METHODS_TYPE.SEPA,
    receiver: {
      firstName: data.firstName,
      lastName: data.lastName,
      iban: data.iban
    },
    billingAddress: {
      addressLine1: data.address,
      city: data.city,
      countryCode: data.countryCode,
      postalCode: data.zip,
      state: data.state
    },
    additionalParameters: {
      beneficiaryCountry: data.countryCode,
      beneficiaryCity: data.city,
      beneficiaryAddress: data.address
    }
  }),
  [PAYMENT_METHODS_TYPE.PIX]: (data) => ({
    paymentMethod: PAYMENT_METHODS_TYPE.PIX,
    customer: {
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      phone: data.phoneNumber,
      citizenshipCountryCode: data.countryCode,
      dateOfBirth: data.dateOfBirth
    },
    additionalParameters: {
      cpfNumber: data.cpfNumber,
      pixKey: data.pixKey
    },
    billingAddress: {
      addressLine1: data.address,
      city: data.city,
      countryCode: data.countryCode,
      postalCode: data.zip,
      state: data.state
    }
  })
};

export const WithdrawFiatForm = ({
  method,
  currency,
  setRedirectUrl,
  isShowSuccessModal,
  setIsShowSuccessModal
}) => {
  const [showPreWagerModal, setShowPreWagerModal] = useState(null);
  const activeWagerBonus = useActiveBsWithdrawBonus();
  useReferenceState();

  const { isDesktop } = useDeviceStore();

  const { t, f } = useI18n();
  const { withdrawFiat, isFetching: isLoading } = useWithdrawFiat({
    isNeedRedirect: false,
    setRedirectUrl
  });

  const normalizedMethod = method.toUpperCase();
  const methodConfig = METHOD_REGISTRY[normalizedMethod];

  const defaultValues = {
    amount: '',
    ...(methodConfig?.defaultValues || {})
  };

  const { isPassportInVerification } = useStatuses();

  const formMethods = useFormMethods({
    defaultValues
  });

  const { setValue, watch } = formMethods;
  const amountWatch = watch('amount');

  const { onSuccess } = usePreWagerBonusesObserverOnWithdraw({
    fiatCurrency: currency,
    setValue
  });

  const {
    limits: { min, max }
  } = useFiatCurrenciesConfig(PAYMENT_TYPES.WITHDRAW_FIAT, currency) || {};

  const { baseBalance } = useCryptoWallets(currency);

  const onSuccessWithdraw = useCallback(
    ({ redirectUrl }) => {
      if (redirectUrl && method === PAYMENT_METHODS_TYPE.PIX) {
        window.location.href = redirectUrl;
      } else {
        setIsShowSuccessModal(true);
      }
    },
    [setIsShowSuccessModal, method]
  );

  const handleWithdrawFiat = useCallback(
    (data) => {
      const execute = () => {
        const { amount } = data;
        withdrawFiat({
          amount,
          currency,
          serviceId: FIAT_IDS[currency],
          paymentMethod: normalizedMethod,
          version: 'v2',
          queryParams: { type: 'withdraw', paymentType: 'fiat' },
          ...(DATA_CONFIG_BUILDERS[normalizedMethod]?.(data) || {}),
          onSuccessWithdrawFiat: onSuccessWithdraw
        });
      };
      if (activeWagerBonus) {
        setShowPreWagerModal(() => execute);
      } else {
        execute();
      }
    },
    [
      activeWagerBonus,
      withdrawFiat,
      onSuccess,
      currency,
      DATA_CONFIG_BUILDERS,
      normalizedMethod
    ]
  );

  if (isShowSuccessModal) {
    return <SuccessModal onClose={() => setIsShowSuccessModal(false)} />;
  }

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
        onSubmit={handleWithdrawFiat}
        formConfig={{ mode: 'onChange', defaultValues }}
        formMethods={formMethods}
        formProps={{ isLoading }}
      >
        {methodConfig?.renderFields
          ? methodConfig.renderFields({ currency, f })
          : null}

        <AmountInputField
          name="amount"
          key={`amount-${currency}`}
          allowClean={true}
          label="web.withdraw.fiat.input.amount_in_fiat.title"
          labelValues={[currency]}
          placeholder="0.00"
          autoComplete="off"
          size="m"
          taxComponent={
            <FiatTax
              selectedFiat={currency}
              minAmount={min}
              availableFiat={baseBalance}
              hasFee={false}
            />
          }
          validationTypes={[
            FORM_VALIDATION_TYPES.REQUIRED,
            {
              type: FORM_VALIDATION_TYPES.AMOUNT,
              parameters: getAmountValidationParameters(
                min,
                max,
                baseBalance,
                currency,
                t
              )
            }
          ]}
          classNames={{
            wrapperClassName: styles.amountContainer,
            inputClassName: styles.amountInput,
            hintClassName: styles.amountHint
          }}
          isOnChangeValidation={true}
          inputType="text"
          disableChangeValueByScroll={true}
          withCents={true}
          defaultValueOnFormatting="0"
          handleBlur={(e) => setValue('amount', e.target.value)}
        />
        <Box className={styles.stickyFooter}>
          <SubmitButton
            disabled={isLoading}
            size={isDesktop ? 'l' : 'xl'}
            classNames={{
              className: styles.submitButton
            }}
          >
            {t(`web.deposits.button.withdraw_with_iq.label`)}
            {amountWatch ? (
              <>
                {' '}
                {amountWatch} {currency}
              </>
            ) : null}
          </SubmitButton>
        </Box>
      </FormBuilder>
    </Box>
  );
};
