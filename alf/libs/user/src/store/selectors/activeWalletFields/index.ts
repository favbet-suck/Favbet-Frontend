import { pick, pipe, propOr } from 'ramda';
import { shallow } from 'zustand/shallow';
import { useUserStore } from '../../store';

export const selectActiveWalletFields = (fields: string[] = []) =>
  pipe(propOr({}, 'activeWallet'), pick(fields));

export const useActiveWalletFields = (fields: string[]) =>
  useUserStore(selectActiveWalletFields(fields), shallow);
