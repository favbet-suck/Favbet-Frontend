import { renderHook } from '@testing-library/react';
import { PhoneValue, useSyncPhoneValue } from '.';

describe('useSyncPhoneValue', () => {
  it('should not call onChange if phoneValue.code matches value.code', () => {
    const value: PhoneValue = { code: '123', number: '' };
    const phoneValue: PhoneValue = { code: '123', number: '' };
    const onChange = jest.fn();

    renderHook(() => useSyncPhoneValue(value, phoneValue, onChange));

    expect(onChange).not.toHaveBeenCalled();
  });

  it('should not call onChange if value.number is filled', () => {
    const value: PhoneValue = { code: '123', number: '789' };
    const phoneValue: PhoneValue = { code: '456', number: '' };
    const onChange = jest.fn();

    renderHook(() => useSyncPhoneValue(value, phoneValue, onChange));

    expect(onChange).not.toHaveBeenCalled();
  });
});
