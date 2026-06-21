import { isEqual } from 'lodash-es';
import { MaskedInputState } from './types';

export const makeHandleBeforeMaskedValueChange = (threshold: number = 5) => {
  return (
    newState: MaskedInputState,
    currState: MaskedInputState
  ): MaskedInputState => {
    const defaultSelection = { start: null, end: null };
    const newSelection = newState?.selection || defaultSelection;
    const currSelection = currState?.selection || defaultSelection;
    const newStart = newState.selection?.start;
    const isSelectionChanged: boolean = !isEqual(newSelection, currSelection);
    const isThresholdCrossed: boolean =
      typeof newStart === 'number' ? newStart < threshold : false;

    if (isThresholdCrossed && isSelectionChanged) {
      return {
        value: currState.value,
        selection: {
          start: threshold,
          end: threshold
        }
      };
    }

    return {
      value: newState.value,
      selection: newState.selection
    };
  };
};
