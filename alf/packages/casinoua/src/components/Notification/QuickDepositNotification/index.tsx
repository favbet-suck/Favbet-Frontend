import { useCallback, useEffect, useRef } from 'react';
import { isUndefined } from 'lodash-es';
import { Box, Overlay } from '@alf/uikit';
import {
  getBsActiveDepositBonuses,
  unselectBonusSystemBonus
} from '@namespace/bonuses';
import { useOtherSettings } from '@namespace/cms';
import { useFixScroll } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import {
  DepositPaymentForm,
  getKeyByServiceId,
  OnDepositParams,
  servicesFormsMap,
  STORE_PROPS,
  useDeposit,
  usePaymentsStore,
  useRecommendedDepositAmount,
  useSetActivePaymentType
} from '@namespace/payments-sw';
import { PaymentsView } from '@namespace/payments-sw/src/common/PaymentsView';
import { useAddSearchParams, useSearchParams } from '@namespace/router';
import { useAccountStatuses } from '@namespace/user/src/store';

import styles from './index.module.css';

type QuickDepositNotificationProps = {
  onClose: () => void;
};

const QUICK_DEPOSIT_POPUP = 'quickDeposit';
const { ACTIVE_SERVICE_ID } = STORE_PROPS;

export const QuickDepositNotification = ({
  onClose
}: QuickDepositNotificationProps) => {
  const rootRef = useRef(null);
  const { t } = useI18n();
  const otherSettings = useOtherSettings();
  const { payments = {}, quickDepositNotificationOnGamePageConfig = {} } =
    otherSettings;
  const { shouldShowBonusSliderOnQuickDeposit = false } =
    quickDepositNotificationOnGamePageConfig;
  const { popup } = useSearchParams();
  const addSearchParams = useAddSearchParams();
  const { errorNotification } = useNotifications();

  const {
    isDepositNeedVerifiedDocuments = false,
    depositAdditionalKey = '',
    shouldShowAmountCurrency = false,
    isNeedPaymentMethodsCarouselDeposit = true
  } = payments;

  const { onDeposit, isFetching } = useDeposit();

  const { policyBlock, isNeedSetupLimits } = useAccountStatuses();
  const isDepositLimitRequired =
    isNeedSetupLimits && isDepositNeedVerifiedDocuments;

  const handleClose = () => {
    addSearchParams({ popup: undefined });
    onClose();
  };

  useFixScroll('QuickDepositNotification', rootRef, true);

  const { activeServiceId } = usePaymentsStore([ACTIVE_SERVICE_ID]);

  const keyByServiceId = getKeyByServiceId(activeServiceId as number);

  const ServiceForm: DepositPaymentForm | null =
    (servicesFormsMap[
      keyByServiceId as keyof typeof servicesFormsMap
    ] as DepositPaymentForm) || null;

  const handleDeposit = useCallback(
    async (...args: OnDepositParams) => {
      if (policyBlock || isDepositLimitRequired) {
        const message = isDepositLimitRequired
          ? 'balance.deposit.depositlimit.error'
          : 'balance.deposit.policy.error';

        errorNotification(t(message));
        return null;
      }

      if (!shouldShowBonusSliderOnQuickDeposit) {
        const { campaigns } = await getBsActiveDepositBonuses();

        const { bonusId: activeBonusSystemBonusId } =
          campaigns?.find(
            ({ isSelectedDeposit, bonusId }) =>
              isSelectedDeposit && !isUndefined(bonusId)
          ) || {};

        if (activeBonusSystemBonusId) {
          await unselectBonusSystemBonus({ bonusId: activeBonusSystemBonusId });
        }
      }
      return onDeposit(...args);
    },
    [
      onDeposit,
      policyBlock,
      isDepositLimitRequired,
      t,
      errorNotification,
      shouldShowBonusSliderOnQuickDeposit
    ]
  );

  useRecommendedDepositAmount();
  useSetActivePaymentType();

  useEffect(() => {
    if (popup !== QUICK_DEPOSIT_POPUP) {
      handleClose();
    }
  }, [popup]);

  return (
    <Overlay
      classNames={{
        wrapperClass: styles.container
      }}
      onClick={handleClose}
    >
      <Box
        ref={rootRef}
        className={styles.notificationContainer}
        direction="column"
        onClick={(e) => e.stopPropagation()}
      >
        <PaymentsView
          additionalPaymentKey={depositAdditionalKey}
          isNeedPaymentMethodsCarousel={isNeedPaymentMethodsCarouselDeposit}
          isNeedInfoMessage={false}
          classNames={{
            wrapperClassName: styles.paymentsViewContentWrapper,
            wrapperContentClassName: styles.paymentsViewContentWrapper,
            mandatoryLimitsContainerClassName:
              styles.mandatoryLimitsContainerClassName
          }}
        >
          {ServiceForm && (
            <ServiceForm
              onDeposit={handleDeposit}
              isCreatingTransaction={isFetching}
              shouldShowAmountCurrency={shouldShowAmountCurrency}
            />
          )}
        </PaymentsView>
      </Box>
    </Overlay>
  );
};
