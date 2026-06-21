import { useCallback, useEffect } from 'react';
import { camelizeKeys } from 'humps';
import { useI18n } from '@namespace/i18n';
import { NOTIFICATION_TYPES } from '@namespace/notifications/src/constants';
import { useNotifications } from '@namespace/notifications/src/hooks/useNotifications';
import { socketSubscribe, socketUnsubscribe } from '@namespace/socket';

const DEPOSIT_MULTI_PERIOD = 'deposit_multi_period';
const DURATION_MULTI_PERIOD = 'game_activity_multi_period';

type Period = 'day' | 'week' | 'month';
type LimitInfoType = {
  period: Period;
  threshold: string;
  current: string;
  left: string;
  periodEndDt: number | null;
};
type LimitItem = {
  limitType: string;
  limitInfo: LimitInfoType;
};
type LimitResponse = {
  data: {
    incidents: LimitItem[];
  };
};

export const useLimitsExceeded = () => {
  const { t } = useI18n();
  const { customNotification } = useNotifications();

  const callback = useCallback(
    ({ data }: LimitResponse) => {
      const camelData = camelizeKeys(data.incidents) as unknown as LimitItem[];
      const depositLimits = camelData.filter(
        ({ limitType }) => limitType === DEPOSIT_MULTI_PERIOD
      );
      const toPeriodLabel = (period?: string) =>
        period
          ? t(`web.responsiblegambling.v2.period.${period}`).toLowerCase()
          : '';

      let depositMessage = '';
      if (depositLimits.length) {
        const isMultipleDepositLimit = depositLimits?.length > 1;
        const periods = depositLimits
          .map((limit) => toPeriodLabel(limit.limitInfo.period))
          .join(', ');

        if (isMultipleDepositLimit) {
          depositMessage = t(
            'web.responsiblegambling.v2.deposit.limits.reached',
            [periods]
          );
        } else {
          const period = toPeriodLabel(depositLimits[0].limitInfo.period);
          depositMessage = t(
            'web.responsiblegambling.v2.deposit.limit.reached',
            [period, depositLimits[0].limitInfo.threshold]
          );
        }
      }

      const durationLimit = camelData.find(
        ({ limitType }) => limitType === DURATION_MULTI_PERIOD
      );
      const durationPeriodKey = toPeriodLabel(durationLimit?.limitInfo.period);
      const durationMessage = durationLimit
        ? t('web.responsiblegambling.v2.duration.limit.reached', [
            durationPeriodKey
          ])
        : '';

      customNotification({
        notificationProps: {
          message: `${depositMessage} ${durationMessage}`.trim()
        },
        notificationType: NOTIFICATION_TYPES.LIMITS_EXCEEDED,
        timeout: null
      });
    },
    [customNotification, t]
  );

  useEffect(() => {
    socketSubscribe({
      name: 'limits_exceeded',
      types: ['limits_exceeded'],
      callback
    });
    return () => socketUnsubscribe('limits_exceeded');
  }, [callback]);
};
