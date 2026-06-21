import { useMemo, useState } from 'react';
import { Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { FirstDepositInfoMessage } from '../../../../common/FirstDepositInfoMessage';
import { PaymentFormTypeRadio } from '../../../../common/PaymentFormTypeRadio';
import { PaymentFormWrapper } from '../../../../common/PaymentFormWrapper';
import { Tax } from '../../../../common/Tax';
import {
  CPF_NUMBER,
  PAYMENT_FORM_VIEW_TYPES,
  PAYMENT_TOKEN_TYPES,
  PAYMENT_TYPES,
  pixKeyTypes
} from '../../../../constants';
import { useTokens } from '../../../../hooks';
import {
  STORE_PROPS,
  useGetPaymentService,
  usePaymentsStore
} from '../../../../store';
import { FormMethods } from '../../../../types/formMethods';
import { WithdrawPaymentForm } from '../../../../types/withdraw';
import {
  paymentSystemsComponentsMap,
  paymentSystemsMethodsType
} from '../constants';
import { getAmountInputHint, shouldUseAtwLimit } from '../utils';

import styles from './index.module.css';

type OnSubmitData = {
  pixKeyType: string;
  token: string;
  cpfNumber: string;
  selectedToken: string;
  amount: string;
  password: string;
};

const { USER_TOKENS } = STORE_PROPS;

export const PixWithdrawForm: WithdrawPaymentForm = ({
  onWithdraw,
  isCreatingTransaction,
  shouldShowAmountCurrency,
  isAtw,
  atwInfo
}) => {
  const { t } = useI18n();
  const { LIST } = PAYMENT_FORM_VIEW_TYPES;
  const [formView, setFormView] = useState(LIST);
  const isListView = formView === LIST;
  const {
    name,
    preset,
    default: defaultServiceValue = '',
    currency,
    limits
  } = useGetPaymentService(PAYMENT_TYPES.WITHDRAW);
  const userTokens = usePaymentsStore(USER_TOKENS);
  const { min: minWithdraw, max: maxWithdraw } = limits ?? {};

  const { isFetchingCards, onAddToken } = useTokens(
    PAYMENT_TYPES.WITHDRAW,
    PAYMENT_TOKEN_TYPES.TOKEN_OBJECT
  );

  const defaultValues = {
    amount: defaultServiceValue,
    selectedToken: userTokens?.length ? userTokens[0].paymentToken : '',
    token: '',
    cpfNumber:
      userTokens?.length &&
      userTokens[0].paymentTokenObject &&
      'cpfNumber' in userTokens[0].paymentTokenObject
        ? userTokens[0].paymentTokenObject.cpfNumber
        : ''
  };
  const isNoTokens = !userTokens?.length;

  const keyListOptions = useMemo(
    () =>
      userTokens.map(({ name: title, paymentToken }) => ({
        title,
        value: paymentToken
      })),
    [userTokens]
  );

  const pixKeyTypeOptions = pixKeyTypes.map((key) => ({
    title: key,
    value: key
  }));

  const { payments = {} } = useOtherSettings();
  const { isWithdrawalWithCentsAllowed = false } = payments;
  const maxWithdrawValidatorParams = shouldUseAtwLimit({
    isAtw,
    atw: atwInfo?.atw,
    maxWithdraw
  })
    ? [atwInfo?.atw, 'web.balance.withdrawal.atw.error', [atwInfo?.currency]]
    : [maxWithdraw, 'balance.withdraw.form.maxAmount', [currency]];

  const firstControls = !isListView
    ? [
        {
          type: FORM_COMPONENTS_TYPES.SELECT,
          name: 'pixKeyType',
          key: `${name}-pixKeyType-input`,
          label: 'web_balance_pix_key_type',
          placeholder: 'web_balance_choose_pix_key_type',
          options: pixKeyTypeOptions,
          validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
          clearAfterChange: {
            token: ''
          }
        },
        {
          type: FORM_COMPONENTS_TYPES.PIX_KEY_FIELD,
          name: 'token',
          dependsOnName: 'pixKeyType',
          key: `${name}-token-input`,
          label: 'personalOffice.balance.sw.forms.rixus.wallet',
          placeholder:
            'personalOffice.balance.sw.forms.rixus.wallet.placeholder',
          validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
          classNames: {
            wrapperClassName: styles.amountInputWrapper
          }
        }
      ]
    : [
        {
          type: FORM_COMPONENTS_TYPES.SELECT,
          name: 'selectedToken',
          key: `${name}-token-input`,
          label: 'personalOffice.balance.sw.forms.select.rixus.wallet',
          options: keyListOptions,
          validationTypes: [FORM_VALIDATION_TYPES.REQUIRED]
        }
      ];

  const componentsList = [
    ...firstControls,
    {
      type: FORM_COMPONENTS_TYPES.INPUT_FIELD,
      label: 'personalOffice.balance.sw.deposit.forms.rixus.cpfn',
      name: 'cpfNumber',
      placeholder: '758.523.219-32',
      mask: '999.999.999-99',
      disabled: !isNoTokens,
      validationTypes: isNoTokens
        ? [
            FORM_VALIDATION_TYPES.REQUIRED,
            {
              type: FORM_VALIDATION_TYPES.REGEXP_VALIDATOR,
              parameters: [
                /^[\d]{3}\.[\d]{3}\.[\d]{3}-[\d]{2}$/,
                'balance.deposit.form.cpfn.error'
              ]
            }
          ]
        : [],
      classNames: {
        wrapperClassName: styles.amountInputWrapper
      }
    },
    {
      type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
      name: 'amount',
      key: `${name}-amount-input`,
      label: 'personalOffice.balance.sw.forms.withdraw.pixAmount',
      placeholder: 'personalOffice.balance.sw.forms.emailAmount.placeholder',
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
        containerClassName: styles.amountInputWrapper,
        buttonClassName: styles.autoAmountButton,
        hintClassName: styles.hintClassName
      },
      autoAmount: preset,
      inputType: 'text',
      disableChangeValueByScroll: true,
      taxComponent: (
        // @ts-expect-error: TODO: remove once TypeScript will be added to Tax component
        <Tax classNames={{ wrapperClassName: styles.amountInputWrapper }} />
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
        wrapperClassName: styles.amountInputWrapper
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
      value: 'personalOffice.balance.sw.forms.withdraw.creditCard.makeWithdraw',
      classNames: {
        className: `${styles.submitButton}`
      },
      enableIsValid: true,
      enableIsDirty: true,
      dirtyFields: Object.keys(defaultValues),
      defaultValues
    }
  ];

  const onSubmit = async (
    {
      pixKeyType,
      token,
      cpfNumber,
      selectedToken,
      amount,
      password
    }: OnSubmitData,
    methods: FormMethods
  ) => {
    let tokenValue = isListView && selectedToken;
    if (!tokenValue) {
      const pixKey =
        pixKeyType === CPF_NUMBER ? token.replace(/\D/g, '') : token;
      const tokenObj = {
        pix_key_type: pixKeyType,
        pix_key: pixKey,
        cpf_number: cpfNumber.replace(/\D/g, '')
      };
      const { paymentToken } = await onAddToken(tokenObj);
      tokenValue = paymentToken as string;
    }

    if (tokenValue) {
      await onWithdraw(
        {
          amount,
          password,
          paymentToken: tokenValue
        },
        { methods }
      );
    }
  };

  if (isNoTokens) {
    return (
      <Box className={styles.wrapperForm}>
        <FirstDepositInfoMessage
          activePaymentName={paymentSystemsMethodsType.PIX}
        />
      </Box>
    );
  }

  return (
    <PaymentFormWrapper
      isUserCardsLoaded={!isFetchingCards}
      activePaymentName={paymentSystemsMethodsType.PIX}
      hasInfoMessage={false}
      isLoading={isFetchingCards}
    >
      {!!userTokens.length && (
        <PaymentFormTypeRadio
          translations={{
            primaryBtnLabel:
              'personalOffice.balance.sw.forms.formTypeSelector.wallets',
            secondaryBtnLabel:
              'personalOffice.balance.sw.forms.formTypeSelector.addWallet'
          }}
          setFormView={setFormView}
          formView={formView}
        />
      )}
      <FormBuilder
        wrapperClassName={styles.wrapperForm}
        components={componentsList}
        componentsMap={paymentSystemsComponentsMap}
        onSubmit={onSubmit}
        formConfig={{ mode: 'onBlur', defaultValues }}
        formProps={{ isLoading: isCreatingTransaction }}
      />
    </PaymentFormWrapper>
  );
};
