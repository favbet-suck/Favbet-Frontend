import { renderHook } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { useSetBodyClass } from '@namespace/helpers';
import { useSetBodyTag } from './index';

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn()
}));

jest.mock('@namespace/helpers', () => ({
  useSetBodyClass: jest.fn()
}));

describe('useSetBodyTag', () => {
  const setBodyClass = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (useSetBodyClass as jest.Mock).mockReturnValue({ setBodyClass });
  });

  it('calls setBodyClass if hasGenderBodyClass is true', () => {
    (useOtherSettings as jest.Mock).mockReturnValue({
      hasGenderBodyClass: true
    });

    renderHook(() => useSetBodyTag('male'));

    expect(setBodyClass).toHaveBeenCalledWith('male');
  });

  it('does not call setBodyClass if hasGenderBodyClass is false', () => {
    (useOtherSettings as jest.Mock).mockReturnValue({
      hasGenderBodyClass: false
    });

    renderHook(() => useSetBodyTag('female'));

    expect(setBodyClass).not.toHaveBeenCalled();
  });
});
