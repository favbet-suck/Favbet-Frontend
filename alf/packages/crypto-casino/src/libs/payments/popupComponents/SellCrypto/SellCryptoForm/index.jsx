import { useCallback, useEffect, useMemo, useState } from 'react';
import { Box } from '@alf/uikit';
import { useStatuses } from '@namespace/account';
import { useActiveBsWithdrawBonus } from '@namespace/bonuses';
import { useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import {
  AmountInputField,
  FORM_VALIDATION_TYPES,
  FormBuilder,
  SubmitButton,
  useFormMethods
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { PreWagerConfirmModal } from '@namespace/payments-sw';
import { Alert } from '../../../common/Alert';
import { Disclaimer } from '../../../common/Disclaimer';
import { ProviderSelect } from '../../../common/ProviderSelect';
import { useSellCrypto } from '../../../hooks';
import { usePreWagerBonusesObserverOnWithdraw } from '../../../hooks/usePreWagerBonusesObserverOnWithdraw';
import { PassportInVerificationMessage } from '../../WithdrawForm/PassportInVerificationMessage';
import { handleAmountChange } from './handleAmountChange';
import { Tax } from './Tax';

import styles from './index.module.css';

export const SellCryptoForm = ({ currency, setRedirectUrl, method }) => {
  const { isDesktop } = useDeviceStore();
  const [showPreWagerModal, setShowPreWagerModal] = useState(null);
  const activeWagerBonus = useActiveBsWithdrawBonus();
  const { payments = {} } = useOtherSettings();
  const { isWithdrawalWithCentsAllowed = false } = payments;
  const providerFieldName = 'providerId';
  const currencyFieldName = 'cryptoCurrency';
  const { isFetching, sellCrypto } = useSellCrypto({
    isNeedRedirect: false,
    setRedirectUrl
  });
  const defaultValues = useMemo(
    () => ({
      amount: '',
      [providerFieldName]: method,
      [currencyFieldName]: currency
    }),
    []
  );
  const { t } = useI18n();

  const { isPassportInVerification } = useStatuses();

  const formMethods = useFormMethods({ mode: 'onChange', defaultValues });
  const { setValue } = formMethods;

  const { onSuccess } = usePreWagerBonusesObserverOnWithdraw({
    currencyCodeCrypto: currency,
    setValue
  });

  const onSubmit = useCallback(
    ({ amount, cryptoCurrency, providerId }) => {
      const execute = () => {
        sellCrypto({
          amount,
          cryptoCurrency,
          providerId,
          onSuccessSellCrypto: onSuccess
        });
      };
      if (activeWagerBonus) {
        setShowPreWagerModal(() => execute);
      } else {
        execute();
      }
    },
    [activeWagerBonus, sellCrypto, onSuccess]
  );
  useEffect(() => {
    setValue(currencyFieldName, currency);
  }, [currency]);

  const [isProviderSupported, setIsProviderSupported] = useState(true);

  const { watch } = formMethods;

  const amountWatch = watch('amount');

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
        onSubmit={onSubmit}
        formMethods={formMethods}
        formProps={{
          isLoading: isFetching
        }}
      >
        <AmountInputField
          name="amount"
          key={`amount-${currency}`}
          label="web.offramp.input.amount.title"
          labelValues={[currency]}
          allowClean={true}
          placeholder="0.00000000"
          size="m"
          autoComplete="off"
          taxComponent={<Tax targetCurrency={currency} />}
          validationTypes={[
            FORM_VALIDATION_TYPES.REQUIRED,
            {
              type: FORM_VALIDATION_TYPES.AMOUNT,
              parameters: [!isWithdrawalWithCentsAllowed]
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
          withCents={isWithdrawalWithCentsAllowed}
          formatRules={{ allowNull: true }}
          customHandleChange={handleAmountChange}
        />
        <ProviderSelect
          name={providerFieldName}
          providerFieldName={providerFieldName}
          currencyFieldName={currencyFieldName}
          label="web.offramp.dropdown.provider.label"
          onSelectedProviderStateChange={setIsProviderSupported}
          defaultValues={defaultValues}
          validationTypes={[FORM_VALIDATION_TYPES.REQUIRED]}
          size="m"
        />
        <Disclaimer text="web.offramp.notification.delay" />
        <Box className={styles.stickyFooter}>
          <SubmitButton
            disabled={!isProviderSupported}
            size={isDesktop ? 'l' : 'xl'}
            enableIsValid={true}
            classNames={{
              className: styles.submitButton
            }}
          >
            {t(`web.offramp.button.sellcrypto.label`)}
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
