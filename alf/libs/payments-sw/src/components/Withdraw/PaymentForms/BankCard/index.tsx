import { useMemo } from 'react';
import { useOtherSettings } from '@namespace/cms';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { PAN_KEEPER_TYPES, usePanKeeper } from '@namespace/pankeeper';
import { Card } from '../../../../api/bankCard/types';
import { PaymentFormWrapper } from '../../../../common/PaymentFormWrapper';
import { Tax } from '../../../../common/Tax';
import { PAYMENT_TYPES } from '../../../../constants';
import { useGetPaymentService } from '../../../../store';
import { FormMethods } from '../../../../types/formMethods';
import { WithdrawPaymentForm } from '../../../../types/withdraw';
import { paymentSystemsComponentsMap } from '../constants';
import { getAmountInputHint, shouldUseAtwLimit } from '../utils';

import styles from './index.module.css';

type OnSubmitData = {
  amount: string;
  password: string;
  selectedToken: string;
};

export const BankCardWithdrawForm: WithdrawPaymentForm = ({
  onWithdraw,
  isCreatingTransaction,
  shouldShowAmountCurrency,
  isAtw,
  atwInfo
}) => {
  const { t } = useI18n();

  const {
    cardsList: userTokens,
    isLoading: isFetchingCards
  }: {
    cardsList: Card[];
    isLoading: boolean;
  } = usePanKeeper({
    initialPanKeeperType: PAN_KEEPER_TYPES.WITHDRAW,
    isNewApi: true
  });
  const {
    default: defaultServiceValue,
    currency,
    limits
  } = useGetPaymentService(PAYMENT_TYPES.WITHDRAW);

  const { min: minWithdraw, max: maxWithdraw } = limits ?? {};

  const defaultValues = {
    selectedToken: userTokens?.length ? userTokens[0].cardHash : '',
    amount: defaultServiceValue
  };

  const cardListOptions = useMemo(() => {
    if (userTokens?.length) {
      return userTokens.map(({ cardHash, cardMask }) => ({
        title: cardMask,
        value: cardHash
      }));
    }
    return [];
  }, [userTokens]);

  const { payments = {} } = useOtherSettings();
  const { isWithdrawalWithCentsAllowed = false } = payments;
  const maxWithdrawValidatorParams = shouldUseAtwLimit({
    isAtw,
    atw: atwInfo?.atw,
    maxWithdraw
  })
    ? [atwInfo?.atw, 'web.balance.withdrawal.atw.error', [atwInfo?.currency]]
    : [maxWithdraw, 'balance.withdraw.form.maxAmount', [currency]];

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.SELECT,
      name: 'selectedToken',
      label: 'personalOffice.balance.sw.forms.selectCardNumber',
      placeholder:
        'personalOffice.balance.sw.forms.selectCardNumber.placeholder',
      options: cardListOptions,
      'data-role': 'card-select'
    },
    {
      type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
      name: 'amount',
      label: 'personalOffice.balance.sw.forms.withdraw.cardAmount',
      placeholder:
        'personalOffice.balance.sw.forms.withdraw.cardAmount.placeholder',
      currency: shouldShowAmountCurrency ? currency : '',
      hint: getAmountInputHint({ isAtw, atwInfo, limits, currency, t }),
      validationTypes: [
        FORM_VALIDATION_TYPES.REQUIRED,
        {
          type: FORM_VALIDATION_TYPES.AMOUNT,
          parameters: [!isWithdrawalWithCentsAllowed]
        },
        {
          type: FORM_VALIDATION_TYPES.MIN_VALIDATOR,
          parameters: [
            minWithdraw,
            'balance.withdraw.form.minAmount',
            [currency]
          ]
        },
        {
          type: FORM_VALIDATION_TYPES.MAX_VALIDATOR,
          parameters: maxWithdrawValidatorParams
        }
      ],
      isOnChangeValidation: true,
      classNames: {
        containerClassName: styles.inputWrapper,
        buttonClassName: styles.autoAmountButton,
        hintClassName: styles.hintClassName
      },
      inputType: 'text',
      disableChangeValueByScroll: true,
      taxComponent: (
        // @ts-expect-error: TODO: remove once TypeScript will be added to Tax component
        <Tax classNames={{ wrapperClassName: styles.inputWrapper }} />
      )
    },
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'password',
      label: 'personalOffice.balance.sw.forms.withdraw.password',
      placeholder:
        'personalOffice.balance.sw.forms.withdraw.password.placeholder',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      inputType: 'password',
      classNames: {
        wrapperClassName: styles.inputWrapper
      },
      isOnChangeValidation: true,
      disableAutocompleteFieldsAbove: true,
      'data-role': 'password-input'
    },
    {
      type: FORM_COMPONENTS_TYPES.BONUS_NOTIFICATION
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'balance.deposit.creditCard.makeWithdraw',
      classNames: {
        className: `${styles.submitButton}`
      }
    }
  ];

  const onSubmit = async (
    { amount, password, selectedToken }: OnSubmitData,
    methods: FormMethods
  ) => {
    await onWithdraw(
      {
        amount,
        password,
        cardHash: selectedToken
      },
      { methods }
    );
  };

  return (
    <PaymentFormWrapper
      isUserCardsLoaded={!isFetchingCards}
      cardList={userTokens}
      hasInfoMessage={false}
      isLoading={isFetchingCards}
    >
      <FormBuilder
        wrapperClassName={styles.wrapperForm}
        components={componentsList}
        onSubmit={onSubmit}
        componentsMap={paymentSystemsComponentsMap}
        formConfig={{ mode: 'onChange', defaultValues }}
        formProps={{ isLoading: isCreatingTransaction }}
      />
    </PaymentFormWrapper>
  );
};
