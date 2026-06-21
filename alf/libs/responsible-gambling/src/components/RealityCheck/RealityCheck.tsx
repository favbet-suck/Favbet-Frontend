import {
  FC,
  MutableRefObject,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState
} from 'react';
import { is } from 'ramda';
import { PersonalOfficeWrapper } from '@namespace/account';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { SiteSettingsContext, useConfig } from '@namespace/cms';
import { useFormMethods } from '@namespace/forms';
import { useThemeComponents } from '@namespace/themes';
import { API_SET_PERIOD_TYPE, LIMIT_TYPES } from '../../constants';
import useLimits from '../../hooks/useLimits';
import useFormComponents from './hooks/useFormComponents';
import useMaxSessionTimeUpdate from './hooks/useMaxSessionTimeUpdate';
import { ConfirmationDates } from './ConfirmationDates';
import { MainContent } from './MainContent';
import { TurnOffConfirmDialog } from './TurnOffConfirmDialog';
import { TurnOnConfirmDialog } from './TurnOnConfirmDialog';
import { FormMethods, IMaxSessionTime } from './types';

import styles from './index.module.css';

interface SiteSettingsContext {
  responsibleGambling?: {
    hideRealityCheckSwitcher?: boolean;
  };
}

interface IWrapperProps {
  id: string;
}

interface IProps {
  isEdit: boolean;
  minValue: number;
  isActive: boolean;
  formMethods: FormMethods;
  periodToConfirm: MutableRefObject<string | number | null>;
  isTurnOnConfirmOpen: boolean;
  isTurnOffConfirmOpen: boolean;
  hideRealityCheckSwitcher?: boolean;
  cancelHandler: () => void;
  toggleIsEdit: () => void;
  handleSave: ({ maxSessionTime }: IMaxSessionTime) => Promise<void>;
  handleTurnOnCancel: () => void;
  handleTurnOnSubmit: () => void;
  handleTurnOffCancel: () => void;
  handleTurnOffSubmit: () => void;
  handleActivationToggle: () => void;
}

const RealityCheck: FC<IProps> = ({
  isEdit,
  minValue,
  isActive,
  formMethods,
  periodToConfirm,
  isTurnOnConfirmOpen,
  isTurnOffConfirmOpen,
  hideRealityCheckSwitcher,
  handleSave,
  toggleIsEdit,
  cancelHandler,
  handleTurnOnCancel,
  handleTurnOnSubmit,
  handleTurnOffCancel,
  handleTurnOffSubmit,
  handleActivationToggle
}) => {
  const componentsList = useFormComponents({
    isEdit,
    isActive,
    minValue,
    onCancel: cancelHandler,
    onEdit: toggleIsEdit
  });

  return (
    <PersonalOfficeWrapper className={styles.wrapper}>
      {!isTurnOffConfirmOpen && !isTurnOnConfirmOpen && (
        <MainContent
          onToggle={!hideRealityCheckSwitcher && handleActivationToggle}
          isActive={isActive}
          onSubmit={handleSave}
          formMethods={formMethods}
          componentsList={componentsList}
        />
      )}

      {isTurnOffConfirmOpen && (
        <TurnOffConfirmDialog
          onSubmit={handleTurnOffSubmit}
          onCancel={handleTurnOffCancel}
        />
      )}

      {isTurnOnConfirmOpen && (
        <TurnOnConfirmDialog
          onSubmit={handleTurnOnSubmit}
          onCancel={handleTurnOnCancel}
        >
          <ConfirmationDates period={periodToConfirm.current} />
        </TurnOnConfirmDialog>
      )}
    </PersonalOfficeWrapper>
  );
};

