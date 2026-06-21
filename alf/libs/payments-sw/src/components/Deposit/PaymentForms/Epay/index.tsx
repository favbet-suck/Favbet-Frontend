import { useMemo, useState } from 'react';
import { LOG_ACTIONS } from '@namespace/analytics';
import { BonusSlider } from '@namespace/bonuses';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { Token } from '../../../../api/tokens/types';
import { PaymentFormTypeRadio } from '../../../../common/PaymentFormTypeRadio';
import { PaymentFormWrapper } from '../../../../common/PaymentFormWrapper';
import { PAYMENT_FORM_VIEW_TYPES, PAYMENT_TYPES } from '../../../../constants';
import {
  useInitialDepositAmount,
  useTokens,
  useUkrainePaymentRedirect
} from '../../../../hooks';
import {
  STORE_PROPS,
  useGetPaymentService,
  usePaymentsStore
} from '../../../../store';
import { DepositPaymentForm } from '../../../../types/depositPaymentForm';

import styles from './index.module.css';

type OnSubmitData = {
  amount: string;
  token: string;
  selectedToken?: string;
};

const { USER_TOKENS } = STORE_PROPS;

export const EpayDepositForm: DepositPaymentForm = ({
  onDeposit,
  isCreatingTransaction,
  shouldShowAmountCurrency
}) => {
  const { ADD, LIST } = PAYMENT_FORM_VIEW_TYPES;
  const { t } = useI18n();
  const { replace } = useHistory();
  const [formView, setFormView] = useState(LIST);
  const isListView = formView === LIST;
  const userTokens = usePaymentsStore(USER_TOKENS);
  const [defaultToken = {} as Token] = userTokens;
  const { onAddToken, isFetchingCards } = useTokens();
  const { preset, currency, name, limits, hasBonus } = useGetPaymentService(
    PAYMENT_TYPES.DEPOSIT
  );

  const { min: minDeposit, max: maxDeposit } = limits ?? {};

  const uaPaymentRedirectUrl = useUkrainePaymentRedirect();
  const initialAmount = useInitialDepositAmount();

  const defaultValues = {
    token: '',
    amount: initialAmount,
    selectedToken: userTokens?.length ? defaultToken.paymentToken : ''
  };

  const cardListOptions = useMemo(
    () =>
      userTokens?.map(({ name: title, paymentToken }) => ({
        title,
        value: paymentToken
      })),
    [userTokens]
  );

  const firstControl =
    !userTokens?.length || formView === ADD
      ? {
          type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
          name: 'token',
          key: `${name}-token-input`,
          label: 'personalOffice.balance.sw.forms.cardNumber',
          placeholder: 'personalOffice.balance.sw.forms.cardNumber.placeholder',
          mask: '9999 - 9999 - 9999 - 9999',
          maskChar: '',
          validationTypes: [
            FORM_VALIDATION_TYPES.CREDIT_CARD_NUMBER_VALIDATOR,
            FORM_VALIDATION_TYPES.REQUIRED
          ],
          classNames: {
            containerClassName: styles.fieldsWrapper
          }
        }
      : {
          type: FORM_COMPONENTS_TYPES.SELECT,
          name: 'selectedToken',
          key: `${name}-token-select`,
          label: 'personalOffice.balance.sw.forms.selectCardNumber',
          placeholder:
            'personalOffice.balance.sw.forms.selectCardNumber.placeholder',
          options: cardListOptions,
          validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
          classNames: {
            containerClassName: styles.fieldsWrapper
          },
          analyticAction: LOG_ACTIONS.DEPOSIT_CHANGE_CARD,
          'data-role': 'card-select'
        };

  const componentsList = [
    firstControl,
    {
      type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
      name: 'amount',
      key: `${name}-amount-input`,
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
      disableChangeValueByScroll: true,
      analyticAction: LOG_ACTIONS.DEPOSIT_AMOUNT_ENTERED
    },
    {
      type: FORM_COMPONENTS_TYPES.EXTERNAL_COMPONENT,
      children: <BonusSlider hasBonus={hasBonus} />
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'personalOffice.balance.sw.deposit.card.makeDeposit',
      classNames: {
        className: `${styles.submitButton}`
      }
    }
  ];

  const onSubmit = async (data: OnSubmitData) => {
    if (uaPaymentRedirectUrl) {
      replace(uaPaymentRedirectUrl);
      return;
    }
    let token = isListView && data.selectedToken;
    if (!token) {
      const { paymentToken } = await onAddToken(
        data.token.replace(/[^\d]/g, '')
      );
      token = paymentToken;
    }
    if (token) {
      onDeposit({
        paymentToken: token,
        amount: data.amount
      });
    }
  };

  return (
    <PaymentFormWrapper hasInfoMessage={false} isLoading={isFetchingCards}>
      {!!userTokens?.length && (
        <PaymentFormTypeRadio setFormView={setFormView} formView={formView} />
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
