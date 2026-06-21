import { FC, useCallback, useEffect, useMemo, useState } from 'react';
import { once } from 'lodash-es';
import { AText } from '@alf/uikit';
import { PersonalOfficeWrapper } from '@namespace/account';
import { LOG_ACTIONS, logAction, useLogAmplitude } from '@namespace/analytics';
import { useConfig } from '@namespace/cms';
import { scrollTo } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useThemeComponents } from '@namespace/themes';
import { useLogout } from '@namespace/user';
import {
  ALL_EXCLUSION_PERIODS,
  DEFAULT_EXCLUSION_PERIODS,
  LIMIT_TYPES,
  periodsMap,
  SELF_EXCLUSION_FORM_TYPE
} from '../../constants';
import useLimits from '../../hooks/useLimits';
import { getLimitPeriod } from '../../utils/getLimitPeriod';
import { getPeriodsFromConfig } from '../../utils/getPeriodsFromConfig';
import { ConfirmationDates } from './components/ConfirmationDates';
import { ConfirmationDialog } from './components/ConfirmationDialog';
import { ConfirmationPopUp } from './components/ConfirmationPopUp';
import { MainPage } from './components/MainPage';
import { IS_LIMIT_DEFAULT } from './constants';
import {
  SelfExclusionData,
  SelfExclusionFormType,
  SelfExclusionLimits
} from './types';

const handleLogOutSuccess = (id: number) =>
  logAction(LOG_ACTIONS.REALITY_CHECK_LOGOUT, { userId: id });

interface IWrapperProps {
  id: string;
}

interface IProps {
  periods: string[];
  exclusion: SelfExclusionData;
  isEditable: boolean;
  isFormEnabled: boolean;
  exclusionData: SelfExclusionData;
  limitData: SelfExclusionData;
  newExclusionData: SelfExclusionData;
  isShowConfirmation: boolean;
  excludeFromMaillists: boolean;
  isUpdateLimit: boolean;
  isShowConfirmationPopUp: boolean;
  submit: () => void;
  handleAccept: () => void;
  handleCancel: () => void;
  setFormEnable: (value: boolean) => void;
  showConfirmPopUp: () => void;
}

const SelfExclusion: FC<IProps> = ({
  periods,
  exclusion,
  isEditable,
  isFormEnabled,
  exclusionData,
  isShowConfirmation,
  excludeFromMaillists,
  isShowConfirmationPopUp,
  submit,
  handleAccept,
  handleCancel,
  setFormEnable,
  showConfirmPopUp,
  limitData,
  newExclusionData,
  isUpdateLimit
}) => {
  const { t } = useI18n();

  return (
    <PersonalOfficeWrapper>
      {isShowConfirmation ? (
        <ConfirmationDialog
          handleCancel={handleCancel}
          handleAccept={showConfirmPopUp}
        >
          <ConfirmationDates {...limitData} />
        </ConfirmationDialog>
      ) : (
        <MainPage
          formData={{
            ...exclusionData,
            excludeFromMaillists
          }}
          newExclusionData={{ ...newExclusionData, excludeFromMaillists }}
          isFormEnabled={isFormEnabled}
          isEditable={isEditable}
          setFormEnable={setFormEnable}
          submit={submit}
          periods={periods}
          limitRecord={exclusion}
          isUpdateLimit={isUpdateLimit}
        />
      )}
      {isShowConfirmationPopUp && (
        <ConfirmationPopUp
          title={t(
            'responsibleGambling.exclusionLimit.lastConfirmDialog.header'
          )}
          handleCancel={handleCancel}
          handleAccept={handleAccept}
        >
          <AText align="center" color="po_txt_color_1" breed="B" size="l">
            {t(`responsibleGambling.exclusionLimit.lastConfirmDialog.text`)}
          </AText>
        </ConfirmationPopUp>
      )}
    </PersonalOfficeWrapper>
  );
};

