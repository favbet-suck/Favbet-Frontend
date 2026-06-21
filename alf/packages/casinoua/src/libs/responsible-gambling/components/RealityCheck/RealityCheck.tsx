import { useCallback, useEffect, useRef, useState } from 'react';
import { Box } from '@alf/uikit';
import { PersonalOfficeWrapper } from '@namespace/account';
import { useComponentConfig } from '@namespace/cms';
import { useFormMethods } from '@namespace/forms';
import { API_SET_PERIOD_TYPE, LIMIT_TYPES } from '../../constants';
import useLimits from '../../hooks/useLimits';
import useFormComponents from './hooks/useFormComponents';
import useMaxSessionTimeUpdate from './hooks/useMaxSessionTimeUpdate';
import MainContent from './MainContent';
import TurnOffConfirmDialog from './TurnOffConfirmDialog';
import TurnOnConfirmDialog from './TurnOnConfirmDialog';
import { IMaxSessionTime } from './types';

import styles from './index.module.css';

const RealityCheck = () => {
  const { MIN_VALUE } = useComponentConfig();
  const [data, saveMaxSessionTime] = useLimits(LIMIT_TYPES.REALITY_CHECK, [
    { period: '', init: true }
  ]);
  const [isEdit, setIsEdit] = useState(false);
  const [limit = {}] = Array.isArray(data) ? data : [];
  const { period = 3600, init: limitDataInit } = limit;
  const [isTurnOffConfirmOpen, setIsTurnOffConfirmOpen] = useState(false);
  const [isTurnOnConfirmOpen, setIsTurnOnConfirmOpen] = useState(false);
  const defaultValues = { maxSessionTime: '' };

  const periodToConfirm = useRef<string | number | null>(null);

  const formMethods = useFormMethods({
    mode: 'onBlur',
    defaultValues
  });

  const { reset, watch } = formMethods;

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
    if (!period && !isEdit && !limitDataInit) {
      setIsEdit(true);
    }
    // it's needed to watch for ONLY "limitDataInit" prop update
  }, [limitDataInit]); // eslint-disable-line react-hooks/exhaustive-deps

  const formIsEdit = useCallback(() => {
    setIsEdit((prevState) => !prevState);
  }, []);

  const handleSave = useCallback(
    async ({ maxSessionTime }: IMaxSessionTime) => {
      if (!period) {
        periodToConfirm.current = maxSessionTime;
        setIsTurnOnConfirmOpen(true);
        return;
      }

      await saveMaxSessionTime({
        type: API_SET_PERIOD_TYPE,
        period: +maxSessionTime * 60
      });

      formIsEdit();
    },
    [formIsEdit, saveMaxSessionTime, period]
  );

  const cancelHandler = useCallback(() => {
    setIsTurnOffConfirmOpen(true);
  }, []);

  const componentsList = useFormComponents({
    isEdit,
    minValue: MIN_VALUE,
    onCancel: cancelHandler,
    onEdit: formIsEdit,
    styles,
    isDisabledSubmit: !watch('maxSessionTime')
  });

  const handleTurnOffSubmit = useCallback(() => {
    saveMaxSessionTime({ period: 0 });
    reset({ maxSessionTime: '' });
    setIsEdit(true);
    setIsTurnOffConfirmOpen(false);
  }, [reset, saveMaxSessionTime]);

  const handleTurnOffCancel = useCallback(() => {
    setIsTurnOffConfirmOpen(false);
  }, []);

  const handleTurnOnSubmit = useCallback(() => {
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

  return (
    <Box component={PersonalOfficeWrapper}>
      <div className={styles.wrapper}>
        {!isTurnOffConfirmOpen && !isTurnOnConfirmOpen && (
          <MainContent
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
            periodMins={periodToConfirm.current}
          />
        )}
      </div>
    </Box>
  );
};

export default RealityCheck;
