import { FC, useCallback, useEffect, useMemo, useState } from 'react';
import { identity, pickBy } from 'lodash-es';
import { PersonalOfficeWrapper } from '@namespace/account';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useConfig } from '@namespace/cms';
import { onceRenewable } from '@namespace/helpers';
import { useGetPaymentConfigSWRequest } from '@namespace/payments-sw';
import { userActions, useUserStore } from '@namespace/user/src/store';
import { CUSTOM_SESSION_DURATION } from '../../constants';
import useGetLimits from '../../hooks/useGetLimits';
import useOnSaveLimits from '../../hooks/useOnSaveLimits';
import { getLimitPeriod } from '../../utils/getLimitPeriod';
import { ConfirmationDialog } from './components/ConfirmationDialog';
import { MainContent } from './components/MainContent';
import { SaveLimitsArgs } from './types';

const { SET_ACCOUNT_STATUSES } = userActions;

interface IProps {
  id: string;
}

const GamingActivity: FC<IProps> = ({ id, ...props }) => {
  const [pendingLimits, setPendingLimits] = useState<SaveLimitsArgs>({});
  const [isShowConfirmation, setIsShowConfirmation] = useState(false);

  const { config } = useConfig(id);
  const { showCustomFormInfo } = config;
  const { onSaveLimits } = useOnSaveLimits();
  const getConfig = useGetPaymentConfigSWRequest();
  const {
    defaultCurrency: currency,
    mgaCurrency,
    limits
  } = useUserStore(['defaultCurrency', 'mgaCurrency', 'limits']);
  const gameActivityLimit = limits?.gameActivity?.[0];
  const maxDepositLimit = limits?.maxDeposit?.[0];
  const isAllLimitsSet = gameActivityLimit && maxDepositLimit;
  const logAmplitude = useLogAmplitude();
  const changeAllowedFrom = isAllLimitsSet
    ? gameActivityLimit.changeAllowedFrom
    : null;

  const memedSaveLimits = useMemo(
    () => onceRenewable(onSaveLimits),
    [onSaveLimits]
  );

  const handleAccept = useCallback(async () => {
    const limitPeriod = getLimitPeriod(pendingLimits?.period);
    logAmplitude({
      actionName: LOG_ACTIONS.RESPONSIBLE_GAMBLING_SUBMIT,
      attributes: {
        settings: 'mandatory_limits',
        ...(limitPeriod && {
          deposit_period: limitPeriod
        }),
        ...(pendingLimits?.limit && {
          max_deposit_amount: pendingLimits?.limit
        }),
        ...(pendingLimits?.duration && {
          max_game_duration: Number(
            pendingLimits?.duration === CUSTOM_SESSION_DURATION
              ? pendingLimits?.durationAmount
              : Number(pendingLimits?.duration) / 60 / 60
          )
        }),
        confirmation: true
      }
    });

    SET_ACCOUNT_STATUSES([
      {
        alias: 'need_setup_limits',
        value: false
      }
    ]);

    const validData = pickBy<SaveLimitsArgs>(pendingLimits, identity);

    await memedSaveLimits(validData);

    setIsShowConfirmation(false);
    getConfig();
  }, [logAmplitude, pendingLimits, memedSaveLimits, getConfig]);

  const handleCancel = useCallback(() => {
    setPendingLimits({});
    setIsShowConfirmation(false);
  }, []);

  const handleSubmit = (data: SaveLimitsArgs) => {
    setPendingLimits(data);
    setIsShowConfirmation(true);
    const limitPeriod = getLimitPeriod(data?.period);
    logAmplitude({
      actionName: LOG_ACTIONS.RESPONSIBLE_GAMBLING_SUBMIT,
      attributes: {
        settings: 'mandatory_limits',
        ...(limitPeriod && {
          deposit_period: limitPeriod
        }),
        ...(data?.limit && {
          max_deposit_amount: data?.limit
        }),
        ...(data?.duration && {
          max_game_duration: Number(
            data?.duration === CUSTOM_SESSION_DURATION
              ? data?.durationAmount
              : Number(data?.duration) / 60 / 60
          )
        })
      }
    });
  };

  const { fetchLimits } = useGetLimits();

  useEffect(() => {
    if (!isShowConfirmation) {
      fetchLimits();
    }
  }, [fetchLimits, isShowConfirmation]);

  return (
    // TODO: temporary solution until PersonalOfficeWrapper uses TS
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <PersonalOfficeWrapper {...(props as any)}>
      {!isShowConfirmation && (
        <MainContent
          showCustomFormInfo={showCustomFormInfo}
          onSubmit={handleSubmit}
          changeAllowedFrom={changeAllowedFrom}
          {...props}
        />
      )}
      {isShowConfirmation && (
        <ConfirmationDialog
          handleAccept={handleAccept}
          handleCancel={handleCancel}
          limitData={pendingLimits}
          currency={mgaCurrency || currency}
        />
      )}
    </PersonalOfficeWrapper>
  );
};

export default GamingActivity;
