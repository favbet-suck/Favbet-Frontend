import { pick, pipe, prop } from 'ramda';
import { shallow } from 'zustand/shallow';
import { useUserStore } from '../../store';

export const selectUserOptions = (fields = []) =>
  pipe(prop('userOptions'), pick(fields));

export const useUserOptions = (fields) =>
  useUserStore(selectUserOptions(fields), shallow);