const RealityCheckWrapper: FC<IWrapperProps> = ({ id }) => {
  const [data, saveMaxSessionTime] = useLimits(LIMIT_TYPES.REALITY_CHECK, [
    { period: '', init: true }
  ]);
  const { config = {} } = useConfig(id);
  const { MIN_VALUE } = config;
  const [settings = {}] = useContext(SiteSettingsContext) as [
    SiteSettingsContext
  ];
  const { responsibleGambling = {} } = settings;
  const { hideRealityCheckSwitcher } = responsibleGambling;
  const [isEdit, setIsEdit] = useState(false);
  const [limit = {}] = Array.isArray(data) ? data : [];
  const { period = 3600, init: limitDataInit } = limit;
  const [isActive, setIsActive] = useState(
    Boolean(hideRealityCheckSwitcher || period)
  );
  const [isTurnOffConfirmOpen, setIsTurnOffConfirmOpen] = useState(false);
  const [isTurnOnConfirmOpen, setIsTurnOnConfirmOpen] = useState(false);
  const defaultValues = { maxSessionTime: '' };
  const logAmplitude = useLogAmplitude();
  const periodToConfirm = useRef<string | number | null>(null);

  const formMethods = useFormMethods({
    mode: 'onBlur',
    defaultValues
  });

  const { reset } = formMethods;

  const handlePeriodUpdate = useCallback(
    (updatedData: IMaxSessionTime) => {
      periodToConfirm.current = null;
      reset(updatedData);
    },
    [reset]
  );

  useMaxSessionTimeUpdate({
    value: period,
    onUpdate: handlePeriodUpdate
  });

  useEffect(() => {
    if (period && !isActive && !limitDataInit) {
      setIsActive(true);
    }
    // it's needed to watch for ONLY "limitDataInit" prop update
  }, [limitDataInit]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    logAmplitude({
      actionName: LOG_ACTIONS.RESPONSIBLE_GAMBLING_OPEN,
      attributes: {
        settings: 'reality_check'
      }
    });
  }, []);

  const toggleIsEdit = useCallback(() => {
    setIsEdit((prevState) => !prevState);
  }, []);

  const handleSave = useCallback(
    async ({ maxSessionTime }: IMaxSessionTime) => {
      logAmplitude({
        actionName: LOG_ACTIONS.RESPONSIBLE_GAMBLING_SUBMIT,
        attributes: {
          settings: 'reality_check',
          max_session_time: Number(maxSessionTime),
          reality_check_turn: 'on'
        }
      });
      if (!period) {
        periodToConfirm.current = maxSessionTime;
        setIsTurnOnConfirmOpen(true);
        return;
      }

      await saveMaxSessionTime({
        type: API_SET_PERIOD_TYPE,
        period: +maxSessionTime * 60
      });

      toggleIsEdit();
    },
    [logAmplitude, period, saveMaxSessionTime, toggleIsEdit]
  );

  const cancelHandler = useCallback(() => {
    if (periodToConfirm.current) {
      setIsActive(false);
      return;
    }

    if (is(Number, period)) {
      reset({ maxSessionTime: period / 60 });
    } else {
      reset({ maxSessionTime: '' });
    }
    toggleIsEdit();
  }, [period, reset, toggleIsEdit]);

  const handleActivationToggle = useCallback(() => {
    if (isActive) {
      setIsTurnOffConfirmOpen(true);
    } else {
      setIsEdit(true);
      setIsActive(true);
    }
  }, [isActive]);

  const handleTurnOffSubmit = useCallback(() => {
    logAmplitude({
      actionName: LOG_ACTIONS.RESPONSIBLE_GAMBLING_SUBMIT,
      attributes: {
        settings: 'reality_check',
        reality_check_turn: 'off',
        confirmation: true
      }
    });
    saveMaxSessionTime({ period: 0 });
    reset({ maxSessionTime: '' });
    setIsActive(false);
    setIsEdit(false);
    setIsTurnOffConfirmOpen(false);
  }, [logAmplitude, reset, saveMaxSessionTime]);

  const handleTurnOffCancel = useCallback(() => {
    setIsTurnOffConfirmOpen(false);
  }, []);

  const handleTurnOnSubmit = useCallback(() => {
    logAmplitude({
      actionName: LOG_ACTIONS.RESPONSIBLE_GAMBLING_SUBMIT,
      attributes: {
        settings: 'reality_check',
        max_session_time: Number(periodToConfirm?.current),
        reality_check_turn: 'on',
        confirmation: true
      }
    });

    saveMaxSessionTime({
      type: API_SET_PERIOD_TYPE,
      period: +(periodToConfirm.current ?? 0) * 60
    });

    setIsTurnOnConfirmOpen(false);
    setIsEdit(false);
  }, [saveMaxSessionTime]);

  const handleTurnOnCancel = useCallback(() => {
    setIsTurnOnConfirmOpen(false);
  }, []);

  const { RealityCheckPage = RealityCheck } = useThemeComponents();

  return (
    <RealityCheckPage
      isEdit={isEdit}
      isActive={isActive}
      minValue={MIN_VALUE}
      formMethods={formMethods}
      periodToConfirm={periodToConfirm}
      isTurnOnConfirmOpen={isTurnOnConfirmOpen}
      isTurnOffConfirmOpen={isTurnOffConfirmOpen}
      hideRealityCheckSwitcher={hideRealityCheckSwitcher}
      handleSave={handleSave}
      toggleIsEdit={toggleIsEdit}
      cancelHandler={cancelHandler}
      handleTurnOnCancel={handleTurnOnCancel}
      handleTurnOnSubmit={handleTurnOnSubmit}
      handleTurnOffCancel={handleTurnOffCancel}
      handleTurnOffSubmit={handleTurnOffSubmit}
      handleActivationToggle={handleActivationToggle}
    />
  );
};

export default RealityCheckWrapper;
