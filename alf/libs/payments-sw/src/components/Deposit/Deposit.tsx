import { useCallback, useEffect, useMemo } from 'react';
import { LOG_ACTIONS, logPostConversionTracking } from '@namespace/analytics';
import { useOtherSettings } from '@namespace/cms';
import { LocalizedRedirect, useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { IS_TELEGRAM } from '@namespace/telegram-app';
import { useThemeComponents } from '@namespace/themes';
import { useAccountStatuses } from '@namespace/user/src/store';
import { DevelopmentInfo } from '../../common/DevelopmentInfo';
import { InfoScreen } from '../../common/InfoScreen';
import { PaymentsView } from '../../common/PaymentsView';
import {
  useDeposit,
  useRecommendedDepositAmount,
  useSetActivePaymentType,
  useVerifyUrl
} from '../../hooks';
import { OnDepositParams } from '../../hooks/useDeposit';
import { useInjectApplePayScript } from '../../hooks/useInjectApplePayScript';
import { usePaymentMode } from '../../hooks/usePaymentMode';
import { STORE_PROPS, usePaymentsStore } from '../../store';
import { getDepositForm } from './utils/getDepositForm';

const { ACTIVE_SERVICE_ID, ACTIVE_PAYMENT_TYPE, ACTIVE_PAYMENT_METHOD_ID } =
  STORE_PROPS;

const Deposit = () => {
  const { UserStatusComponent = InfoScreen } = useThemeComponents();
  const { activeServiceId, activePaymentMethodId, activePaymentType } =
    usePaymentsStore([
      ACTIVE_SERVICE_ID,
      ACTIVE_PAYMENT_METHOD_ID,
      ACTIVE_PAYMENT_TYPE
    ]);
  const { isPaymentMethodMode } = usePaymentMode();

  const Form = useMemo(
    () =>
      getDepositForm({
        isPaymentMethodMode,
        activePaymentType,
        activePaymentMethodId,
        activeServiceId
      }),
    [
      isPaymentMethodMode,
      activePaymentType,
      activePaymentMethodId,
      activeServiceId
    ]
  );

  const { t } = useI18n();
  const { errorNotification } = useNotifications();
  const otherSettings = useOtherSettings();
  const { postConversionType, payments = {} } = otherSettings;

  useRecommendedDepositAmount();
  useInjectApplePayScript();

  const {
    isDepositNeedVerifiedDocuments = false,
    depositAdditionalKey = '',
    shouldShowAmountCurrency = false,
    isNeedPaymentMethodsCarouselDeposit = true,
    isDepositPageDeveloping = false,
    isExtraSpaceForDepositWithdrawPage = false,
    isNeedDepositInfoMessage = true
  } = payments;

  const { isSuspendedUser, isAddictedUser, policyBlock, isNeedSetupLimits } =
    useAccountStatuses();

  const isDepositLimitRequired =
    isNeedSetupLimits && isDepositNeedVerifiedDocuments;

  const { onDeposit, isFetching } = useDeposit();

  useEffect(() => {
    logPostConversionTracking(
      LOG_ACTIONS.POST_PAYMENT_PAGE,
      postConversionType
    );
  }, []);

  useSetActivePaymentType();

  const getVerifyUrl = useVerifyUrl();

  const handleDeposit = useCallback(
    (...args: OnDepositParams) => {
      // pay attention that there is Quick Deposit component that should have the same logic, don`t forget to update it
      if (policyBlock || isDepositLimitRequired) {
        const message = isDepositLimitRequired
          ? 'balance.deposit.depositlimit.error'
          : 'balance.deposit.policy.error';

        errorNotification(t(message));
        return null;
      }

      return onDeposit(...args);
    },
    [onDeposit, policyBlock, isDepositLimitRequired, t, errorNotification]
  );

  if (isDepositPageDeveloping) {
    return <DevelopmentInfo />;
  }

  if (isDepositNeedVerifiedDocuments && !IS_TELEGRAM) {
    const url = getVerifyUrl();
    if (url) {
      return <LocalizedRedirect to={url} />;
    }
  }

  return (
    <PaymentsView
      additionalPaymentKey={depositAdditionalKey}
      isNeedInfoMessage={isNeedDepositInfoMessage}
      isNeedPaymentMethodsCarousel={isNeedPaymentMethodsCarouselDeposit}
      isExtraSpaceForDepositWithdrawPage={isExtraSpaceForDepositWithdrawPage}
    >
      {isSuspendedUser || isAddictedUser ? (
        <UserStatusComponent
          title="personalOffice.balance.sw.deposit.userInfo"
          image="book"
        />
      ) : (
        Form && (
          <Form
            onDeposit={handleDeposit}
            isCreatingTransaction={isFetching}
            shouldShowAmountCurrency={shouldShowAmountCurrency}
          />
        )
      )}
    </PaymentsView>
  );
};

export default Deposit;
