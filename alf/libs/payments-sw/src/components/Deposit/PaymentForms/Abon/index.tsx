import { useCallback } from 'react';
import { BonusSlider } from '@namespace/bonuses';
import { useCurrencyConvertation } from '@namespace/common';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder,
  useFormMethods
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { PaymentFormWrapper } from '../../../../common/PaymentFormWrapper';
import { TaxByVoucher } from '../../../../common/Tax/TaxByVoucher';
import { PAYMENT_TYPES } from '../../../../constants';
import {
  PAYMENT_SYSTEMS_COMPONENTS_MAP,
  PAYMENT_SYSTEMS_FORM_COMPONENTS_TYPES
} from '../../../../constants/formComponents';
import { useGetTaxesByCode } from '../../../../hooks';
import { useGetPaymentService } from '../../../../store';
import { DepositPaymentForm } from '../../../../types/depositPaymentForm';
import { CheckboxLabel } from './CheckboxLabel';
import { InfoMsg } from './InfoMsg';
import { TokenlessInfoMsg } from './TokenlessInfoMsg';

import styles from './index.module.css';

export const AbonDepositForm: DepositPaymentForm = ({
  onDeposit,
  isCreatingTransaction
}) => {
  const { t } = useI18n();

  const {
    currency,
    limits,
    hasBonus,
    withoutToken = false
  } = useGetPaymentService(PAYMENT_TYPES.DEPOSIT);
  const InfoMsgComp = withoutToken ? TokenlessInfoMsg : InfoMsg;
  const minDeposit = limits?.min;

  const { convertationEnabled, getConvertedAmount } = useCurrencyConvertation();
  const { amounts: convertedAmount, currency: convertedCurrency } =
    getConvertedAmount({
      amount: `${minDeposit}`,
      additionalFormatting: true,
      currency
    });

  const defaultValues = {
    token: '',
    confirmTermsCheckbox: withoutToken
  };

  const formMethods = useFormMethods({ defaultValues });
  const { watch } = formMethods;
  const tokenField = watch('token');
  const { isError, isFetching, taxes } = useGetTaxesByCode({
    token: tokenField
  });

  const codeLabel = withoutToken
    ? 'web.balance.deposit.abon.code'
    : 'personalOffice.balance.sw.deposit.abon.forms.code';
  const codePlaceholder = withoutToken
    ? 'web.balance.deposit.abon.placeholder.entercode'
    : '_ _ _ _  _ _ _ _  _ _ _ _  _ _ _ _';

  const componentsList = [
    {
      type: PAYMENT_SYSTEMS_FORM_COMPONENTS_TYPES.VOUCHER_CODE,
      label: codeLabel,
      name: 'token',
      placeholder: codePlaceholder,
      mask: '9999 9999 9999 9999',
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        {
          type: FORM_VALIDATION_TYPES.REGEXP_VALIDATOR,
          parameters: [
            /^[\d]{4}\s[\d]{4}\s[\d]{4}\s[\d]{4}$/,
            'balance.deposit.form.abon.code.error'
          ]
        }
      ],
      taxComponent: TaxByVoucher,
      taxes,
      classNames: {
        containerClassName: styles.fieldsWrapper
      }
    },
    !withoutToken && {
      type: FORM_COMPONENTS_TYPES.INFO_MESSAGE,
      icon: '',
      label: t('personalOffice.balance.sw.deposit.abon.forms.min.amount', [
        `${minDeposit} ${currency}${
          convertationEnabled
            ? ` | ${convertedAmount} ${convertedCurrency}`
            : ''
        }`
      ]),
      classNames: {
        wrapperClassName: styles.minAmountWrapper,
        labelClassName: styles.minAmountLabelClassName
      }
    },
    {
      type: FORM_COMPONENTS_TYPES.CHECKBOX_FIELD,
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      name: 'confirmTermsCheckbox',
      LabelComponent: <CheckboxLabel />
    },
    {
      type: FORM_COMPONENTS_TYPES.EXTERNAL_COMPONENT,
      children: <BonusSlider hasBonus={hasBonus} />
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'personalOffice.balance.sw.deposit.card.makeDeposit',
      enableIsValid: true,
      enableIsDirty: true,
      dirtyFields: Object.keys(defaultValues),
      defaultValues,
      classNames: {
        className: styles.submitButton
      },
      disabled: withoutToken ? isError || isFetching : false
    }
  ];

  const onSubmit = useCallback(
    ({ token = '' }) => {
      const code = token.replace(/[^\d]/g, '');
      const payload = withoutToken
        ? {
            voucherId: code,
            isNodePayments: true
          }
        : {
            paymentToken: code
          };

      onDeposit(
        { ...payload, voucherAmount: taxes?.amount },
        '',
        !withoutToken
      );
    },
    [onDeposit, withoutToken, taxes?.amount]
  );

  return (
    <PaymentFormWrapper customInfoComp={InfoMsgComp}>
      <FormBuilder
        wrapperClassName={styles.wrapperForm}
        components={componentsList}
        componentsMap={PAYMENT_SYSTEMS_COMPONENTS_MAP}
        onSubmit={onSubmit}
        formConfig={{ mode: 'onChange', defaultValues }}
        formProps={{ isLoading: isCreatingTransaction }}
        formMethods={formMethods}
      />
    </PaymentFormWrapper>
  );
};
