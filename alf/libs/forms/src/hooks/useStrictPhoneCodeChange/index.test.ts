import { renderHook } from '@testing-library/react';
import * as utils from './utils';
import { useStrictPhoneCodeChange } from '.';

jest.mock('./utils', () => ({
  makePreventCodeSelection: jest.fn(() =>
    jest.fn((e, fn) => {
      fn?.(e);
    })
  ),
  makeHandleBeforeMaskedValueChange: jest.fn(() => jest.fn()),
  isLeftwardKey: jest.fn()
}));

describe('libs/forms/src/hooks/useStrictPhoneCodeChange', () => {
  const setSelectionRange = jest.fn();
  const getInputDOMNode = (): HTMLInputElement =>
    ({
      setSelectionRange
    }) as unknown as HTMLInputElement;

  const mockInputRef = {
    current: {
      getInputDOMNode
    }
  };

  const createMouseEvent = (selectionStart: number) =>
    ({
      currentTarget: { selectionStart },
      preventDefault: jest.fn()
    }) as unknown as React.MouseEvent<HTMLInputElement>;

  const createKeyboardEvent = () =>
    ({
      preventDefault: jest.fn(),
      currentTarget: {
        selectionStart: 3
      }
    }) as unknown as React.KeyboardEvent<HTMLInputElement>;

  it('should call "preventCodeSelection" on "click"', () => {
    const { result } = renderHook(() =>
      useStrictPhoneCodeChange({ inputRef: mockInputRef })
    );

    const event = createMouseEvent(3);

    result.current.onClick(event);

    const expectedParam1 = 5;
    const expectedParam2 = 5;

    expect(setSelectionRange).toHaveBeenCalledWith(
      expectedParam1,
      expectedParam2
    );
  });

  it('should call "preventCodeSelection" on "keyDown" when isLeftwardKey is true', () => {
    const mockPreventCodeSelection = jest.fn();
    (utils.makePreventCodeSelection as jest.Mock).mockReturnValue(
      mockPreventCodeSelection
    );

    (utils.isLeftwardKey as jest.Mock).mockReturnValue(true);

    const { result } = renderHook(() =>
      useStrictPhoneCodeChange({ inputRef: mockInputRef })
    );

    const event = createKeyboardEvent();

    result.current.onKeyDown(event);

    expect(mockPreventCodeSelection).toHaveBeenNthCalledWith(
      1,
      event,
      undefined,
      { inputRef: mockInputRef }
    );
  });

  it('should not call "preventCodeSelection" on "keyDown" when isLeftwardKey is false', () => {
    const mockPreventCodeSelection = jest.fn();
    (utils.makePreventCodeSelection as jest.Mock).mockReturnValue(
      mockPreventCodeSelection
    );

    (utils.isLeftwardKey as jest.Mock).mockReturnValue(false);

    const { result } = renderHook(() =>
      useStrictPhoneCodeChange({ inputRef: mockInputRef })
    );

    const event = createKeyboardEvent();

    result.current.onKeyDown(event);

    expect(mockPreventCodeSelection).not.toHaveBeenCalled();
  });
});
