import { isEmpty } from 'lodash-es';
import { Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { useColorScheme } from '@namespace/themes';
import { useUserStore } from '@namespace/user/src/store';
import { PaymentFormWrapper } from '../../../../common/PaymentFormWrapper';
import { Tax } from '../../../../common/Tax';
import { PAYMENT_TYPES } from '../../../../constants';
import { useGetPaymentService } from '../../../../store';
import { FormMethods } from '../../../../types/formMethods';
import { WithdrawPaymentForm } from '../../../../types/withdraw';
import { iconPath } from '../../../../utils';
import { paymentSystemsComponentsMap } from '../constants';
import { shouldUseAtwLimit } from '../utils';

import styles from './index.module.css';

interface OnSubmitData {
  amount: string;
  password: string;
}

export const PraxisWithdrawForm: WithdrawPaymentForm = ({
  onWithdraw,
  isCreatingTransaction,
  shouldShowAmountCurrency,
  isAtw,
  atwInfo
}) => {
  const countryId = useUserStore('countryId');
  const { t } = useI18n();
  const {
    name,
    default: defaultServiceValue = '',
    currency,
    methods: serviceMethods = {},
    limits
  } = useGetPaymentService(PAYMENT_TYPES.WITHDRAW);
  const { min: minWithdraw, max: maxWithdraw } = limits ?? {};

  const { payments = {} } = useOtherSettings();
  const { isWithdrawalWithCentsAllowed = false } = payments;

  const defaultValues = {
    amount: defaultServiceValue
  };
  const maxWithdrawValidatorParams = shouldUseAtwLimit({
    isAtw,
    atw: atwInfo?.atw,
    maxWithdraw
  })
    ? [atwInfo?.atw, 'web.balance.withdrawal.atw.error', [atwInfo?.currency]]
    : [maxWithdraw, 'balance.withdraw.form.maxAmount', [currency]];

  const componentsList = [
    {
      type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
      name: 'amount',
      key: `${name}-amount-input`,
      label: 'personalOffice.balance.sw.forms.withdraw.praxisAmount',
      placeholder: 'personalOffice.balance.sw.forms.praxisAmount.placeholder',
      currency: shouldShowAmountCurrency ? currency : '',
      hint: isAtw
        ? t('web.balance.withdrawal.atw.available', [
            atwInfo?.atw,
            atwInfo?.currency
          ])
        : t('personalOffice.balance.sw.forms.withdraw.praxisAmount.hint', [
            minWithdraw,
            maxWithdraw,
            currency
          ]),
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
      value: 'personalOffice.balance.sw.forms.withdraw.praxis.makeWithdraw',
      classNames: {
        className: styles.submitButton
      },
      enableIsValid: true
    }
  ];

  const onSubmit = (data: OnSubmitData, methods: FormMethods) => {
    onWithdraw(
      {
        amount: data.amount,
        password: data.password
      },
      { methods, showMsg: false }
    );
  };

  const {
    colorScheme: { selectedColorMode }
  } = useColorScheme();

  return (
    <PaymentFormWrapper hasInfoMessage={false} isUserCardsLoaded={false}>
      <Box gap="m" wrap={true} className={styles.wrapperForm}>
        {!isEmpty(serviceMethods) &&
          serviceMethods[countryId]?.map(
            (item) =>
              !isEmpty(item) && (
                <img
                  key={item?.name}
                  className={styles.img}
                  src={iconPath(item, selectedColorMode)}
                  alt={item?.name || ''}
                />
              )
          )}
      </Box>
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
