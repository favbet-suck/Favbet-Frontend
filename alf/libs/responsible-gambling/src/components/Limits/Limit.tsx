import {
  FC,
  MouseEvent,
  useCallback,
  useEffect,
  useMemo,
  useState
} from 'react';
import { PersonalOfficeWrapper } from '@namespace/account';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useConfig, useGeneralRoutes } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useThemeComponents } from '@namespace/themes';
import { useUserStore } from '@namespace/user/src/store';
import { periodsMap } from '../../constants';
import { responsibleGamblingActions } from '../../store/actions';
import { useResponsibleGamblingStore } from '../../store/store';
import { getLimitPeriod } from '../../utils/getLimitPeriod';
import { ConfirmationDates } from './components/ConfirmationDates';
import { ConfirmationDialog } from './components/ConfirmationDialog';
import { MainPage } from './components/MainPage';
import { ICurrentLimit, IFutureLimit } from './components/MainPage/types';
import { TurnOffConfirmDialog } from './components/TurnOffConfirmDialog';
import useFormattedLimits from './hooks/useFormattedLimits';
import { limitsDefaultValues } from './constants';
import {
  NewLimitData,
  ResponsibleGamblingType,
  UserLimitPeriod
} from './types';

const { SET_IS_FORM_ENABLED, CANCEL_LIMIT, SET_LIMIT } =
  responsibleGamblingActions;

const IS_FORM_ENABLE_INIT_STATE = false;

interface IWrapperProps {
  id: string;
}

interface IProps {
  type: ResponsibleGamblingType;
  currency: string;
  isSaving: boolean;
  isLoaded: boolean;
  futureLimit: UserLimitPeriod | null;
  mgaCurrency: string;
  pendingLimit: UserLimitPeriod | object;
  currentLimit: UserLimitPeriod | object;
  isFormEnabled: boolean;
  isShowConfirmation: boolean;
  isShowTurnedOffInfo: boolean;
  isFutureLimitedCancelled: boolean;
  isShowTurnOffConfirmDialog: boolean;
  handleSave: (data: UserLimitPeriod) => void;
  handleSaveCancel: () => void;
  handleSaveSubmit: () => void;
  handleTurnOffSubmit: () => void;
  handleTurnOffCancel: () => void;
  handleActivationToggle: (value: MouseEvent) => void;
}

const Limit: FC<IProps> = ({
  type,
  currency,
  isSaving,
  isLoaded,
  futureLimit,
  mgaCurrency,
  pendingLimit,
  currentLimit,
  isFormEnabled,
  isShowConfirmation,
  isShowTurnedOffInfo,
  isFutureLimitedCancelled,
  isShowTurnOffConfirmDialog,
  handleSave,
  handleSaveCancel,
  handleSaveSubmit,
  handleTurnOffSubmit,
  handleTurnOffCancel,
  handleActivationToggle
}) => {
  return (
    <PersonalOfficeWrapper>
      {!isShowTurnOffConfirmDialog && !isShowConfirmation && (
        <MainPage
          type={type}
          isShowTurnedOffInfo={isShowTurnedOffInfo}
          isFormEnabled={isFormEnabled}
          onActivationToggle={handleActivationToggle}
          currentLimit={currentLimit as ICurrentLimit}
          isSaving={isSaving}
          futureLimit={
            isFutureLimitedCancelled ? null : (futureLimit as IFutureLimit)
          }
          futureLimitDefaultValues={limitsDefaultValues}
          onSave={handleSave}
          currency={mgaCurrency || currency}
          isLoaded={isLoaded}
        />
      )}

      {isShowConfirmation && (
        <ConfirmationDialog
          type={type}
          handleAccept={handleSaveSubmit}
          handleCancel={handleSaveCancel}
          buttonsProps={{
            cancel: { intent: 'secondary', actionType: 'color1' }
          }}
        >
          <ConfirmationDates
            type={type}
            currency={mgaCurrency || currency}
            limitData={pendingLimit as UserLimitPeriod}
          />
        </ConfirmationDialog>
      )}

      {isShowTurnOffConfirmDialog && (
        <TurnOffConfirmDialog
          onSubmit={handleTurnOffSubmit}
          onCancel={handleTurnOffCancel}
          type={type}
        />
      )}
    </PersonalOfficeWrapper>
  );
};

