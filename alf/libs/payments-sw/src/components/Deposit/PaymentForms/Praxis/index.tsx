import { isEmpty } from 'lodash-es';
import { Box } from '@alf/uikit';
import { BonusSlider } from '@namespace/bonuses';
import { useCurrencyConvertation } from '@namespace/common';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { useColorScheme } from '@namespace/themes';
import { useUserStore } from '@namespace/user/src/store';
import { PaymentFormWrapper } from '../../../../common/PaymentFormWrapper';
import { PAYMENT_TYPES } from '../../../../constants';
import { useInitialDepositAmount } from '../../../../hooks';
import { useGetPaymentService } from '../../../../store';
import { DepositPaymentForm } from '../../../../types/depositPaymentForm';
import { iconPath } from '../../../../utils';

import styles from './index.module.css';

export type OnSubmitData = {
  amount: string;
};

export const PraxisDepositForm: DepositPaymentForm = ({
  onDeposit,
  isCreatingTransaction,
  shouldShowAmountCurrency
}) => {
  const countryId = useUserStore('countryId');
  const { t } = useI18n();
  const {
    name,
    preset,
    currency,
    methods = {},
    limits,
    hasBonus
  } = useGetPaymentService(PAYMENT_TYPES.DEPOSIT);
  const { min: minDeposit, max: maxDeposit } = limits ?? {};

  const { convertationEnabled, getConvertedAmount } = useCurrencyConvertation();
  const initialAmount = useInitialDepositAmount();

  const {
    amounts: minDepositConvertedAmount,
    currency: minDepositConvertedCurrency
  } = getConvertedAmount({
    amount: `${minDeposit}`,
    additionalFormatting: true,
    currency
  });

  const {
    amounts: maxDepositConvertedAmount,
    currency: maxDepositConvertedCurrency
  } = getConvertedAmount({
    amount: `${maxDeposit}`,
    additionalFormatting: true,
    currency
  });

  const defaultValues = {
    amount: initialAmount
  };

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
      name: 'amount',
      key: `${name}-amount-input`,
      label: 'personalOffice.balance.sw.forms.deposit.praxisAmount',
      placeholder: 'personalOffice.balance.sw.forms.praxisAmount.placeholder',
      currency: shouldShowAmountCurrency ? currency : '',
      displayCurrencyConvertation: true,
      hint: t('personalOffice.balance.sw.forms.praxisAmount.hint', [
        `${minDeposit} ${currency}${
          convertationEnabled
            ? ` | ${minDepositConvertedAmount} ${minDepositConvertedCurrency}`
            : ''
        }`
      ]),
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        FORM_VALIDATION_TYPES.AMOUNT,
        {
          type: FORM_VALIDATION_TYPES.MIN_VALIDATOR,
          parameters: [
            minDeposit,
            'balance.deposit.form.minAmount',
            [
              `${currency}${
                convertationEnabled
                  ? ` | ${minDepositConvertedAmount} ${minDepositConvertedCurrency}`
                  : ''
              }`
            ]
          ]
        },
        {
          type: FORM_VALIDATION_TYPES.MAX_VALIDATOR,
          parameters: [
            maxDeposit,
            'balance.deposit.form.maxAmount',
            [
              `${currency}${
                convertationEnabled
                  ? ` | ${maxDepositConvertedAmount} ${maxDepositConvertedCurrency}`
                  : ''
              }`
            ]
          ]
        }
      ],
      isOnChangeValidation: true,
      classNames: {
        containerClassName: styles.amountInputWrapper,
        buttonClassName: `${styles.autoAmountButton} ${
          convertationEnabled ? styles.autoAmountConvertedButton : ''
        }`,
        hintClassName: styles.hintClassName
      },
      autoAmount: preset,
      inputType: 'text',
      disableChangeValueByScroll: true
    },
    {
      type: FORM_COMPONENTS_TYPES.EXTERNAL_COMPONENT,
      children: <BonusSlider hasBonus={hasBonus} />
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'personalOffice.balance.sw.deposit.praxis.makeDeposit',
      classNames: {
        className: styles.submitButton
      }
    }
  ];

  const onSubmit = (data: OnSubmitData) => {
    onDeposit({
      amount: data.amount
    });
  };

  const {
    colorScheme: { selectedColorMode }
  } = useColorScheme();

  return (
    <PaymentFormWrapper hasInfoMessage={false}>
      <Box gap="m" wrap={true} className={styles.wrapperForm}>
        {!isEmpty(methods) &&
          methods[countryId]?.map(
            (item) =>
              !isEmpty(item) && (
                <img
                  key={item?.name}
                  className={styles.img}
                  src={iconPath(item, selectedColorMode)}
                  alt={item?.name || ''}
                />
              )
          )}
      </Box>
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
