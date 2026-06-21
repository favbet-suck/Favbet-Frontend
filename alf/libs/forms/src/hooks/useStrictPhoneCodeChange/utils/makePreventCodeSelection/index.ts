import { MaskedInputRef } from '../../types';

export const makePreventCodeSelection =
  (position: number) =>
  (
    e:
      | React.KeyboardEvent<HTMLInputElement>
      | React.MouseEvent<HTMLInputElement>,
    onPrevent?: () => void,
    { inputRef }: { inputRef?: MaskedInputRef } = {}
  ) => {
    const { selectionStart } = e.currentTarget;
    const validSelectionStart: number | null =
      (selectionStart === undefined && inputRef
        ? inputRef.current?.getInputDOMNode?.()?.selectionStart
        : selectionStart) || null;

    if (validSelectionStart !== null && validSelectionStart < position) {
      e.preventDefault();

      onPrevent?.();
    }
  };
