import React from 'react';
import { makePreventCodeSelection } from '.';

describe('libs/forms/src/hooks/useStrictPhoneCodeChange/utils/makePreventCodeSelection', () => {
  const position = 5;
  const preventCodeSelection = makePreventCodeSelection(position);

  const mockPreventDefault = jest.fn();
  const mockOnPrevent = jest.fn();

  beforeEach(() => {
    mockPreventDefault.mockClear();
    mockOnPrevent.mockClear();
  });

  const createEvent = (
    selectionStart: number | null
  ): React.KeyboardEvent<HTMLInputElement> =>
    ({
      preventDefault: mockPreventDefault,
      currentTarget: { selectionStart }
    }) as unknown as React.KeyboardEvent<HTMLInputElement>;

  it('should call preventDefault and onPrevent if selectionStart < position', () => {
    const event = createEvent(3);

    preventCodeSelection(event, mockOnPrevent);

    expect(mockPreventDefault).toHaveBeenCalledTimes(1);
  });

  it('should call onPrevent if selectionStart < position', () => {
    const event = createEvent(3);

    preventCodeSelection(event, mockOnPrevent);

    expect(mockOnPrevent).toHaveBeenCalledTimes(1);
  });

  it('should not call preventDefault if selectionStart >= position', () => {
    const event = createEvent(6);

    preventCodeSelection(event, mockOnPrevent);

    expect(mockPreventDefault).toHaveBeenCalledTimes(0);
  });

  it('should not call onPrevent if selectionStart >= position', () => {
    const event = createEvent(6);

    preventCodeSelection(event, mockOnPrevent);

    expect(mockOnPrevent).toHaveBeenCalledTimes(0);
  });

  it('should not call anything if selectionStart is null', () => {
    const event = createEvent(null);

    preventCodeSelection(event, mockOnPrevent);

    expect(mockPreventDefault).toHaveBeenCalledTimes(0);
  });
});
