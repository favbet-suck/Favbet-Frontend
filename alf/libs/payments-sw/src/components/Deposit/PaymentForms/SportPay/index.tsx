import { useMemo, useState } from 'react';
import { BonusSlider } from '@namespace/bonuses';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { PaymentFormTypeRadio } from '../../../../common/PaymentFormTypeRadio';
import { PaymentFormWrapper } from '../../../../common/PaymentFormWrapper';
import { PAYMENT_FORM_VIEW_TYPES, PAYMENT_TYPES } from '../../../../constants';
import {
  useLastDepositAmount,
  useTokens,
  useUkrainePaymentRedirect
} from '../../../../hooks';
import {
  STORE_PROPS,
  useGetPaymentService,
  usePaymentsStore
} from '../../../../store';
import { DepositPaymentForm } from '../../../../types/depositPaymentForm';
import { SportPaySuccessScreen } from './SuccessScreen';

import styles from './index.module.css';

type OnSubmitData = {
  amount: string;
  token: string;
  selectedToken?: string;
};

const { USER_TOKENS } = STORE_PROPS;

export const SportPayDepositForm: DepositPaymentForm = ({
  onDeposit,
  isCreatingTransaction,
  shouldShowAmountCurrency
}) => {
  const { ADD, LIST } = PAYMENT_FORM_VIEW_TYPES;
  const { t } = useI18n();
  const { replace } = useHistory();
  const [formView, setFormView] = useState(LIST);
  const isListView = formView === LIST;
  const [operationId, setOperationId] = useState<number | null>(null);
  const userTokens = usePaymentsStore(USER_TOKENS);
  const { onAddToken, isFetchingCards } = useTokens();
  const {
    preset,
    currency,
    name,
    limits,
    cardBIN = [],
    hasBonus
  } = useGetPaymentService(PAYMENT_TYPES.DEPOSIT);
  const { lastDepositAmount: defaultServiceValue } = useLastDepositAmount();

  const { min: minDeposit, max: maxDeposit } = limits ?? {};

  const uaPaymentRedirectUrl = useUkrainePaymentRedirect();

  const defaultValues = {
    token: '',
    amount: defaultServiceValue,
    selectedToken: userTokens?.length ? userTokens[0].paymentToken : ''
  };

  const cardListOptions = useMemo(
    () =>
      userTokens.map(({ name: title, paymentToken }) => ({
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
          label: 'web.personalOffice.balance.sw.forms.cardSportPay',
          placeholder:
            'web.personalOffice.balance.sw.forms.cardSportPay.placeholder',
          mask: '9999 - 9999 - 9999 - 9999',
          maskChar: '',
          isOnChangeValidation: true,
          validationTypes: [
            {
              type: FORM_VALIDATION_TYPES.BIN_CARD_NUMBER_VALIDATOR,
              parameters: [[16], cardBIN]
            },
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
          label: 'web.personalOffice.balance.sw.forms.selectCardSportPay',
          placeholder:
            'web.personalOffice.balance.sw.forms.selectCardSportPay.placeholder',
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
      disableChangeValueByScroll: true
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
      const result = await onDeposit(
        {
          paymentToken: token,
          amount: data.amount
        },
        '',
        false
      );

      if (!result?.errorCode && result?.operationId) {
        setOperationId((result as { operationId: number }).operationId);
      }
    }
  };

  if (operationId) {
    return <SportPaySuccessScreen traceId={operationId} />;
  }

  return (
    <PaymentFormWrapper hasInfoMessage={false} isLoading={isFetchingCards}>
      {!!userTokens.length && (
        <PaymentFormTypeRadio setFormView={setFormView} formView={formView} />
      )}
      <FormBuilder
        wrapperClassName={styles.wrapperForm}
        components={componentsList}
        onSubmit={onSubmit}
        formConfig={{ mode: 'onChange', defaultValues }}
        formProps={{ isLoading: isCreatingTransaction }}
      />
    </PaymentFormWrapper>
  );
};