const SelfExclusionWrapper: FC<IWrapperProps> = ({ id }) => {
  const { config = {} } = useConfig(id);
  const { excludeFromMaillists = true } = config;
  const { f } = useI18n();

  const periods = useMemo(
    () =>
      getPeriodsFromConfig(
        DEFAULT_EXCLUSION_PERIODS,
        config,
        ALL_EXCLUSION_PERIODS
      ),
    [config]
  );

  const defaultState = useMemo(
    () => ({
      [IS_LIMIT_DEFAULT]: true,
      isEnabled: false,
      period: periods[0],
      reason: '',
      advertising: true,
      activeSince: '',
      activeTill: ''
    }),
    [periods]
  );
  const [selfExclusion, saveSelfExclusion] = useLimits(
    LIMIT_TYPES.SELF_EXCLUSION,
    [defaultState]
  );

  const [exclusion = {}] = useMemo(
    () => (Array.isArray(selfExclusion) ? selfExclusion : []),
    [selfExclusion]
  );

  const [exclusionData, setExclusionData] =
    useState<SelfExclusionData>(defaultState);
  const [newExclusionData, setNewExclusionData] =
    useState<SelfExclusionData>(defaultState);
  const [isShowConfirmation, setIsShowConfirmation] = useState(false);
  const [isShowConfirmationPopUp, setIsShowConfirmationPopUp] = useState(false);
  const [isFormEnabled, setFormEnable] = useState(false);
  const [isEditable, setIsEditable] = useState(true);
  const { logout } = useLogout(handleLogOutSuccess);
  const logAmplitude = useLogAmplitude();

  const limitFormatter = useCallback(
    (limit: SelfExclusionLimits, isUpdate?: boolean) => {
      const { activeTill, period, advertising, reason } = limit;

      const activeSince =
        isUpdate && exclusion?.activeSince
          ? exclusion?.activeSince
          : limit.activeSince;
      const limitPeriod = getLimitPeriod(period) || period;
      const start = activeSince
        ? f.getDateTime({
            date: Number(activeSince) * 1000
          })
        : f.getDateTime();
      let end;
      if (isUpdate && exclusion?.activeTill) {
        end = f
          .getDateTime({
            date: Number(exclusion?.activeTill) * 1000
          })
          .plus({ seconds: periodsMap[limitPeriod]?.delta || undefined });
      } else {
        end = activeTill
          ? f.getDateTime({
              date: Number(activeTill) * 1000
            })
          : start.plus({
              seconds: periodsMap[limitPeriod]?.delta || undefined
            });
      }

      return {
        reason,
        advertising,
        isEnabled: Boolean(!activeSince),
        activeTill: end.toFormat('dd.MM.yyyy HH:mm'),
        activeSince: start.toFormat('dd.MM.yyyy'),
        period: limitPeriod,
        ...(isUpdate && exclusion?.activeSince
          ? { activeSinceDelta: exclusion.activeSince }
          : {})
      };
    },
    [f, exclusion]
  );

  const formData = useMemo(
    () => limitFormatter(exclusion),
    [limitFormatter, exclusion]
  );

  const isUpdateLimit =
    !isEditable && Boolean(formData.activeTill) && config?.enableUpdate;

  const handleAcceptOnce = useMemo(
    () =>
      once(() => {
        const { period, advertising, reason, activeSinceDelta } = isUpdateLimit
          ? newExclusionData
          : exclusionData;

        saveSelfExclusion({
          reason,
          active_since:
            activeSinceDelta || Math.floor(f.getDateTime().toSeconds()),
          advertising,
          period: periodsMap[period].delta as number
        });
        setIsShowConfirmation(false);
        logout();
      }),
    [
      isUpdateLimit,
      newExclusionData,
      exclusionData,
      f,
      logout,
      saveSelfExclusion
    ]
  );

  const handleAccept = useCallback(() => {
    logAmplitude({
      actionName: LOG_ACTIONS.RESPONSIBLE_GAMBLING_SUBMIT,
      attributes: {
        settings: 'self_exclusion',
        selfexclusion_time_limits: exclusionData?.period,
        final_confirmation: true
      }
    });
    handleAcceptOnce();
  }, [exclusionData, handleAcceptOnce]);

  const handleCancel = () => {
    setIsShowConfirmationPopUp(false);
    setIsShowConfirmation(false);
  };

  const showConfirmPopUp = () => {
    logAmplitude({
      actionName: LOG_ACTIONS.RESPONSIBLE_GAMBLING_SUBMIT,
      attributes: {
        settings: 'self_exclusion',
        selfexclusion_time_limits: exclusionData?.period,
        confirmation: true
      }
    });
    setIsShowConfirmationPopUp(true);
  };

  const submit = useCallback(
    (data: SelfExclusionLimits, type: SelfExclusionFormType) => {
      scrollTo();
      if (type === SELF_EXCLUSION_FORM_TYPE.UPDATE) {
        setNewExclusionData(limitFormatter(data, true));
      } else {
        setExclusionData(limitFormatter(data));
      }

      setIsShowConfirmation(true);
      logAmplitude({
        actionName: LOG_ACTIONS.RESPONSIBLE_GAMBLING_SUBMIT,
        attributes: {
          settings: 'self_exclusion',
          selfexclusion_time_limits: data?.period
        }
      });
    },
    [limitFormatter]
  );

  useEffect(() => {
    setExclusionData(formData);
    setNewExclusionData(formData);
    if (!formData.isEnabled) {
      setFormEnable(true);
      setIsEditable(false);
    }
  }, [formData]);

  useEffect(() => {
    logAmplitude({
      actionName: LOG_ACTIONS.RESPONSIBLE_GAMBLING_OPEN,
      attributes: { settings: 'self_exclusion' }
    });
  }, [logAmplitude]);

  const { SelfExclusionPage = SelfExclusion } = useThemeComponents();

  return (
    <SelfExclusionPage
      periods={periods}
      exclusion={exclusion}
      isEditable={isEditable}
      isFormEnabled={isFormEnabled}
      exclusionData={exclusionData}
      limitData={isUpdateLimit ? newExclusionData : exclusionData}
      newExclusionData={newExclusionData}
      isShowConfirmation={isShowConfirmation}
      excludeFromMaillists={excludeFromMaillists}
      isShowConfirmationPopUp={isShowConfirmationPopUp}
      submit={submit}
      isUpdateLimit={isUpdateLimit}
      handleAccept={handleAccept}
      handleCancel={handleCancel}
      setFormEnable={setFormEnable}
      showConfirmPopUp={showConfirmPopUp}
    />
  );
};

export default SelfExclusionWrapper;
