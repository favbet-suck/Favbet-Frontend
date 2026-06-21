import { useMemo } from 'react';
import { AText } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import {
  CUSTOM_MSG_ERRORS_TYPES,
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { PaymentFormWrapper } from '../../../../common/PaymentFormWrapper';
import { Tax } from '../../../../common/Tax';
import { PAYMENT_TYPES } from '../../../../constants';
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
  amount: string;
  password: string;
  selectedToken: string;
};

const { USER_TOKENS } = STORE_PROPS;

export const EpayWithdrawForm: WithdrawPaymentForm = ({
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
  const userTokens = usePaymentsStore(USER_TOKENS);
  const { isFetchingCards } = useTokens(PAYMENT_TYPES.WITHDRAW);
  const {
    default: defaultServiceValue,
    currency,
    limits,
    supportMail = supportServiceEmail
  } = useGetPaymentService(PAYMENT_TYPES.WITHDRAW);

  const { min: minWithdraw, max: maxWithdraw } = limits ?? {};
  const defaultValues = {
    selectedToken: userTokens?.length ? userTokens[0].paymentToken : '',
    amount: defaultServiceValue
  };
  const maxWithdrawValidatorParams = shouldUseAtwLimit({
    isAtw,
    atw: atwInfo?.atw,
    maxWithdraw
  })
    ? [atwInfo?.atw, 'web.balance.withdrawal.atw.error', [atwInfo?.currency]]
    : [maxWithdraw, 'balance.withdraw.form.maxAmount', [currency]];

  const cardListOptions = useMemo(() => {
    if (userTokens?.length) {
      return userTokens.map(({ hasNtf, name, paymentToken }) => {
        const params = hasNtf
          ? {
              hasNtf,
              ntf: t(
                'personaloffice.balance.sw.forms.selectcardnumber.additionalVerificationNeeded.info'
              ),
              iconElement: (
                <Icon
                  className={styles.dropDownIcon}
                  name="icons/general/state/in-process"
                  color="input_error_txt"
                  size="s"
                />
              )
            }
          : {};
        return {
          ...params,
          title: name,
          value: paymentToken
        };
      });
    }
    return [];
  }, [t, userTokens]);

  const docRequestErrorLink = `mailto: ${supportMail}`;

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.SELECT,
      name: 'selectedToken',
      label: 'personalOffice.balance.sw.forms.selectCardNumber',
      placeholder:
        'personalOffice.balance.sw.forms.selectCardNumber.placeholder',
      options: cardListOptions,
      enableInstantFieldValidation: true,
      validationTypesMsgs: {
        [CUSTOM_MSG_ERRORS_TYPES.DOC_REQUESTED]: (
          <>
            {t(
              'personalOffice.balance.sw.forms.selectCardNumber.additionalVerificationNeeded.warning'
            )}
            <AText
              breed="R"
              size="s"
              component="a"
              color="input_error_txt"
              href={docRequestErrorLink}
              className={styles.link}
            >
              {supportMail}
            </AText>
          </>
        )
      },
      validationTypes: [
        {
          type: FORM_VALIDATION_TYPES.DOC_REQUESTED,
          parameters: [cardListOptions, CUSTOM_MSG_ERRORS_TYPES.DOC_REQUESTED]
        }
      ],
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
      isOnChangeValidation: true,
      placeholder:
        'personalOffice.balance.sw.forms.withdraw.password.placeholder',
      validationTypes: [FORM_VALIDATION_TYPES.REQUIRED],
      inputType: 'password',
      classNames: {
        wrapperClassName: styles.inputWrapper
      },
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
    { amount, password, selectedToken }: OnSubmitData,
    methods: FormMethods
  ) => {
    await onWithdraw(
      {
        amount,
        password,
        paymentToken: selectedToken
      },
      { methods }
    );
  };

  return (
    <PaymentFormWrapper
      activePaymentName={paymentSystemsMethodsType.BANK_CARD_PS}
      hasInfoMessage={false}
      isUserCardsLoaded={true}
      isLoading={isFetchingCards}
    >
      <FormBuilder
        wrapperClassName={styles.wrapperForm}
        components={componentsList}
        onSubmit={onSubmit}
        componentsMap={paymentSystemsComponentsMap}
        formConfig={{ mode: 'onBlur', defaultValues }}
        formProps={{ isLoading: isCreatingTransaction }}
      />
    </PaymentFormWrapper>
  );
};
