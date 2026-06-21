import { useCallback } from 'react';
import { UseStrictCodeChangeFunction } from './types';
import {
  isLeftwardKey,
  makeHandleBeforeMaskedValueChange,
  makePreventCodeSelection
} from './utils';

export const useStrictPhoneCodeChange: UseStrictCodeChangeFunction = ({
  inputRef,
  threshold = 6
}) => {
  const preventCodeSelection = makePreventCodeSelection(threshold);
  const handleBeforeMaskedValueChange = makeHandleBeforeMaskedValueChange();

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (isLeftwardKey(e)) {
        preventCodeSelection(e, undefined, { inputRef });
      }
    },
    [inputRef, preventCodeSelection]
  );

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLInputElement>) => {
      preventCodeSelection(e, () => {
        const selectionIndex = threshold - 1;

        inputRef.current
          ?.getInputDOMNode?.()
          .setSelectionRange(selectionIndex, selectionIndex);
      });
    },
    [inputRef, preventCodeSelection, threshold]
  );

  return {
    onKeyDown: handleKeyDown,
    onClick: handleClick,
    onBeforeMaskedValueChange: handleBeforeMaskedValueChange
  };
};
