import { useState } from 'react';
import { isBoolean } from 'lodash-es';
import { Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { PAN_KEEPER_TYPES } from '@namespace/pankeeper';
import { Card } from '../../../../api/bankCard/types';
import { FirstDepositInfoMessage } from '../../../../common/FirstDepositInfoMessage';
import { PaymentFormTypeRadio } from '../../../../common/PaymentFormTypeRadio';
import { PaymentFormWrapper } from '../../../../common/PaymentFormWrapper';
import { Tax } from '../../../../common/Tax';
import { PAYMENT_FORM_VIEW_TYPES, PAYMENT_TYPES } from '../../../../constants';
import { PAYMENT_SYSTEMS_FORM_COMPONENTS_TYPES } from '../../../../constants/formComponents';
import { useGetPaymentService } from '../../../../store';
import { FormMethods } from '../../../../types/formMethods';
import { PankeeperInstance } from '../../../../types/pankeeper';
import { WithdrawPaymentForm } from '../../../../types/withdraw';
import { isCardHashService } from '../../../../utils';
import {
  paymentSystemsComponentsMap,
  paymentSystemsMethodsType
} from '../constants';
import { getAmountInputHint, shouldUseAtwLimit } from '../utils';

import styles from './index.module.css';

type OnSubmitData = {
  amount: string;
  password: string;
};

export const PanKeeperWithdrawForm: WithdrawPaymentForm = ({
  onWithdraw,
  isCreatingTransaction,
  shouldShowAmountCurrency,
  isAtw,
  atwInfo
}) => {
  const { t } = useI18n();
  const { payments } = useOtherSettings();
  const { isWithdrawalWithCentsAllowed = false, supportServiceEmail = '' } =
    payments || {};

  const {
    default: defaultServiceValue,
    currency,
    limits,
    serviceId,
    supportMail = supportServiceEmail
  } = useGetPaymentService(PAYMENT_TYPES.WITHDRAW);

  const { min: minWithdraw, max: maxWithdraw } = limits ?? {};

  const isCardHashMode = isCardHashService(serviceId);

  const [
    {
      getCardHash,
      setPanKeeperType,
      isCardListEmpty,
      activeCard,
      isCardInputReady,
      isCardDropdownReady,
      cardsList: userTokens,
      isLoading: isFetchingCards,
      hideGlobalError: hidePankeeperError = () => {}
    } = {} as PankeeperInstance,
    setPanKeeperInstance
  ] = useState<PankeeperInstance>({} as PankeeperInstance);

  const { hasNtf } = activeCard ?? ({} as Card);
  const isPankeeperInitialized = isBoolean(isFetchingCards);

  const defaultValues = {
    amount: defaultServiceValue
  };

  const { ADD, LIST } = PAYMENT_FORM_VIEW_TYPES;
  const [formView, setFormView] = useState(LIST);

  const [shouldValidatePankeeper, setShouldValidatePankeeper] = useState(false);
  const maxWithdrawValidatorParams = shouldUseAtwLimit({
    isAtw,
    atw: atwInfo?.atw,
    maxWithdraw
  })
    ? [atwInfo?.atw, 'web.balance.withdrawal.atw.error', [atwInfo?.currency]]
    : [maxWithdraw, 'balance.withdraw.form.maxAmount', [currency]];

  const switchFormView = (view: string) => {
    setFormView(view);
    setPanKeeperType(
      formView === ADD ? PAN_KEEPER_TYPES.WITHDRAW : PAN_KEEPER_TYPES.ADD
    );
    setShouldValidatePankeeper(false);
    hidePankeeperError();
  };

  const componentsList = [
    {
      type: PAYMENT_SYSTEMS_FORM_COMPONENTS_TYPES.PAN_KEEPER_FORM,
      setInstance: setPanKeeperInstance,
      initialPanKeeperType: PAN_KEEPER_TYPES.WITHDRAW,
      isSingleWallet: true,
      shouldTriggerValidation: shouldValidatePankeeper,
      docRequestSupportEmail: supportMail,
      showNtf: true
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
      disabled: hasNtf,
      classNames: {
        className: `${styles.submitButton}`
      }
    }
  ];

  const onSubmit = async (
    { amount, password }: OnSubmitData,
    methods: FormMethods
  ) => {
    if (!isCardInputReady) {
      return setShouldValidatePankeeper(true);
    }
    if (!isCardDropdownReady) {
      return null;
    }
    const { cardHash: hash } = activeCard || ({} as Card);
    let panHash = hash;
    if (isCardHashMode) {
      const { cardHash } = (await getCardHash()) as { cardHash: string };
      panHash = panHash || cardHash;
    }
    const additionalParams = panHash ? { cardHash: panHash } : {};

    return await onWithdraw(
      {
        amount,
        password,
        ...additionalParams
      },
      { methods }
    );
  };

  return (
    <PaymentFormWrapper
      activePaymentName={paymentSystemsMethodsType.BANK_CARD_PS}
      hasInfoMessage={false}
      cardList={userTokens}
      isUserCardsLoaded={isPankeeperInitialized && !isFetchingCards}
    >
      {!isCardListEmpty && (
        <PaymentFormTypeRadio
          setFormView={switchFormView}
          formView={formView}
        />
      )}
      {formView === ADD && !isCardListEmpty ? (
        <Box className={styles.wrapperForm}>
          <FirstDepositInfoMessage
            activePaymentName={paymentSystemsMethodsType.BANK_CARD_PS}
          />
        </Box>
      ) : (
        <FormBuilder
          wrapperClassName={styles.wrapperForm}
          components={componentsList}
          onSubmit={onSubmit}
          componentsMap={paymentSystemsComponentsMap}
          formConfig={{ mode: 'onBlur', defaultValues }}
          formProps={{ isLoading: isCreatingTransaction }}
        />
      )}
    </PaymentFormWrapper>
  );
};
