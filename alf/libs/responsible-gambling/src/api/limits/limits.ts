import { commandsActionsMap } from '../../constants';
import { LimitActionTypes, MAIN_TYPES } from '../../types';
import { mutateLimit } from './utils/mutateLimit';

export const setLimit = (type: MAIN_TYPES, payload: Record<string, unknown>) =>
  mutateLimit(type, {
    ...payload,
    type: commandsActionsMap[type as LimitActionTypes].set
  });

export const cancelLimit = (
  type: LimitActionTypes,
  payload: Record<string, unknown>
) =>
  mutateLimit(type, {
    ...payload,
    type: commandsActionsMap[type].reset
  });
