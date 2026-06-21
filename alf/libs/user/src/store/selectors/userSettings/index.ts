import { pick, pipe, propOr } from 'ramda';
import { shallow } from 'zustand/shallow';
import { useUserStore } from '../../store';

export const selectUserSettings = (fields: string[] = []) =>
  pipe(propOr({}, 'settings'), pick(fields));

export const useUserSettings = (fields: string[]) =>
  useUserStore(selectUserSettings(fields), shallow);
