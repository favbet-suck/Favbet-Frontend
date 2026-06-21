import { useCallback, useState } from 'react';
import { partial } from 'ramda';
import { AText, Box, InfoMessage } from '@alf/uikit';
import { PersonalOfficeWrapper } from '@namespace/account';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useOtherSettings } from '@namespace/cms';
import {
  FORM_COMPONENTS_TYPES,
  FORM_VALIDATION_TYPES,
  FormBuilder
} from '@namespace/forms';
import { useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';
import { useActiveWalletFields } from '@namespace/user/src/store';
import { PaymentFormTypeRadio } from '../../common/PaymentFormTypeRadio';
import { TAB_VIEW_TYPES } from '../../constants';
import { useMoneyboxBalance } from '../../hooks/useMoneyboxBalance';
import PreWagerConfirmModal from '../Withdraw/PreWagerConfirmModal';
import { usePrewagerConfirmModal } from '../Withdraw/PreWagerConfirmModal/hooks/usePrewagerConfirmModal';

import styles from './index.module.css';

type OnSubmitData = {
  amount: string;
};

const Moneybox = () => {
  const { balance, updateBalance, isLoading, isMoneyboxAvailable } =
    useMoneyboxBalance();
  const { deposit: userBalance } = useActiveWalletFields(['deposit']);
  const logAmplitude = useLogAmplitude();
  const { t } = useI18n();
  const { payments = {} } = useOtherSettings();
  const { moneybox = {} } = payments;
  const { replenishmentPresets: presets = [], enabled } = moneybox;
  const { PRIMARY } = TAB_VIEW_TYPES;
  const [formView, setFormView] = useState(PRIMARY);
  const isReplenishView = formView === PRIMARY;

  const defaultValues = {
    amount: ''
  };

  const componentsList = [
    {
      ...(isReplenishView
        ? {
            type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
            name: 'amount',
            label: 'web.balance.moneybox.replenishment.amount',
            placeholder:
              'web.balance.moneybox.replenishment.amount.placeholder',
            validationTypes: [
              FORM_VALIDATION_TYPES.REQUIRED,
              FORM_VALIDATION_TYPES.AMOUNT,
              {
                type: FORM_VALIDATION_TYPES.MIN_VALIDATOR,
                parameters: [1, 'web.balance.moneybox.amount.minamount']
              }
            ],
            isOnChangeValidation: true,
            classNames: {
              buttonClassName: styles.autoAmountButton
            },
            autoAmount: presets,
            inputType: 'text',
            disableChangeValueByScroll: true
          }
        : {
            type: FORM_COMPONENTS_TYPES.AMOUNT_INPUT_FIELD,
            name: 'amount',
            label: 'web.balance.moneybox.break.amount',
            placeholder: 'web.balance.moneybox.break.amount.placeholder',
            validationTypes: [
              FORM_VALIDATION_TYPES.REQUIRED,
              FORM_VALIDATION_TYPES.AMOUNT
            ],
            isOnChangeValidation: true,
            inputType: 'text',
            disableChangeValueByScroll: true
          })
    },
    {
      type: FORM_COMPONENTS_TYPES.SUBMIT_BUTTON,
      value: isReplenishView
        ? 'web.balance.moneybox.replenish'
        : 'web.balance.moneybox.break',
      enableIsValid: true,
      defaultValues,
      classNames: {
        className: styles.submitButton
      }
    }
  ];

  const [updateBalancePayload, setUpdateBalancePayload] =
    useState<OnSubmitData | null>(null);

  const {
    isModalVisible,
    setIsModalVisible,
    shouldShowModal: shouldRequestConfirmation,
    confirmPrewagerCancel
  } = usePrewagerConfirmModal();

  const triggerBalanceUpdate = useCallback(
    async (data: OnSubmitData) => {
      await updateBalance(data, isReplenishView);
      logAmplitude({
        actionName: LOG_ACTIONS.SAFEBOX_SUBMIT,
        attributes: {
          ...(isReplenishView && { transfer_in: true }),
          ...(!isReplenishView && { transfer_out: true }),
          amount: Number(data.amount),
          main_balance_before_transfer: userBalance,
          safebox_balance_before_transfer: Number(balance.split(' ')[0])
        }
      });
    },
    [balance, isReplenishView, logAmplitude, updateBalance, userBalance]
  );

  const handlePrewagerCancelConfirm = () => {
    confirmPrewagerCancel(
      partial(triggerBalanceUpdate, [updateBalancePayload])
    );
  };

  const onSubmit = useCallback(
    (data: OnSubmitData) => {
      setUpdateBalancePayload(data);
      if (isReplenishView && shouldRequestConfirmation) {
        return setIsModalVisible(true);
      }
      return triggerBalanceUpdate(data);
    },
    [
      isReplenishView,
      setIsModalVisible,
      shouldRequestConfirmation,
      triggerBalanceUpdate
    ]
  );

  return enabled ? (
    <Box
      data-role="money-box"
      component={PersonalOfficeWrapper}
      direction="column"
      gap="m"
    >
      {isModalVisible && (
        <PreWagerConfirmModal
          onConfirm={handlePrewagerCancelConfirm}
          onClose={() => setIsModalVisible(false)}
          title="web.balance.moneybox.notification.bonus_cancellation.line1"
          subtitle="web.balance.moneybox.notification.bonus_cancellation.line2"
        />
      )}
      <InfoMessage icon="info" className={styles.generalInfo}>
        {t('web.balance.moneybox.attentionmessage')}
      </InfoMessage>
      <Box className={styles.wrapper} gap="m" direction="column">
        {isMoneyboxAvailable && (
          <Box padding="s" gap="m" flexBasis="100%" className={styles.balance}>
            <Image name="payments/moneybox" className={styles.img} />
            <Box direction="column" justify="center" gap="xs">
              <AText breed="R" size="m" color="po_txt_color_1">
                {t('web.balance.moneybox.balance')}
              </AText>
              <AText
                data-role="money-box-balance"
                breed="B"
                size="l"
                color="po_txt_color_1"
              >
                {balance}
              </AText>
            </Box>
          </Box>
        )}
        <PaymentFormTypeRadio
          translations={{
            primaryBtnLabel: 'web.balance.moneybox.tab.replenishment',
            secondaryBtnLabel: 'web.balance.moneybox.tab.break'
          }}
          setFormView={setFormView}
          formView={formView}
          disableIcons={true}
          className={styles.tabs}
        />
        <FormBuilder
          components={componentsList}
          onSubmit={onSubmit}
          formConfig={{ mode: 'onBlur', defaultValues }}
          formProps={{ isLoading }}
        />
      </Box>
    </Box>
  ) : null;
};

export default Moneybox;
