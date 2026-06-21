import { useMemo, useState } from 'react';
import { Overlay } from '@alf/uikit';
import { BonusSlider } from '@namespace/bonuses';
import { useOtherSettings } from '@namespace/cms';
import { CommonLoader } from '@namespace/common';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import {
  getLocalStorageValue,
  getSessionStorageValue,
  LOCAL_STORAGE_KEYS,
  removeSessionStorageItem,
  SESSION_STORAGE_KEYS,
  setSessionStorageValue
} from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import {
  PAYMENT_FORM_VIEW_TYPES,
  PAYMENT_TYPES,
  PaymentFormWrapper,
  STORE_PROPS,
  useGetPaymentService,
  useGetServiceProperties,
  usePaymentsStore,
  useTokens,
  useUkrainePaymentRedirect
} from '@namespace/payments-sw';
import { useHistory } from '@namespace/router';
import { useAccountStatuses } from '@namespace/user/src/store';
import { useGetIsUserSelfExcluded } from '../../../hooks/useGetIsUserSelfExcluded';
import useIsMandatoryLimit from '../hooks/useIsMandatoryLimit';
import useIsShouldVerifyBeforeLimitFlow from '../hooks/useIsShouldVerifyBeforeLimitFlow';

import styles from './index.module.css';

const { USER_TOKENS } = STORE_PROPS;

