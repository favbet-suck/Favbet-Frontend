import { useCallback, useState } from 'react';
import { Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import {
  FORM_VALIDATION_TYPES,
  FormBuilder,
  SubmitButton,
  useFormMethods
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import {
  CURRENCY_TYPE,
  STORE_PROPS,
  usePaymentsStore
} from '@namespace/payments-sw';
import { useGetCountryId } from '@namespace/user/src/hooks/useGetCountryId';
import { useUserStore } from '@namespace/user/src/store';
import { CurrencySelect } from '../../../common/CurrencySelect';
import { Disclaimer } from '../../../common/Disclaimer';
import { ProviderSelect } from '../../../common/ProviderSelect';
import { RampAmount } from '../../../common/RampAmount';
import { useBuyCrypto, useResetOnRampLimits } from '../../../hooks';
import { useBuyCryptoLogOptimove } from '../../../hooks/useBuyCryptoLogOptimove';
import { useDefaultFiatAmount } from '../../../hooks/useDefaultFiatAmount';
import { useDepositAmountChangedLog } from '../../../hooks/useDepositAmountChangedLog';
import { useDepositBonusSelection } from '../../../hooks/useDepositBonusSelection';
import { useDepositButtonClickedLog } from '../../../hooks/useDepositButtonClickedLog';
import { useDepositViewedLog } from '../../../hooks/useDepositViewedLog';
import {
  DEPOSIT_PAYMENT_TYPES,
  localFormComponentsTypes
} from '../../constants';
import { DepositBonusSelector } from '../../DepositForm/components/DepositBonusSelector';

import styles from './index.module.css';

const DEFAULT_FIAT_CURRENCY = 'USD';

export const BuyCryptoForm = ({
  currency,
  setRedirectUrl,
  method,
  ratesByEUR
}) => {
  useResetOnRampLimits();
  const { t } = useI18n();
  const { isDesktop } = useDeviceStore();
  const cryptoLimits = usePaymentsStore(STORE_PROPS.CRYPTO_LIMITS);
  const isAllProvidersNotSupported = cryptoLimits && !cryptoLimits.rates.length;
  const { buyCrypto } = useBuyCrypto();
  const { setActiveBonus } = useBuyCryptoLogOptimove();
  const countOfSuccessfulDeposits = useUserStore('countOfSuccessfulDeposits');
  const country = useGetCountryId();
  const currencyFieldName = 'fiatCurrency';
  const cryptoCurrencyFieldName = 'cryptoCurrency';
  const currencyAmountFieldName = 'fiatAmount';
  const providerFieldName = 'providerId';

  const defaultFiatAmount = useDefaultFiatAmount(currency);

  const defaultValues = {
    [currencyFieldName]: DEFAULT_FIAT_CURRENCY,
    [currencyAmountFieldName]: defaultFiatAmount,
    [cryptoCurrencyFieldName]: currency,
    [providerFieldName]: method
  };

  const formMethods = useFormMethods({
    defaultValues
  });

  const { watch } = formMethods;

  const fiatCurrencyWatch = watch(currencyFieldName);
  const fiatAmountWatch = watch(currencyAmountFieldName);

  const { payments = {} } = useOtherSettings();
  const { isWithdrawalWithCentsAllowed: allowDecimal = false } = payments;

  const [isLoading, setIsLoading] = useState(false);

  const [isProviderSupported, setIsProviderSupported] = useState(true);
  const [cryptoAmount, setCryptoAmount] = useState(null);

  const {
    handleSelectBonusSystemBonus,
    activeBonus,
    autoSelectedBonus,
    ...rest
  } = useDepositBonusSelection(currency);

  const { logDepositButtonClick } = useDepositButtonClickedLog({
    method,
    paymentType: DEPOSIT_PAYMENT_TYPES.CRYPTO,
    currency: fiatCurrencyWatch,
    currencyToDeposit: currency,
    ratesByEUR,
    depositAmount: fiatAmountWatch,
    activeBonus,
    autoSelectedBonus,
    countOfSuccessfulDeposits,
    country
  });

  useDepositAmountChangedLog({
    method,
    paymentType: DEPOSIT_PAYMENT_TYPES.CRYPTO,
    currency: fiatCurrencyWatch,
    currencyToDeposit: currency,
    ratesByEUR,
    currentAmount: fiatAmountWatch,
    countOfSuccessfulDeposits,
    country
  });

  useDepositViewedLog({
    method,
    paymentType: DEPOSIT_PAYMENT_TYPES.CRYPTO,
    defaultAmount: defaultFiatAmount,
    ratesByEUR,
    currency,
    countOfSuccessfulDeposits,
    country
  });

  const handleBonusChange = ({ bonusId, type }) => {
    handleSelectBonusSystemBonus({ bonusId, type });
    setActiveBonus(bonusId);
  };

  const handleBuyCrypto = useCallback(
    async (fieldsData) => {
      logDepositButtonClick();
      const payload = {
        amount: fieldsData.fiatAmount,
        cryptoCurrency: fieldsData.cryptoCurrency,
        fiatCurrency: fieldsData.fiatCurrency,
        providerId: fieldsData.providerId,
        openIframe: true,
        setRedirectUrl
      };

      await buyCrypto(payload);
    },
    [logDepositButtonClick, buyCrypto]
  );

  return (
    <>
      <FormBuilder
        wrapperClassName={styles.formContainer}
        componentsMap={localFormComponentsTypes}
        onSubmit={handleBuyCrypto}
        formConfig={{ mode: 'onChange' }}
        formMethods={formMethods}
        formProps={{ isLoading }}
      >
        <ProviderSelect
          name={providerFieldName}
          size="m"
          label="web.onramp.dropdown.provider.label"
          onSelectedProviderStateChange={setIsProviderSupported}
          providerFieldName={providerFieldName}
          defaultValues={defaultValues}
          selectedCurrency={currency}
          setCryptoAmount={setCryptoAmount}
          validationTypes={[FORM_VALIDATION_TYPES.REQUIRED]}
        />
        <Box direction="column" gap="xs">
          <RampAmount
            name="fiatAmount"
            key={`amount-${currency}`}
            size="m"
            label="web.onramp.input.amount_in_fiat.title"
            labelValues={[fiatCurrencyWatch]}
            allowClean={true}
            placeholder="0"
            autoComplete="off"
            currencyComponent={CurrencySelect}
            currencyProps={{
              currencyComponentName: CURRENCY_TYPE.FIAT
            }}
            setLoader={setIsLoading}
            currencyFieldName={currencyFieldName}
            cryptoCurrencyFieldName={cryptoCurrencyFieldName}
            currencyAmountFieldName={currencyAmountFieldName}
            validationTypes={[
              FORM_VALIDATION_TYPES.REQUIRED,
              {
                type: FORM_VALIDATION_TYPES.AMOUNT,
                parameters: [!allowDecimal]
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
          />
        </Box>
        <DepositBonusSelector
          onChange={handleBonusChange}
          selectedDepositCurrency={currency}
          {...rest}
        />
        <Disclaimer text="web.onramp.notification.disclaimer" />
        <Box className={styles.stickyFooter}>
          <SubmitButton
            type="submit"
            enableIsValid={true}
            classNames={{
              className: styles.submitButton,
              contentClass: styles.submitButtonContent
            }}
            disabled={
              isLoading || isAllProvidersNotSupported || !isProviderSupported
            }
            formProps={{ isLoading }}
            size={isDesktop ? 'l' : 'xl'}
            processingElement={
              <Icon
                size="s"
                className={styles.processingIcon}
                name="icons/general/state/loader"
              />
            }
          >
            {t(`web.onramp.button.buycrypto.label`)}
            {cryptoAmount ? (
              <>
                {' '}
                {cryptoAmount}&nbsp;{currency}
              </>
            ) : null}
          </SubmitButton>
        </Box>
      </FormBuilder>
    </>
  );
};
