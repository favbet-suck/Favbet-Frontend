import { MaskedInputState } from './types';
import { makeHandleBeforeMaskedValueChange } from '.';

describe('libs/forms/src/hooks/useStrictPhoneCodeChange/utils/makeHandleBeforeMaskedValueChange', () => {
  const handle = makeHandleBeforeMaskedValueChange();

  it('should not reset data if value updated but threshold is not crossed (init) ', () => {
    const newState: MaskedInputState = {
      value: '12/34',
      selection: { start: 2, end: 2 }
    };

    const currState: MaskedInputState = {
      value: '12/34',
      selection: null
    };

    const result = handle(newState, currState);

    const expected: MaskedInputState = {
      value: currState.value,
      selection: { start: 5, end: 5 }
    };

    expect(result).toEqual(expected);
  });

  it('should reset data if threshold is crossed', () => {
    const newState: MaskedInputState = {
      value: '12/34',
      selection: { start: 2, end: 2 }
    };

    const currState: MaskedInputState = {
      value: '12/34',
      selection: { start: 5, end: 5 }
    };

    const result = handle(newState, currState);

    const expected: MaskedInputState = {
      value: currState.value,
      selection: { start: 5, end: 5 }
    };

    expect(result).toEqual(expected);
  });

  it('should return newState if selection start is at or above threshold', () => {
    const newState: MaskedInputState = {
      value: '12/34',
      selection: { start: 6, end: 6 }
    };

    const currState: MaskedInputState = {
      value: '12/34',
      selection: { start: 5, end: 5 }
    };

    const result = handle(newState, currState);

    const expected: MaskedInputState = {
      value: '12/34',
      selection: { start: 6, end: 6 }
    };

    expect(result).toEqual(expected);
  });
});
