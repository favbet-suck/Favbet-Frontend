import { useMemo, useState } from 'react';
import { BonusSlider } from '@namespace/bonuses';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { PaymentFormTypeRadio } from '../../../../common/PaymentFormTypeRadio';
import { PaymentFormWrapper } from '../../../../common/PaymentFormWrapper';
import { PAYMENT_FORM_VIEW_TYPES, PAYMENT_TYPES } from '../../../../constants';
import { useInitialDepositAmount, useTokens } from '../../../../hooks';
import {
  STORE_PROPS,
  useGetPaymentService,
  usePaymentsStore
} from '../../../../store';
import { DepositPaymentForm } from '../../../../types/depositPaymentForm';

import styles from './index.module.css';

export type OnSubmitData = {
  amount: string;
  token: string;
  selectedToken?: string;
};

const { USER_TOKENS } = STORE_PROPS;

export const EcoPayzDepositForm: DepositPaymentForm = ({
  onDeposit,
  isCreatingTransaction,
  shouldShowAmountCurrency
}) => {
  const { t } = useI18n();
  const { LIST, ADD } = PAYMENT_FORM_VIEW_TYPES;
  const [formView, setFormView] = useState(LIST);
  const isListView = formView === LIST;
  const userTokens = usePaymentsStore(USER_TOKENS);
  const {
    preset,
    currency,
    token: serviceToken,
    limits,
    hasBonus
  } = useGetPaymentService(PAYMENT_TYPES.DEPOSIT);
  const { onAddToken, isFetchingCards } = useTokens(
    PAYMENT_TYPES.DEPOSIT,
    serviceToken.type || 'id'
  );

  const initialAmount = useInitialDepositAmount();

  const { min: minDeposit, max: maxDeposit } = limits ?? {};

  const defaultValues = {
    selectedToken: userTokens?.length ? userTokens[0].paymentToken : '',
    amount: initialAmount
  };

  const cardListOptions = useMemo(
    () =>
      userTokens.map(({ name, paymentToken }) => ({
        title: name,
        value: paymentToken
      })),
    [userTokens]
  );

  const firstControl =
    !userTokens?.length || formView === ADD
      ? {
          type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
          name: 'token',
          label: 'personalOffice.balance.sw.forms.account',
          placeholder: 'personalOffice.balance.sw.forms.account.placeholder',
          validationTypes: [
            FORM_VALIDATION_TYPES.NUMBER_FORMAT_VALIDATOR,
            FORM_VALIDATION_TYPES.REQUIRED
          ],
          classNames: {
            containerClassName: styles.fieldsWrapper
          }
        }
      : {
          type: FORM_COMPONENTS_TYPES.SELECT,
          name: 'selectedToken',
          label: 'personalOffice.balance.sw.forms.account',
          placeholder: 'personalOffice.balance.sw.forms.account.placeholder',
          options: cardListOptions,
          validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
          classNames: {
            containerClassName: styles.fieldsWrapper
          },
          'data-role': 'wallet-select'
        };

  const componentsList = [
    firstControl,
    {
      type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
      name: 'amount',
      label: 'personalOffice.balance.sw.forms.cardAmount',
      placeholder: 'personalOffice.balance.sw.forms.cardAmount.placeholder',
      currency: shouldShowAmountCurrency ? currency : '',
      hint: t('personalOffice.balance.sw.forms.cardAmount.hint', [
        minDeposit,
        currency
      ]),
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        FORM_VALIDATION_TYPES.AMOUNT,
        {
          type: FORM_VALIDATION_TYPES.MIN_VALIDATOR,
          parameters: [minDeposit, 'balance.deposit.form.minAmount', [currency]]
        },
        {
          type: FORM_VALIDATION_TYPES.MAX_VALIDATOR,
          parameters: [maxDeposit, 'balance.deposit.form.maxAmount', [currency]]
        }
      ],
      isOnChangeValidation: true,
      classNames: {
        containerClassName: styles.amountInputWrapper,
        buttonClassName: styles.autoAmountButton,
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
      value: 'balance.deposit.creditCard.makeDeposit',
      enableIsValid: true,
      classNames: {
        className: `${styles.submitButton}`
      }
    }
  ];

  const onSubmit = async ({
    selectedToken,
    token: accountToken,
    amount
  }: OnSubmitData) => {
    let token = isListView && selectedToken;
    if (!token) {
      const { paymentToken } = await onAddToken(
        accountToken.split(' ').join('')
      );
      token = paymentToken;
    }
    if (token) {
      onDeposit({
        paymentToken: token,
        amount
      });
    }
  };

  return (
    <PaymentFormWrapper hasInfoMessage={false} isLoading={isFetchingCards}>
      {!!userTokens.length && (
        <PaymentFormTypeRadio
          setFormView={setFormView}
          formView={formView}
          translations={{
            primaryBtnLabel:
              'personalOffice.balance.sw.forms.formTypeSelector.wallets',
            secondaryBtnLabel:
              'personalOffice.balance.sw.forms.formTypeSelector.addWallet'
          }}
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
