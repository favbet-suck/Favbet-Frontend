import { useCallback, useEffect } from 'react';
import { responsibleGamblingActions } from '../../../../../../store/actions';
import { useResponsibleGamblingStore } from '../../../../../../store/store';
import { ResponsibleGamblingType } from '../../../../types';
import { ICurrentLimit, IFutureLimit } from '../../types';

interface IProps {
  type: ResponsibleGamblingType;
  isSaving: boolean;
  futureLimit: IFutureLimit | null;
  currentLimit: ICurrentLimit;
}

const { SET_IS_SHOW_FUTURE, SET_IS_FUTURE_LIMIT_EDIT } =
  responsibleGamblingActions;

export const useLimitManagement = ({
  type,
  isSaving,
  futureLimit,
  currentLimit
}: IProps) => {
  const isCurrentEditable =
    !isSaving && !futureLimit && !currentLimit?.activeTill;

  const { isShowFuture, isFutureLimitEdit } = useResponsibleGamblingStore(
    type as ResponsibleGamblingType
  );

  useEffect(() => {
    if (isFutureLimitEdit) {
      return;
    }
    const isFutureLimitActive = Boolean(futureLimit && !futureLimit.activeTill);

    // TODO: move to zustand actions (reducer)
    SET_IS_SHOW_FUTURE({ limitType: type, isShowFuture: isFutureLimitActive });
  }, [futureLimit, isFutureLimitEdit, type]);

  const onEditCancelLimit = useCallback(() => {
    SET_IS_SHOW_FUTURE({ limitType: type, isShowFuture: true });
    SET_IS_FUTURE_LIMIT_EDIT({ limitType: type, isEdit: true });
  }, [type]);

  return { isCurrentEditable, isShowFuture, onEditCancelLimit };
};