const LimitWrapper: FC<IWrapperProps> = ({ id }) => {
  const { config } = useConfig(id);
  const type = config.type as ResponsibleGamblingType;
  const { defaultCurrency: currency, mgaCurrency } = useUserStore([
    'defaultCurrency',
    'mgaCurrency'
  ]);
  const { current, future, isFormEnabled, isLoaded } =
    useResponsibleGamblingStore(type);
  const { limits } = useGeneralRoutes();
  const logAmplitude = useLogAmplitude();
  const { t } = useI18n();
  const [isShowConfirmation, setIsShowConfirmation] = useState(false);
  const [isShowTurnOffConfirmDialog, setIsShowTurnOffConfirmDialog] =
    useState(false);
  const [pendingLimit, setPendingLimit] = useState<UserLimitPeriod | object>(
    {}
  );
  const [isSaving, setIsSaving] = useState(false);

  const items = useMemo(
    () =>
      [current, future].filter((item): item is NewLimitData => Boolean(item)),
    [current, future]
  );
  const [currentLimit, futureLimit] = useFormattedLimits(items);
  const { successNotification, errorNotification } = useNotifications();

  useEffect(() => {
    return () => {
      const isNewPageIsLimitsPage = window.location.href.includes(limits);

      if (!isNewPageIsLimitsPage) {
        const isLimitInit = !currentLimit?.id;

        if (isLimitInit) {
          SET_IS_FORM_ENABLED({
            limitType: type,
            isFormEnabled: IS_FORM_ENABLE_INIT_STATE
          });
        }
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (futureLimit) {
      setPendingLimit(futureLimit);
    } else if (currentLimit) {
      setPendingLimit(currentLimit);
    }
  }, []);

  useEffect(() => {
    // TODO: consider to move it to "INIT_LIMITS_FETCH" action
    if (currentLimit?.amount || futureLimit?.amount) {
      SET_IS_FORM_ENABLED({ limitType: type, isFormEnabled: true });
    }
  }, [currentLimit, futureLimit]);

  useEffect(() => {
    logAmplitude({
      actionName: LOG_ACTIONS.RESPONSIBLE_GAMBLING_OPEN,
      attributes: {
        settings: type === 'betLimit' ? 'bet_limits' : 'loss_limits'
      }
    });
  }, [type]);

  const handleSave = (data: UserLimitPeriod) => {
    const { amount, period } = data;
    const periodTime = periodsMap[period].delta;

    if (type === 'betLimit') {
      logAmplitude({
        actionName: LOG_ACTIONS.RESPONSIBLE_GAMBLING_SUBMIT,
        attributes: {
          settings: 'bet_limits',
          bet_period: period,
          bet_limit: Number(amount),
          bet_limit_turn: 'on'
        }
      });
    } else {
      logAmplitude({
        actionName: LOG_ACTIONS.RESPONSIBLE_GAMBLING_SUBMIT,
        attributes: {
          settings: 'loss_limits',
          loss_period: period,
          loss_limit: Number(amount),
          loss_limit_turn: 'on'
        }
      });
    }

    setPendingLimit({
      amount,
      period: periodTime
    });

    setIsShowConfirmation(true);
  };

  const handleSaveSubmit = useCallback(async () => {
    const { amount, period } = pendingLimit as UserLimitPeriod;

    if (type === 'betLimit') {
      logAmplitude({
        actionName: LOG_ACTIONS.RESPONSIBLE_GAMBLING_SUBMIT,
        attributes: {
          settings: 'bet_limits',
          ...(getLimitPeriod(period) && { bet_period: getLimitPeriod(period) }),
          bet_limit: Number(amount),
          bet_limit_turn: 'on',
          confirmation: true
        }
      });
    } else {
      logAmplitude({
        actionName: LOG_ACTIONS.RESPONSIBLE_GAMBLING_SUBMIT,
        attributes: {
          settings: 'loss_limits',
          ...(getLimitPeriod(period) && {
            loss_period: getLimitPeriod(period)
          }),
          loss_limit: Number(amount),
          loss_limit_turn: 'on',
          confirmation: true
        }
      });
    }

    setIsSaving(true);

    await SET_LIMIT({
      limitType: type,
      onError: () => {
        errorNotification(t('responsibleGambling.limits.saveError'));
      },
      payload: {
        actualAmount: amount,
        actualPeriod: period
      }
    });

    setIsSaving(false);

    successNotification(t('responsibleGambling.limits.saveSuccess'));
    setIsShowConfirmation(false);
  }, [errorNotification, pendingLimit, successNotification, t, type]);

  const handleSaveCancel = () => {
    setPendingLimit({});
    setIsShowConfirmation(false);
  };

  const handleActivationToggle = useCallback(
    (value: MouseEvent) => {
      const isDeactivated = !(value.target as HTMLInputElement).checked;
      const isLimitInit = !currentLimit?.id;

      if (isDeactivated && isLimitInit) {
        SET_IS_FORM_ENABLED({
          limitType: type,
          isFormEnabled: IS_FORM_ENABLE_INIT_STATE
        });
        return;
      }

      if (isFormEnabled) {
        setIsShowTurnOffConfirmDialog(true);
        return;
      }

      if (!futureLimit) {
        SET_IS_FORM_ENABLED({ limitType: type, isFormEnabled: true });
      }
    },
    [currentLimit?.id, isFormEnabled, futureLimit, type]
  );

  const handleTurnOffSubmit = useCallback(() => {
    CANCEL_LIMIT({
      limitType: type,
      onError: () => {
        errorNotification(t('responsibleGambling.limits.saveError'));
      }
    });
    if (type === 'betLimit') {
      logAmplitude({
        actionName: LOG_ACTIONS.RESPONSIBLE_GAMBLING_SUBMIT,
        attributes: {
          settings: 'bet_limits',
          bet_limit_turn: 'off',
          confirmation: true
        }
      });
    } else {
      logAmplitude({
        actionName: LOG_ACTIONS.RESPONSIBLE_GAMBLING_SUBMIT,
        attributes: {
          settings: 'loss_limits',
          loss_limit_turn: 'off',
          confirmation: true
        }
      });
    }

    setIsShowTurnOffConfirmDialog(false);
  }, [errorNotification, t, type]);

  const handleTurnOffCancel = useCallback(() => {
    setIsShowTurnOffConfirmDialog(false);
  }, []);

  const isFutureLimitedCancelled = Boolean(futureLimit?.activeTill);
  const isShowTurnedOffInfo = futureLimit
    ? isFutureLimitedCancelled
    : currentLimit?.activeTill;

  const { LimitPage = Limit } = useThemeComponents();

  return (
    <LimitPage
      type={type}
      currency={currency}
      isSaving={isSaving}
      isLoaded={isLoaded}
      futureLimit={futureLimit}
      mgaCurrency={mgaCurrency}
      pendingLimit={pendingLimit}
      currentLimit={currentLimit}
      isFormEnabled={isFormEnabled}
      isShowConfirmation={isShowConfirmation}
      isShowTurnedOffInfo={isShowTurnedOffInfo}
      isFutureLimitedCancelled={isFutureLimitedCancelled}
      isShowTurnOffConfirmDialog={isShowTurnOffConfirmDialog}
      handleSave={handleSave}
      handleSaveCancel={handleSaveCancel}
      handleSaveSubmit={handleSaveSubmit}
      handleTurnOffSubmit={handleTurnOffSubmit}
      handleTurnOffCancel={handleTurnOffCancel}
      handleActivationToggle={handleActivationToggle}
    />
  );
};

export default LimitWrapper;
