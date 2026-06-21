import clsx from 'clsx';
import { LOG_ACTIONS } from '@namespace/analytics';
import { BonusSlider } from '@namespace/bonuses';
import { useOtherSettings } from '@namespace/cms';
import {
  AmountInputField,
  FORM_VALIDATION_TYPES,
  FormBuilder,
  SubmitButton
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { PaymentFormWrapper } from '../../../../common/PaymentFormWrapper';
import { usePaySense } from '../../../../hooks/usePaySense';
import { DepositPaymentForm } from '../../../../types/depositPaymentForm';
import { PaySenseModal } from './components/PaySenseModal';

import styles from './index.module.css';

export const PaySenseDepositForm: DepositPaymentForm = ({
  onDeposit,
  isCreatingTransaction
}) => {
  const {
    currencySymbol,
    defaultValues,
    hasBonus,
    isModalOpen,
    maxDeposit,
    minDeposit,
    paymentServiceMessage,
    preset,
    qrCodeImage,
    redirectUrl,
    hideModal,
    onSubmit
  } = usePaySense({
    onDeposit
  });

  const { t } = useI18n();

  const { payments } = useOtherSettings();
  const { globalDisable } = payments ?? {};
  const { deposit: isDepositDisabled = false } = globalDisable ?? {};
  return (
    <PaymentFormWrapper
      hasInfoMessage={false}
      customFormWrapper={clsx(
        paymentServiceMessage && styles.customFormWrapper
      )}
    >
      {isModalOpen && (
        <PaySenseModal
          hideModal={hideModal}
          qrCodeImage={qrCodeImage}
          redirectUrl={redirectUrl}
        />
      )}

      <FormBuilder
        paymentServiceMessage={paymentServiceMessage}
        onSubmit={onSubmit}
        formConfig={{ mode: 'onBlur', defaultValues }}
      >
        <AmountInputField
          name="amount"
          label="personalOffice.balance.sw.forms.cardAmount"
          placeholder={t('web.balance.deposit.limits.placeholder', [
            minDeposit,
            maxDeposit,
            currencySymbol
          ])}
          data-role="amount-input"
          validationTypes={[
            FORM_VALIDATION_TYPES.REQUIRED,
            FORM_VALIDATION_TYPES.AMOUNT,
            {
              type: FORM_VALIDATION_TYPES.MIN_VALIDATOR,
              parameters: [
                minDeposit,
                'balance.deposit.form.minAmount',
                [currencySymbol]
              ]
            },
            {
              type: FORM_VALIDATION_TYPES.MAX_VALIDATOR,
              parameters: [
                maxDeposit,
                'balance.deposit.form.maxAmount',
                [currencySymbol]
              ]
            }
          ]}
          isOnChangeValidation={true}
          autoAmount={preset}
          inputType="text"
          disableChangeValueByScroll={true}
          analyticAction={LOG_ACTIONS.DEPOSIT_AMOUNT_ENTERED}
          classNames={{
            labelClassName: styles.labelClassName,
            containerClassName: styles.amountFieldWrapper,
            autoAmountClassName: styles.autoAmountWrapper,
            buttonClassName: styles.autoAmountButton
          }}
        />
        <BonusSlider hasBonus={hasBonus} />
        <SubmitButton
          value="balance.deposit.creditCard.makeDeposit"
          classNames={{
            className: `${styles.submitButton}`
          }}
          formProps={{
            isLoading: isCreatingTransaction
          }}
          disabled={isDepositDisabled}
        />
      </FormBuilder>
    </PaymentFormWrapper>
  );
};
