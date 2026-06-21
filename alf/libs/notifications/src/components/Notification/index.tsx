import { useCallback, useEffect, useState } from 'react';
import { useOtherSettings } from '@namespace/cms';
import { useTimeout } from '@namespace/helpers';
import AddictedUserToast from '../../common/AddictedUserToast';
import AdditionalInfoOtherVerificationToast from '../../common/AdditionalInfoOtherVerificationToast';
import AdditionalInfoRequestedToast from '../../common/AdditionalInfoRequestedToast';
import AdditionalInfoUploadVerificationToast from '../../common/AdditionalInformationUploadToast';
import CustomWithdrawalErrorNotification from '../../common/CustomWithdrawalErrorNotification';
import { DateOfBirthToast } from '../../common/DateOfBirthToast';
import DefaultToast from '../../common/DefaultToast';
import { DepositOnGameLaunchNotification } from '../../common/DepositOnGameLaunchNotification';
import { DepositResultToast } from '../../common/DepositResultToast ';
import DocumentsUploadedToast from '../../common/DocumentsUploadedToast';
import LimitsExceededNotification from '../../common/LimitsExceededNotification';
import LudomanInVerificationToast from '../../common/LudomanInVerificationToast';
import MandatoryDepositLimitToast from '../../common/MandatoryDepositLimitToast';
import NotVerifiedUserToast from '../../common/NotVerifiedUserToast';
import PassportVerificationToast from '../../common/PassportVerificationToast';
import PWBBonusNotification from '../../common/PWBBonusNotification';
import { QuickDepositNotification } from '../../common/QuickDepositNotification';
import RealityCheckToast from '../../common/RealityCheckToast';
import RepeatedVerificationRequiredToast from '../../common/RepeatedVerificationRequiredToast';
import SessionDurationToast from '../../common/SessionDurationToast';
import SessionExpiredPopup from '../../common/SessionExpiredPopup';
import SessionExpiredToast from '../../common/SessionExpiredToast';
import { SocialRegisterRulesConfirmNotification } from '../../common/SocialRegisterRulesConfirmNotification';
import SuspendedUserToast from '../../common/SuspendedUserToast';
import { TransactionResultToast } from '../../common/TransactionResultToast';
import UnverifiedUserToast from '../../common/UnverifiedUserToast';
import VerifiedUserToast from '../../common/VerifiedUserToast';
import { WithdrawalLimitToast } from '../../common/WithdrawalLimitToast';
import { NOTIFICATION_TYPES } from '../../constants';
import { notificationsActions } from '../../store';
import { useGetNotificationByType } from '../../store/selectors';
import { NotificationType } from '../../types';

const { removeNotification } = notificationsActions;

const componentsMap = {
  [NOTIFICATION_TYPES.DEFAULT]: DefaultToast,
  [NOTIFICATION_TYPES.SESSION_DURATION_NOTICE]: SessionDurationToast,
  [NOTIFICATION_TYPES.REALITYCHECK]: RealityCheckToast,
  [NOTIFICATION_TYPES.SUSPENDED_USER]: SuspendedUserToast,
  [NOTIFICATION_TYPES.LUDOMAN_IN_VERIFICATION]: LudomanInVerificationToast,
  [NOTIFICATION_TYPES.ADDICTED_USER]: AddictedUserToast,
  [NOTIFICATION_TYPES.SESSION_EXPIRED]: SessionExpiredToast,
  [NOTIFICATION_TYPES.SESSION_EXPIRED_POPUP]: SessionExpiredPopup,
  [NOTIFICATION_TYPES.UNVERIFIED_USER]: UnverifiedUserToast,
  [NOTIFICATION_TYPES.PASSPORT_VERIFICATION]: PassportVerificationToast,
  [NOTIFICATION_TYPES.ADDITIONAL_INFORMATION_UPLOAD_VERIFICATION]:
    AdditionalInfoUploadVerificationToast,
  [NOTIFICATION_TYPES.ADDITIONAL_INFORMATION_OTHER_VERIFICATION]:
    AdditionalInfoOtherVerificationToast,
  [NOTIFICATION_TYPES.ADDITIONAL_INFO_REQUESTED]: AdditionalInfoRequestedToast,
  [NOTIFICATION_TYPES.VERIFIED_USER]: VerifiedUserToast,
  [NOTIFICATION_TYPES.NOT_VERIFIED_USER]: NotVerifiedUserToast,
  [NOTIFICATION_TYPES.MANDATORY_DEPOSIT_LIMIT]: MandatoryDepositLimitToast,
  [NOTIFICATION_TYPES.REPEATED_VERIFICATION_REQUIRED]:
    RepeatedVerificationRequiredToast,
  [NOTIFICATION_TYPES.WITHDRAWAL_LIMIT]: WithdrawalLimitToast,
  [NOTIFICATION_TYPES.DOCUMENTS_UPLOADED]: DocumentsUploadedToast,
  [NOTIFICATION_TYPES.DATE_OF_BIRTH]: DateOfBirthToast,
  [NOTIFICATION_TYPES.TRANSACTION_RESULT]: TransactionResultToast,
  [NOTIFICATION_TYPES.DEPOSIT_ON_GAME_LAUNCH]: DepositOnGameLaunchNotification,
  [NOTIFICATION_TYPES.QUICK_DEPOSIT]: QuickDepositNotification,
  [NOTIFICATION_TYPES.REGISTER_VIA_SOCIAL_RULES_CONFIRM_NOTIFICATION]:
    SocialRegisterRulesConfirmNotification,
  [NOTIFICATION_TYPES.DEPOSIT_RESULT]: DepositResultToast,
  [NOTIFICATION_TYPES.PWB_BONUSES_NOTIFICATION]: PWBBonusNotification,
  [NOTIFICATION_TYPES.CUSTOM_WITHDRAWAL_ERROR]:
    CustomWithdrawalErrorNotification,
  [NOTIFICATION_TYPES.LIMITS_EXCEEDED]: LimitsExceededNotification
};

type NotificationProps = {
  notificationType: NotificationType;
};

export const Notification = ({ notificationType }: NotificationProps) => {
  const { notificationConfigs = {} } = useOtherSettings();

  const { isShortToast = false } = notificationConfigs;

  const notification = useGetNotificationByType(notificationType);
  const { NotificationComponent, timeout, notificationProps } =
    notification ?? {};

  const [timer, setTimer] = useState(timeout);

  const mouseEnterHandler = () => setTimer(null);
  const mouseLeaveHandler = useCallback(() => setTimer(timeout), [timeout]);

  const closeCallback = useCallback(() => {
    removeNotification(notificationType);
    mouseLeaveHandler();
  }, [mouseLeaveHandler, notificationType]);

  useTimeout(closeCallback, timer);

  useEffect(() => {
    setTimer(timeout);
  }, [timeout]);

  const Component =
    NotificationComponent ||
    componentsMap[notificationType as keyof typeof componentsMap] ||
    componentsMap[NOTIFICATION_TYPES.DEFAULT];

  return (
    <Component
      notificationProps={notificationProps}
      type={notificationType}
      onClose={closeCallback}
      onMouseEnter={mouseEnterHandler}
      onMouseLeave={mouseLeaveHandler}
      isShortToast={isShortToast}
    />
  );
};
