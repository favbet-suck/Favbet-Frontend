import { useCallback, useMemo, useState } from 'react';
import { Box } from '@alf/uikit';
import { useActiveBsWithdrawBonus } from '@namespace/bonuses';
import { useOtherSettings } from '@namespace/cms';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder,
  useFormMethods
} from '@namespace/forms';
import { CURRENCY_TYPE, PreWagerConfirmModal } from '@namespace/payments-sw';
import { Alert } from '../../../common/Alert';
import { CurrencySelect } from '../../../common/CurrencySelect';
import { useSellCrypto } from '../../../hooks';
import { usePreWagerBonusesObserverOnWithdraw } from '../../../hooks/usePreWagerBonusesObserverOnWithdraw';
import {
  localFormComponentsTypes,
  RAMP_FORM_COMPONENTS_TYPES
} from '../../constants';
import { handleAmountChange } from './handleAmountChange';
import { Tax } from './Tax';

import styles from './index.module.css';

export const SellCryptoForm = () => {
  const [showPreWagerModal, setShowPreWagerModal] = useState(null);
  const activeWagerBonus = useActiveBsWithdrawBonus();
  const { payments = {} } = useOtherSettings();
  const { isWithdrawalWithCentsAllowed = false } = payments;
  const providerFieldName = 'providerId';
  const currencyFieldName = 'cryptoCurrency';
  const { isFetching, sellCrypto } = useSellCrypto();
  const defaultValues = useMemo(
    () => ({
      amount: '',
      [currencyFieldName]: 'BTC',
      [providerFieldName]: 'moonpay'
    }),
    []
  );
  const formMethods = useFormMethods({ mode: 'onChange', defaultValues });

  const { onSuccess } = usePreWagerBonusesObserverOnWithdraw({ formMethods });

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

  const [currencyCode, setCurrencyCode] = useState('BTC');

  const [isProviderSupported, setIsProviderSupported] = useState(true);

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
      name: 'amount',
      label: 'web.offramp.input.amount.label',
      placeholder: '0.00000000',
      autoComplete: 'off',
      currencyComponent: CurrencySelect,
      currencyProps: {
        currencyComponentName: CURRENCY_TYPE.CRYPTO,
        onChange: setCurrencyCode
      },
      taxComponent: <Tax targetCurrency={currencyCode} />,
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        {
          type: FORM_VALIDATION_TYPES.AMOUNT,
          parameters: [!isWithdrawalWithCentsAllowed]
        }
      ],
      classNames: {
        wrapperClassName: styles.amountContainer,
        inputClassName: styles.amountInput,
        hintClassName: styles.amountHint
      },
      isOnChangeValidation: true,
      inputType: 'text',
      disableChangeValueByScroll: true,
      withCents: isWithdrawalWithCentsAllowed,
      formatRules: { allowNull: true },
      customHandleChange: handleAmountChange
    },
    {
      type: RAMP_FORM_COMPONENTS_TYPES.PROVIDER_SELECT,
      name: providerFieldName,
      providerFieldName,
      currencyFieldName,
      label: 'web.offramp.dropdown.provider.label',
      onSelectedProviderStateChange: setIsProviderSupported,
      defaultValues,
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED]
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'web.offramp.button.sellcrypto.label',
      disabled: !isProviderSupported,
      classNames: {
        className: styles.submitButton
      }
    },
    {
      type: RAMP_FORM_COMPONENTS_TYPES.DISCLAIMER,
      text: 'web.offramp.notification.delay'
    }
  ];

  return (
    <Box direction="column" className={styles.formWrapper}>
      {activeWagerBonus && <Alert />}
      {showPreWagerModal && (
        <PreWagerConfirmModal
          onConfirm={showPreWagerModal}
          onClose={() => setShowPreWagerModal(null)}
        />
      )}

      <FormBuilder
        wrapperClassName={styles.formContainer}
        componentsMap={localFormComponentsTypes}
        components={componentsList}
        onSubmit={onSubmit}
        formMethods={formMethods}
        formProps={{
          isLoading: isFetching
        }}
      />
    </Box>
  );
};
