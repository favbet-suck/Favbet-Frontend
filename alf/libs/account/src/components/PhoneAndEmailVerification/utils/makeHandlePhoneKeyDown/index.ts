import { MakeHandlePhoneKeyDownParams } from './types';

export const makeHandlePhoneKeyDown =
  ({ preventCodeChange, currentPhoneCode }: MakeHandlePhoneKeyDownParams) =>
  (e: KeyboardEvent) => {
    const target = e.target as HTMLInputElement;
    const rawNumber = (target.value ?? '').replace(/[^0-9]/g, '');
    const shouldPreventChange =
      e.key === 'Backspace' &&
      preventCodeChange &&
      currentPhoneCode === rawNumber;

    if (shouldPreventChange) {
      e.preventDefault();
    }
  };
