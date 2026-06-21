import { useState } from 'react';
import { BonusSlider } from '@namespace/bonuses';
import { useOtherSettings } from '@namespace/cms';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import {
  DepositPaymentForm,
  PaymentFormWrapper,
  useGetServiceProperties,
  usePaySense
} from '@namespace/payments-sw';
import { useGetIsUserSelfExcluded } from '../../../hooks/useGetIsUserSelfExcluded';
import useIsMandatoryLimit from '../hooks/useIsMandatoryLimit';
import useIsShouldVerifyBeforeLimitFlow from '../hooks/useIsShouldVerifyBeforeLimitFlow';
import { PaySenseModal } from './components/PaySenseModal';

import styles from './index.module.css';

export const PaySenseDepositForm: DepositPaymentForm = ({
  onDeposit,
  isCreatingTransaction
}) => {
  const {
    currencySymbol: currency,
    defaultValues,
    hasBonus,
    isModalOpen,
    maxDeposit,
    minDeposit,
    preset,
    qrCodeImage,
    redirectUrl,
    hideModal,
    onSubmit
  } = usePaySense({
    onDeposit
  });
  const [depositAmount, setDepositAmount] = useState('');
  const { t, c } = useI18n();
  const { amount } = useGetServiceProperties();
  const isMandatoryLimit = useIsMandatoryLimit();
  const { isUserSelfExcluded } = useGetIsUserSelfExcluded();
  const isShouldVerifyBeforeLimitFlow = useIsShouldVerifyBeforeLimitFlow();
  const formattedCurrentCurrency = c.formatCurrencySymbol(currency);
  const { globalDisable: { deposit: disabledDeposit = false } = {} } =
    useOtherSettings();

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
      name: 'amount',
      placeholder: 'personalOffice.balance.sw.forms.cardAmount.placeholder',
      hint: t('personalOffice.balance.sw.forms.cardAmount.casinoUa.hint', [
        minDeposit,
        maxDeposit,
        amount
      ]),
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        FORM_VALIDATION_TYPES.AMOUNT,
        {
          type: FORM_VALIDATION_TYPES.MIN_VALIDATOR,
          parameters: [minDeposit, 'balance.deposit.form.minAmount', [currency]]
        },
        ...(isMandatoryLimit
          ? []
          : [
              {
                type: FORM_VALIDATION_TYPES.MAX_VALIDATOR,
                parameters: [
                  maxDeposit,
                  'balance.deposit.form.maxAmount',
                  [currency]
                ]
              }
            ])
      ],
      isOnChangeValidation: true,
      classNames: {
        containerClassName: styles.amountInputWrapper,
        buttonClassName: styles.autoAmountButton,
        hintClassName: styles.hintClassName,
        hintErrorClassName: styles.hintErrorClassName,
        autoAmountClassName: styles.autoAmount
      },
      withButtons: true,
      autoAmount: preset,
      inputType: 'text',
      disableChangeValueByScroll: true,
      setAmountValue: setDepositAmount
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'personalOffice.balance.sw.deposit.card.casinoUa.makeDeposit',
      ...(Number(depositAmount) >= Number(minDeposit) && {
        valueParams: [depositAmount, formattedCurrentCurrency]
      }),
      size: 'xl',
      actionType: 'color4',
      classNames: {
        className: `${styles.submitButton}`
      },
      disabled:
        disabledDeposit ||
        isMandatoryLimit ||
        isShouldVerifyBeforeLimitFlow ||
        isUserSelfExcluded,
      enableIsValid: true
    },
    {
      type: FORM_COMPONENTS_TYPES.EXTERNAL_COMPONENT,
      children: (
        <BonusSlider
          hasBonus={hasBonus}
          depositAmount={Number(depositAmount)}
        />
      )
    }
  ];
  return (
    <PaymentFormWrapper
      customFormWrapper={styles.wrapper}
      hasInfoMessage={false}
      haveServiceProperties={false}
    >
      {isModalOpen && (
        <PaySenseModal
          hideModal={hideModal}
          qrCodeImage={qrCodeImage}
          redirectUrl={redirectUrl}
        />
      )}

      <FormBuilder
        wrapperClassName={styles.wrapperForm}
        components={componentsList}
        onSubmit={onSubmit}
        formConfig={{ mode: 'onBlur', defaultValues }}
        formProps={{ isLoading: isCreatingTransaction }}
      />
    </PaymentFormWrapper>
  );
};