const EpayDepositForm = ({
  onDeposit,
  isCreatingTransaction,
  shouldShowAmountCurrency
}) => {
  const { ADD } = PAYMENT_FORM_VIEW_TYPES;
  const { isPassportVerifiedByRisk = false } = useAccountStatuses();
  const { t, c } = useI18n();
  const { replace } = useHistory();
  const amountFromBonusSelection = getLocalStorageValue(
    LOCAL_STORAGE_KEYS.BONUS_SELECTION_AMOUNT,
    null
  );
  const userTokens = usePaymentsStore(USER_TOKENS);
  const { onAddToken, isFetchingCards } = useTokens();
  const { isUserSelfExcluded } = useGetIsUserSelfExcluded();
  const {
    preset,
    currency,
    name,
    lastDepositAmount,
    limits = {},
    hasBonus,
    defaultAmount
  } = useGetPaymentService(PAYMENT_TYPES.DEPOSIT);

  const [depositAmount, setDepositAmount] = useState('');
  const [showAddFields, setShowAddFields] = useState(false);

  const defaultServiceValue =
    lastDepositAmount || amountFromBonusSelection || defaultAmount || 500;
  const { min: minDeposit, max: maxDeposit } = limits;

  const { amount } = useGetServiceProperties();
  const { globalDisable: { deposit: disabledDeposit = false } = {} } =
    useOtherSettings();

  const uaPaymentRedirectUrl = useUkrainePaymentRedirect();

  const isMandatoryLimit = useIsMandatoryLimit();
  const isShouldVerifyBeforeLimitFlow = useIsShouldVerifyBeforeLimitFlow();

  const defaultValues = {
    token: '',
    amount: defaultServiceValue,
    selectedToken: userTokens?.length ? userTokens[0].paymentToken : ''
  };

  const { returnPath, expires } = getSessionStorageValue(
    SESSION_STORAGE_KEYS.PLAYED_GAME_PATH_BASE,
    {}
  );

  const setReturnPath = () => {
    removeSessionStorageItem(SESSION_STORAGE_KEYS.PLAYED_GAME_PATH_BASE);
    const currentTime = new Date().getTime();
    if (returnPath && currentTime < expires) {
      setSessionStorageValue(SESSION_STORAGE_KEYS.PLAYED_GAME_PATH, {
        returnPath,
        verify: isPassportVerifiedByRisk
      });
    } else {
      setSessionStorageValue(SESSION_STORAGE_KEYS.PLAYED_GAME_PATH, {
        verify: isPassportVerifiedByRisk
      });
    }
  };

  const handleCheckSelectValue = (value) => {
    if (value === ADD) {
      setShowAddFields(true);
    }
    showAddFields && setShowAddFields(false);
  };
  const cardListOptions = useMemo(() => {
    const customOption = {
      iconElement: (
        <Icon className={styles.icon} size="s" name="icons/general/add" />
      ),
      title: t('personalOffice.balance.sw.forms.addNewCard'),
      value: ADD
    };
    const options = userTokens.map(({ name: title, paymentToken }) => ({
      title,
      value: paymentToken,
      iconElement: (
        <Icon
          className={styles.icon}
          size="s"
          name="icons/general/credit_card"
        />
      )
    }));

    return [...options, customOption];
  }, [userTokens]);

  const formattedCurrentCurrency = c.formatCurrencySymbol(currency);

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
      name: 'amount',
      key: `${name}-amount-input`,
      placeholder: 'personalOffice.balance.sw.forms.cardAmount.placeholder',
      currency: shouldShowAmountCurrency ? currency : '',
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
        autoAmountClassName: styles.autoAmount,
        labelClassName: styles.labelClass
      },
      autoAmount: preset,
      inputType: 'text',
      disableChangeValueByScroll: true,
      withButtons: true,
      setAmountValue: setDepositAmount
    },
    userTokens?.length && {
      type: FORM_COMPONENTS_TYPES.SELECT,
      name: 'selectedToken',
      size: 'm',
      contentSize: 's',
      hasDesktopSelect: true,
      key: `${name}-token-select`,
      label: 'personalOffice.balance.sw.forms.selectCardNumber',
      placeholder:
        'personalOffice.balance.sw.forms.selectCardNumber.placeholder',
      options: cardListOptions,
      onChange: handleCheckSelectValue,
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      iconDropDownName: 'icons/general/nav/arrow-down',
      arrowSize: 'xs',
      classNames: {
        containerClassName: styles.fieldsWrapper,
        labelClassName: styles.labelClass
      },
      additionSelectStyles: {
        triggerContentClass: styles.triggerStyle,
        arrowColor: styles.arrow
      },
      additionSelectOptionStyle: {
        item: styles.item,
        activeTitle: styles.activeCheck
      },
      additionSelectTitleStyle: styles.title
    },
    (!userTokens?.length || showAddFields) && {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      name: 'token',
      key: `${name}-token-input`,
      size: 'm',
      iconSize: 's',
      iconLeft: (
        <Icon
          className={styles.icon}
          size="s"
          name="icons/general/credit_card"
        />
      ),
      label: 'personalOffice.balance.sw.forms.cardNumber',
      placeholder: 'personalOffice.balance.sw.forms.cardNumber.placeholder',
      mask: '9999 9999 9999 9999',
      validationTypes: [
        FORM_VALIDATION_TYPES.CREDIT_CARD_NUMBER_VALIDATOR,
        FORM_VALIDATION_TYPES.REQUIRED
      ],
      classNames: {
        wrapperClassName: styles.newCardWrapper,
        labelClassName: styles.labelClass,
        hintClassName: styles.hintClassName,
        hintErrorClassName: styles.hintErrorClassName
      }
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: 'personalOffice.balance.sw.deposit.card.casinoUa.makeDeposit',
      ...(depositAmount >= minDeposit && {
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
        <BonusSlider hasBonus={hasBonus} depositAmount={depositAmount} />
      )
    }
  ];

  const onSubmit = async (data) => {
    if (uaPaymentRedirectUrl) {
      replace(uaPaymentRedirectUrl);
      return;
    }
    let token = data.selectedToken;
    if (!token || token === ADD) {
      const { paymentToken } = await onAddToken(data.token.split(' ').join(''));
      token = paymentToken;
    }
    if (token) {
      setReturnPath();
      onDeposit({
        paymentToken: token,
        amount: data.amount
      });
    }
  };

  if (isFetchingCards) {
    return (
      <Overlay>
        <CommonLoader />
      </Overlay>
    );
  }

  return (
    <PaymentFormWrapper
      customFormWrapper={styles.wrapper}
      hasInfoMessage={false}
      haveServiceProperties={false}
    >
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

export default EpayDepositForm;
