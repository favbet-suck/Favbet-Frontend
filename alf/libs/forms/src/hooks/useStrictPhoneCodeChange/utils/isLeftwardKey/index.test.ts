import { isLeftwardKey } from '.';

const createKeyboardEvent = (key: string, modifiers = {}) =>
  ({
    key,
    ctrlKey: false,
    altKey: false,
    metaKey: false,
    ...modifiers
  }) as React.KeyboardEvent<HTMLInputElement>;

describe('libs/forms/src/hooks/useStrictPhoneCodeChange/utils/isLeftwardKey', () => {
  it('should return true for "ArrowLeft"', () => {
    const event = createKeyboardEvent('ArrowLeft');
    const result = isLeftwardKey(event);
    expect(result).toBe(true);
  });

  it('should return true for "Backspace"', () => {
    const event = createKeyboardEvent('Backspace');
    const result = isLeftwardKey(event);
    expect(result).toBe(true);
  });

  it('should return true for "Home"', () => {
    const event = createKeyboardEvent('Home');
    const result = isLeftwardKey(event);
    expect(result).toBe(true);
  });

  it('should return true for "Delete"', () => {
    const event = createKeyboardEvent('Delete');
    const result = isLeftwardKey(event);
    expect(result).toBe(true);
  });

  it('should return true for Ctrl + ArrowLeft', () => {
    const event = createKeyboardEvent('ArrowLeft', { ctrlKey: true });
    const result = isLeftwardKey(event);
    expect(result).toBe(true);
  });

  it('should return true for Meta + ArrowLeft', () => {
    const event = createKeyboardEvent('ArrowLeft', { metaKey: true });
    const result = isLeftwardKey(event);
    expect(result).toBe(true);
  });

  it('should return true for Alt + ArrowLeft', () => {
    const event = createKeyboardEvent('ArrowLeft', { altKey: true });
    const result = isLeftwardKey(event);
    expect(result).toBe(true);
  });

  it('should return true for Ctrl + Backspace', () => {
    const event = createKeyboardEvent('Backspace', { ctrlKey: true });
    const result = isLeftwardKey(event);
    expect(result).toBe(true);
  });

  it('should return false for unrelated key "ArrowRight"', () => {
    const event = createKeyboardEvent('ArrowRight');
    const result = isLeftwardKey(event);
    expect(result).toBe(false);
  });

  it('should return false for "a"', () => {
    const event = createKeyboardEvent('a');
    const result = isLeftwardKey(event);
    expect(result).toBe(false);
  });

  it('should return false for Ctrl + "a"', () => {
    const event = createKeyboardEvent('a', { ctrlKey: true });
    const result = isLeftwardKey(event);
    expect(result).toBe(false);
  });
});
