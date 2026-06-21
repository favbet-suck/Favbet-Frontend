import { useMemo } from 'react';
import { AText, Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import {
  AmountInputField,
  FORM_VALIDATION_TYPES,
  FormBuilder,
  SubmitButton,
  useFormMethods
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { PAYMENT_TYPES, useDeposit } from '@namespace/payments-sw';
import { useGetCountryId } from '@namespace/user/src/hooks/useGetCountryId';
import { useUserStore } from '@namespace/user/src/store';
import { FIAT_IDS } from '../../../constants';
import { useFiatCurrenciesConfig } from '../../../hooks';
import { useBuyCryptoLogOptimove } from '../../../hooks/useBuyCryptoLogOptimove';
import { useDefaultFiatAmount } from '../../../hooks/useDefaultFiatAmount';
import { useDepositAmountChangedLog } from '../../../hooks/useDepositAmountChangedLog';
import { useDepositBonusSelection } from '../../../hooks/useDepositBonusSelection';
import { useDepositButtonClickedLog } from '../../../hooks/useDepositButtonClickedLog';
import { useDepositViewedLog } from '../../../hooks/useDepositViewedLog';
import {
  DEPOSIT_PAYMENT_TYPES,
  FIAT_DEPOSIT_FULL_REDIRECT_METHODS
} from '../../constants';
import { CurrencyChips } from '../../CurrencyChips';
import { DepositBonusSelector } from '../../DepositForm/components/DepositBonusSelector';
import { roundToCents, useAmountButtons } from './hooks/useAmountButtons';

import styles from './index.module.css';

export const BuyFiatForm = ({
  method,
  currency,
  setRedirectUrl,
  ratesByEUR
}) => {
  const { t } = useI18n();
  const amountFieldName = 'fiatAmount';

  const countOfSuccessfulDeposits = useUserStore('countOfSuccessfulDeposits');

  const country = useGetCountryId();

  const {
    activeBonus,
    autoSelectedBonus,
    handleSelectBonusSystemBonus,
    hasPotentialBonuses,
    selectionLoading,
    ...rest
  } = useDepositBonusSelection(currency);

  const { setActiveBonusId } = useBuyCryptoLogOptimove();

  const { onDeposit, isFetching: isLoading } = useDeposit({
    disableBodyAffection: true
  });
  const defaultFiatAmount = useDefaultFiatAmount(currency, ratesByEUR);

  const { isDesktop } = useDeviceStore();

  const defaultValues = {
    fiatAmount: defaultFiatAmount
  };

  const dynamicValues = {
    fiatAmount: defaultFiatAmount || ''
  };

  const formMethods = useFormMethods({
    mode: 'onChange',
    defaultValues
  });

  const { setValue, watch } = formMethods;

  const amountWatch = Number(watch(amountFieldName));

  const {
    limits: { min, max, paymentMethods }
  } = useFiatCurrenciesConfig(PAYMENT_TYPES.DEPOSIT_FIAT, currency);

  const setValueWithValidation = (value) => {
    setValue(amountFieldName, value, {
      shouldValidate: true,
      shouldDirty: true
    });
  };

  const { handleAmountButtonsChange, isDecreaseDisabled, isIncreaseDisabled } =
    useAmountButtons({
      getCurrentAmount: () => watch(amountFieldName),
      min,
      max,
      setValue: setValueWithValidation
    });

  const { onChangeLog } = useDepositAmountChangedLog({
    method,
    paymentType: DEPOSIT_PAYMENT_TYPES.FIAT,
    currency,
    ratesByEUR,
    currentAmount: amountWatch,
    countOfSuccessfulDeposits,
    country
  });

  const { logDepositButtonClick } = useDepositButtonClickedLog({
    method,
    paymentType: 'fiat',
    currency,
    ratesByEUR,
    depositAmount: amountWatch,
    activeBonus,
    autoSelectedBonus,
    countOfSuccessfulDeposits,
    country
  });

  useDepositViewedLog({
    method,
    paymentType: 'fiat',
    defaultAmount: defaultFiatAmount,
    ratesByEUR,
    currency,
    countOfSuccessfulDeposits,
    country
  });

  const onButtonsClick = (increment) => {
    onChangeLog(increment ? 'plus' : 'minus');
    handleAmountButtonsChange(increment);
  };

  const onChipsClick = (value) => {
    onChangeLog('chip');
    setValue(amountFieldName, value);
  };

  const handleBuyFiat = async (data) => {
    logDepositButtonClick();
    const result = await onDeposit(
      {
        ...data,
        amount: data.fiatAmount,
        currency,
        paymentMethod: method.toUpperCase(),
        isNodePayments: true,
        version: 'v2',
        serviceId: FIAT_IDS[currency],
        queryParams: { paymentType: 'fiat' }
      },
      null,
      false
    );

    if (!result) {
      return;
    }

    if (FIAT_DEPOSIT_FULL_REDIRECT_METHODS.includes(method)) {
      window.location.assign(result.data.redirectUrl);
    } else {
      setRedirectUrl(result.data.redirectUrl);
    }
  };

  const handleBonusChange = ({ bonusId, type }) => {
    handleSelectBonusSystemBonus({ bonusId, type });
    setActiveBonusId(bonusId);
  };

  const warnUser = (value) => {
    if (activeBonus) {
      const { minDeposit } = activeBonus.data;

      if (Number(value) < minDeposit) {
        return t('web.deposits.amountfield.mindepositwarning', [
          minDeposit,
          currency
        ]);
      }
    }

    return null;
  };

  const depositBonusValue = useMemo(() => {
    if (!hasPotentialBonuses) {
      return null;
    }

    const {
      data: {
        percentOfDeposit = 0,
        maxBonusAmount = 0,
        maxDeposit = 0,
        minDeposit = 0,
        freespinCount: PWSFreeSpinCount = 0
      } = {}
    } = activeBonus || {};

    const { data: { freespinCount = 0 } = {} } = autoSelectedBonus || {};

    if (
      (!percentOfDeposit && !freespinCount && !PWSFreeSpinCount) ||
      !amountWatch
    ) {
      return null;
    }
    let bonusSystemPart = null;
    let countedValue = 0;

    const minDepositTriggered = amountWatch >= Number(minDeposit);

    if (percentOfDeposit && minDepositTriggered) {
      if (amountWatch >= Number(maxDeposit)) {
        countedValue = maxBonusAmount;
      } else {
        countedValue = roundToCents(amountWatch * (percentOfDeposit / 100));
      }

      bonusSystemPart = `${countedValue} ${currency}${freespinCount || PWSFreeSpinCount ? ' + ' : ''}`;
    }

    if (PWSFreeSpinCount && minDepositTriggered) {
      bonusSystemPart = `${bonusSystemPart || ''}${t(
        'web.deposits.button.bonusreward.freespins',
        [PWSFreeSpinCount]
      )}${freespinCount ? ' + ' : ''}`;
    }

    const freeSpinsPart = freespinCount
      ? t('web.deposits.button.bonusreward.freespins', [freespinCount])
      : null;

    return t('web.deposits.button.bonusreward', [
      bonusSystemPart,
      freeSpinsPart
    ]);
  }, [
    activeBonus,
    autoSelectedBonus,
    amountWatch,
    currency,
    hasPotentialBonuses,
    t
  ]);

  return (
    <>
      <FormBuilder
        wrapperClassName={styles.formContainer}
        onSubmit={handleBuyFiat}
        formConfig={{ mode: 'onChange', defaultValues }}
        formProps={{ isLoading, dynamicValues }}
        formMethods={formMethods}
      >
        <Box direction="column" gap="xs">
          <AmountInputField
            name={amountFieldName}
            key={`${amountFieldName}-${currency}`}
            labelValues={[currency, min]}
            placeholder="0.00"
            size="m"
            withButtons={true}
            iconsColor="input_txt"
            autoComplete="off"
            allowClean={false}
            min={min}
            max={max}
            disableHold={false}
            currency={currency}
            hideCurrency={true}
            warn={warnUser}
            showCurrencySuffix={true}
            buttonsHandleAmountChange={onButtonsClick}
            buttonsDecreaseDisabled={isDecreaseDisabled}
            buttonsIncreaseDisabled={isIncreaseDisabled}
            disableValidationBorder={false}
            validationTypes={[
              FORM_VALIDATION_TYPES.REQUIRED,
              {
                type: FORM_VALIDATION_TYPES.AMOUNT,
                parameters: [
                  false,
                  min,
                  t('balance.deposit.form.minAmount', [min, currency]),
                  max,
                  t('balance.deposit.form.maxAmount', [max, currency])
                ]
              }
            ]}
            classNames={{
              wrapperClassName: styles.amountContainer,
              inputClassName: styles.amountInput,
              hintClassName: styles.amountHint
            }}
            amountWithButtonsClassNames={{
              wrapperClassName: styles.amountInputWrapper,
              buttonClassName: styles.inputButton,
              fontClassName: styles.amountInput
            }}
            disableBorder={true}
            isOnChangeValidation={true}
            inputType="number"
            disableChangeValueByScroll={true}
            withCents={true}
            defaultValueOnFormatting="0"
          />
          <CurrencyChips
            maxAmount={max}
            ratesByEUR={ratesByEUR}
            currency={currency}
            onChange={onChipsClick}
          />
        </Box>
        {paymentMethods.length > 0 ? (
          <DepositBonusSelector
            onChange={handleBonusChange}
            setActiveBonusId={setActiveBonusId}
            selectedDepositCurrency={currency}
            hasPotentialBonuses={hasPotentialBonuses}
            {...rest}
          />
        ) : null}
        <Box className={styles.stickyFooter}>
          <SubmitButton
            disabled={isLoading || selectionLoading}
            enableIsValid={true}
            size={isDesktop ? 'l' : 'xl'}
            formProps={{ isLoading: isLoading || selectionLoading }}
          >
            <Box direction="column" align="center">
              <AText breed="BU" className={styles.depositText}>
                {t(`web.deposits.button.buy_with_iq.label`)}
                {amountWatch ? (
                  <>
                    &nbsp;
                    {amountWatch} {currency}
                  </>
                ) : null}
              </AText>
              {depositBonusValue ? (
                <AText size="xs" className={styles.depositBonusValueText}>
                  {depositBonusValue}
                </AText>
              ) : null}
            </Box>
          </SubmitButton>
        </Box>
      </FormBuilder>
    </>
  );
};
