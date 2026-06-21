import { type ReactElement, useMemo } from 'react';
import { isEmpty } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { usePaymentsStore } from '@namespace/payments-sw';
import { useThemeComponents } from '@namespace/themes';
import { USER_STATUSES_REMAP } from '@namespace/user';
import { useAccountStatuses, useUserStore } from '@namespace/user/src/store';
import { LeaveDepositConfirmPopup as LeaveDepositConfirmPopupDefault } from './LeaveDepositConfirmPopup';

type UserStatusRemapKey = keyof typeof USER_STATUSES_REMAP;

export const LeaveDepositConfirmPopup = (): ReactElement | null => {
  const { f } = useI18n();
  const { leaveDepositPopup = {} } = useOtherSettings();

  const registrationDate = useUserStore('registrationDate');
  const accountStatuses = useAccountStatuses();

  const themeComponents = useThemeComponents();

  const PartnerLeaveDepositConfirmPopup =
    themeComponents.LeaveDepositConfirmPopup;

  const isFirstDepositDone = Boolean(usePaymentsStore('isFirstDepositDone'));

  const sections = leaveDepositPopup.sections ?? [];
  const showPolicyConfig = leaveDepositPopup.showPolicyConfig ?? {};
  const isLeaveDepositPopupEnabled = Boolean(leaveDepositPopup.enabled);

  const { daysAfterRegistration } = showPolicyConfig;
  const userStatuses = showPolicyConfig.userStatuses ?? {};

  const normalizedUserStatuses = Object.entries(userStatuses).map(
    ([statusKey, expectedValue]) => {
      const normalizedKey =
        USER_STATUSES_REMAP[
          String(statusKey).toUpperCase() as UserStatusRemapKey
        ] ?? statusKey;

      return {
        key: normalizedKey,
        expectedValue
      };
    }
  );

  const hasUserStatus = isEmpty(userStatuses)
    ? true
    : normalizedUserStatuses.some(
        ({ key, expectedValue }) =>
          accountStatuses[String(key)] === expectedValue
      );

  const isWithinRegistrationPeriod = useMemo(() => {
    if (!daysAfterRegistration) {
      return true;
    }

    const hasRegistrationDateData =
      Boolean(registrationDate) && Boolean(daysAfterRegistration);

    if (!hasRegistrationDateData) {
      return hasUserStatus;
    }

    const currentDateMillis = f.getDateTime().toMillis();
    const daysAfterRegMillis = f
      .getDateTime({ date: registrationDate })
      .plus({ days: daysAfterRegistration })
      .toMillis();

    return hasUserStatus && currentDateMillis < daysAfterRegMillis;
  }, [registrationDate, daysAfterRegistration, hasUserStatus, f]);

  const isShowDefaultLeaveDepositPopup =
    isLeaveDepositPopupEnabled &&
    !isEmpty(sections) &&
    !isFirstDepositDone &&
    isWithinRegistrationPeriod;

  if (PartnerLeaveDepositConfirmPopup) {
    return isLeaveDepositPopupEnabled ? (
      // TODO if need to pass leaveDepositPopup, get it in partner file???
      <PartnerLeaveDepositConfirmPopup />
    ) : null;
  }

  if (isShowDefaultLeaveDepositPopup) {
    return <LeaveDepositConfirmPopupDefault sections={sections} />;
  }

  return null;
};
