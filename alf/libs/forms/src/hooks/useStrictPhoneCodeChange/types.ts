import { MutableRefObject } from 'react';
import { makeHandleBeforeMaskedValueChange } from './utils';

export type MaskedInputRef = MutableRefObject<{
  getInputDOMNode?: () => HTMLInputElement;
}>;

type UseStrictCodeChangeProps = {
  threshold?: number;
  inputRef: MaskedInputRef;
};

type HandleBeforeMaskedValueChange = ReturnType<
  typeof makeHandleBeforeMaskedValueChange
>;

type UseStrictCodeChangeReturn = {
  onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  onClick: (e: React.MouseEvent<HTMLInputElement>) => void;
  onBeforeMaskedValueChange: HandleBeforeMaskedValueChange;
};

export type UseStrictCodeChangeFunction = (
  args: UseStrictCodeChangeProps
) => UseStrictCodeChangeReturn;
