import { FC, useCallback, useEffect, useMemo, useState } from 'react';
import { once } from 'lodash-es';
import { Box, ModalDialog } from '@alf/uikit';
import { PersonalOfficeWrapper } from '@namespace/account';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useConfig } from '@namespace/cms';
import { scrollTo } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { getPeriodsFromConfig } from '@namespace/responsible-gambling';
import { useLogout } from '@namespace/user';
import {
  ALL_EXCLUSION_PERIODS,
  DEFAULT_EXCLUSION_PERIODS,
  LIMIT_TYPES,
  PERIODS,
  periodsMap
} from '../../constants';
import useLimits from '../../hooks/useLimits';
import ConfirmationDialog from './components/ConfirmationDialog';
import MainPage from './components/MainPage';
import Timer from './components/Timer';
import { SelfExclusionLimits } from './types';

import styles from './index.module.css';

type SelfExclusionProps = {
  id: string;
};

const handleLogOutSuccess = (id: number) =>
  logAction(LOG_ACTIONS.REALITY_CHECK_LOGOUT, { userId: id });

const SelfExclusion: FC<SelfExclusionProps> = ({ id }) => {
  const { config = {} } = useConfig(id);
  const { excludeFromMaillists = true } = config;
  const { t, f } = useI18n();
  const defaultState = {
    isEnabled: false,
    period: PERIODS.DAY,
    reason: '',
    advertising: true,
    activeSince: '',
    activeTill: ''
  };
  const [selfExclusion, saveSelfExclusion] = useLimits(
    LIMIT_TYPES.SELF_EXCLUSION,
    [defaultState]
  );
  const [exclusion = {}] = Array.isArray(selfExclusion) ? selfExclusion : [];

  const [exclusionData, setExclusionData] = useState(defaultState);
  const [isShowConfirmation, setIsShowConfirmation] = useState(false);
  const [isShowConfirmationPopUp, setIsShowConfirmationPopUp] = useState(false);
  const [isEditable, setIsEditable] = useState(true);
  const { logout } = useLogout(handleLogOutSuccess);

  const periods = useMemo(
    () =>
      getPeriodsFromConfig(
        DEFAULT_EXCLUSION_PERIODS,
        config,
        ALL_EXCLUSION_PERIODS
      ),
    [config]
  );

  const limitFormatter = useCallback(
    (limit: SelfExclusionLimits) => {
      const { activeSince, activeTill, period, ...rest } = limit;
      const start = activeSince
        ? f.getDateTime({
            date: +activeSince * 1000
          })
        : f.getDateTime();
      const end = activeTill
        ? f.getDateTime({
            date: +activeTill * 1000
          })
        : start.plus({ seconds: periodsMap[period]?.delta || undefined });

      return {
        ...rest,
        isEnabled: Boolean(!activeSince),
        activeTill: end.toFormat('dd.MM.yyyy HH:mm'),
        activeSince: start.toFormat('dd.MM.yyyy'),
        period
      };
    },
    [f]
  );

  const handleAcceptOnce = once(() => {
    const { period, advertising, reason } = exclusionData;
    saveSelfExclusion({
      reason,
      active_since: Math.floor(f.getDateTime().toSeconds()),
      advertising,
      // TODO: Improve Typing - Replace 'as' assertion with proper type definition.
      period: periodsMap[period].delta as number
    });
    setIsShowConfirmation(false);
    logout();
  });

  const handleAccept = useCallback(handleAcceptOnce, [handleAcceptOnce]);

  const handleCancel = () => {
    setIsShowConfirmationPopUp(false);
    setIsShowConfirmation(false);
  };

  const showConfirmPopUp = () => {
    setIsShowConfirmationPopUp(true);
  };

  const submit = useCallback(
    (data: SelfExclusionLimits) => {
      scrollTo();
      setExclusionData(limitFormatter(data));
      setIsShowConfirmation(true);
    },
    [limitFormatter]
  );

  const formData = useMemo(
    () => limitFormatter(exclusion),
    [limitFormatter, selfExclusion]
  );

  useEffect(() => {
    setExclusionData(formData);
    if (!formData.isEnabled) {
      setIsEditable(false);
    }
  }, [formData]);

  return (
    <Box component={PersonalOfficeWrapper} direction="column">
      {isShowConfirmation ? (
        <ConfirmationDialog
          handleAccept={showConfirmPopUp}
          handleCancel={handleCancel}
          limitData={exclusionData}
        />
      ) : (
        <MainPage
          formData={{
            ...exclusionData,
            excludeFromMaillists
          }}
          isEditable={isEditable}
          submit={submit}
          periods={periods}
          limit={exclusion}
        />
      )}
      {isShowConfirmationPopUp && (
        <ModalDialog
          acceptTitle={t(
            'responsibleGambling.exclusionLimit.lastConfirmDialog.confirm'
          )}
          closeTitle={t(
            'responsibleGambling.exclusionLimit.lastConfirmDialog.decline'
          )}
          onCancel={handleCancel}
          onAccept={handleAccept}
          onBlur={handleCancel}
          intentAccept="primary"
          actionTypeAccept="color1"
          intentCancel="primary"
          actionTypeCancel="color2"
          classNames={{
            wrapperClass: styles.wrapperClassOverlay
          }}
          modalDialogClassNames={styles.modalDialogClassNames}
          modalDialogContentClassName={styles.modalDialogContentClassName}
        >
          <Timer
            onCancel={handleCancel}
            text={t(
              `responsibleGambling.exclusionLimit.lastConfirmDialog.text`
            )}
          />
        </ModalDialog>
      )}
    </Box>
  );
};

export default SelfExclusion;
