import { useCallback, useEffect, useState } from 'react';
import { Box } from '@alf/uikit';
import { PersonalOfficeWrapper } from '@namespace/account';
import { useComponentConfig } from '@namespace/cms';
import { useUserStore } from '@namespace/user/src/store';
import { commandsActionsMap, periodsMap } from '../../constants';
import useLimits from '../../hooks/useLimits';
import ConfirmationDialog from './components/ConfirmationDialog';
import MainPage from './components/MainPage';
import TurnOffConfirmDialog from './components/TurnOffConfirmDialog';
import useFormattedLimits from './hooks/useFormattedLimits';
import { ICurrentLimit, NewLimitData, UserLimitPeriod } from './types';

const Limit = () => {
  const { type, useOnlyOneKey = false } = useComponentConfig();
  const { defaultCurrency: currency, mgaCurrency } = useUserStore([
    'defaultCurrency',
    'mgaCurrency'
  ]);
  const [isShowConfirmation, setIsShowConfirmation] = useState(false);
  const [isShowTurnOffConfirmDialog, setIsShowTurnOffConfirmDialog] =
    useState(false);
  const [pendingLimit, setPendingLimit] = useState({});

  const [limitData, saveLimit] = useLimits(type, [
    {
      period: '',
      amount: ''
    }
  ]);

  const [currentLimit, futureLimit] = useFormattedLimits(
    limitData as NewLimitData[] // TODO: Improve Typing - Replace 'as' assertion with proper type definition.
  );

  useEffect(() => {
    if (futureLimit) {
      setPendingLimit(futureLimit);
    } else if (currentLimit) {
      setPendingLimit(currentLimit);
    }
  }, []);

  const handleSave = (data: UserLimitPeriod) => {
    const { amount, period } = data;
    const periodTime = periodsMap[period].delta;

    setPendingLimit({
      amount,
      period: periodTime
    });

    setIsShowConfirmation(true);
  };

  const handleSaveSubmit = useCallback(() => {
    // TODO: Improve Typing - Replace 'as' assertion with proper type definition.
    const { amount, period } = pendingLimit as UserLimitPeriod;

    saveLimit({
      type: commandsActionsMap[type].set,
      amount,
      period
    });

    setIsShowConfirmation(false);
  }, [pendingLimit, saveLimit, type]);

  const handleSaveCancel = () => {
    setPendingLimit({});
    setIsShowConfirmation(false);
  };

  const handleActivationToggle = useCallback(() => {
    setIsShowTurnOffConfirmDialog(true);
  }, []);

  const handleTurnOffSubmit = useCallback(() => {
    saveLimit({
      type: commandsActionsMap[type].reset,
      id: futureLimit?.id ?? currentLimit.id
    });

    setIsShowTurnOffConfirmDialog(false);
  }, [saveLimit, futureLimit?.id, currentLimit?.id, type]);

  const handleTurnOffCancel = useCallback(() => {
    setIsShowTurnOffConfirmDialog(false);
  }, []);

  const isFutureLimitedCancelled = Boolean(futureLimit?.activeTill);

  return (
    <Box component={PersonalOfficeWrapper} direction="column">
      {!isShowTurnOffConfirmDialog && !isShowConfirmation && (
        <MainPage
          type={type}
          currentLimit={currentLimit as ICurrentLimit} // TODO: Improve Typing - Replace 'as' assertion with proper type definition.
          futureLimit={isFutureLimitedCancelled ? null : futureLimit}
          onSave={handleSave}
          currency={mgaCurrency || currency}
          handleTurnOffSubmit={handleActivationToggle}
        />
      )}

      {isShowConfirmation && (
        <ConfirmationDialog
          handleAccept={handleSaveSubmit}
          handleCancel={handleSaveCancel}
          type={type}
          useOnlyOneKey={useOnlyOneKey}
          limitData={pendingLimit as UserLimitPeriod} // TODO: Improve Typing - Replace 'as' assertion with proper type definition.
          currency={mgaCurrency || currency}
        />
      )}

      {isShowTurnOffConfirmDialog && (
        <TurnOffConfirmDialog
          onSubmit={handleTurnOffSubmit}
          onCancel={handleTurnOffCancel}
          type={type}
        />
      )}
    </Box>
  );
};

export default Limit;
