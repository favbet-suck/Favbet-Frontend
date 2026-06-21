import { useMemo, useState } from 'react';
import { BonusSlider } from '@namespace/bonuses';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { PAN_KEEPER_TYPES } from '@namespace/pankeeper';
import { useHistory } from '@namespace/router';
import { Card } from '../../../../api/bankCard/types';
import { PaymentFormTypeRadio } from '../../../../common/PaymentFormTypeRadio';
import { PaymentFormWrapper } from '../../../../common/PaymentFormWrapper';
import { PAYMENT_FORM_VIEW_TYPES, PAYMENT_TYPES } from '../../../../constants';
import {
  PAYMENT_SYSTEMS_COMPONENTS_MAP,
  PAYMENT_SYSTEMS_FORM_COMPONENTS_TYPES
} from '../../../../constants/formComponents';
import {
  useLastDepositAmount,
  useUkrainePaymentRedirect
} from '../../../../hooks';
import {
  STORE_PROPS,
  useGetPaymentService,
  usePaymentsStore
} from '../../../../store';
import { DepositPaymentForm } from '../../../../types/depositPaymentForm';
import { PankeeperInstance } from '../../../../types/pankeeper';
import { isCardHashService } from '../../../../utils';

import styles from './index.module.css';

type OnSubmitData = {
  amount: string;
};

export const BankCardDepositForm: DepositPaymentForm = ({
  onDeposit,
  isCreatingTransaction,
  shouldShowAmountCurrency
}) => {
  const recommendedDepositAmount = usePaymentsStore(
    STORE_PROPS.RECOMMENDED_DEPOSIT_AMOUNT
  );
  const { t } = useI18n();
  const { replace } = useHistory();
  const { ADD, LIST } = PAYMENT_FORM_VIEW_TYPES;
  const [formView, setFormView] = useState(LIST);
  const {
    preset,
    currency,
    serviceId,
    limits,
    hasBonus = false
  } = useGetPaymentService(PAYMENT_TYPES.DEPOSIT);
  const { lastDepositAmount } = useLastDepositAmount();

  const isCardHashMode = isCardHashService(serviceId);

  const uaPaymentRedirectUrl = useUkrainePaymentRedirect();

  const [
    {
      getCardHash,
      setPanKeeperType,
      isCardListEmpty,
      activeCard,
      isCardInputReady,
      hideGlobalError: hidePankeeperError = () => {}
    } = {} as PankeeperInstance,
    setPanKeeperInstance
  ] = useState<PankeeperInstance>({} as PankeeperInstance);

  const [shouldValidatePankeeper, setShouldValidatePankeeper] = useState(false);

  const switchFormView = (view: string) => {
    setFormView(view);
    setPanKeeperType(
      view === ADD ? PAN_KEEPER_TYPES.ADD : PAN_KEEPER_TYPES.DEPOSIT
    );
    setShouldValidatePankeeper(false);
    hidePankeeperError();
  };

  const { min: minDeposit, max: maxDeposit } = limits ?? {};
  const defaultDepositAmount = recommendedDepositAmount ?? lastDepositAmount;

  const defaultValues = {
    amount: defaultDepositAmount
  };

  const dynamicValues = useMemo(
    () => ({
      amount: defaultDepositAmount
    }),
    [defaultDepositAmount]
  );

  const componentsList = [
    {
      type: PAYMENT_SYSTEMS_FORM_COMPONENTS_TYPES.PAN_KEEPER_FORM,
      setInstance: setPanKeeperInstance,
      isExtendedEditMode: isCardHashMode,
      isSingleWallet: true,
      shouldTriggerValidation: shouldValidatePankeeper,
      className: styles.fieldsWrapper
    },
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
    if (!isCardInputReady) {
      // eslint-disable-next-line consistent-return
      return setShouldValidatePankeeper(true);
    }
    try {
      const { cardHash: hash } = activeCard || ({} as Card);
      let panHash = hash;
      if (isCardHashMode) {
        const { cardHash } = (await getCardHash()) as { cardHash: string };
        panHash = panHash || cardHash;
      }

      const additionalParams = panHash ? { cardHash: panHash } : {};
      // eslint-disable-next-line consistent-return
      return onDeposit({
        ...data,
        ...additionalParams
      });
    } catch (e) {
      // eslint-disable-next-line consistent-return
      return console.error(e);
    }
  };

  return (
    <PaymentFormWrapper hasInfoMessage={false}>
      {!isCardListEmpty && (
        <PaymentFormTypeRadio
          setFormView={switchFormView}
          formView={formView}
        />
      )}
      <FormBuilder
        wrapperClassName={styles.wrapperForm}
        components={componentsList}
        componentsMap={PAYMENT_SYSTEMS_COMPONENTS_MAP}
        onSubmit={onSubmit}
        formConfig={{ mode: 'onChange', defaultValues }}
        formProps={{ isLoading: isCreatingTransaction, dynamicValues }}
      />
    </PaymentFormWrapper>
  );
};
