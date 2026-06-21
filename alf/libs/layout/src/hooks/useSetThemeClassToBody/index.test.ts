import { renderHook } from '@testing-library/react';
import { useSetBodyClass } from '@namespace/helpers';
import { useSetThemeClassToBody } from './index';

jest.mock('@namespace/helpers', () => ({
  useSetBodyClass: jest.fn()
}));

describe('useSetThemeClassToBody', () => {
  const setBodyClass = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (useSetBodyClass as jest.Mock).mockReturnValue({ setBodyClass });
  });

  it('calls setBodyClass on mount with initial themeName', () => {
    renderHook(() => useSetThemeClassToBody('dark'));

    expect(setBodyClass).toHaveBeenCalledWith('dark');
  });

  it('calls setBodyClass again when themeName changes', () => {
    const { rerender } = renderHook(
      ({ theme }) => useSetThemeClassToBody(theme),
      { initialProps: { theme: 'light' } }
    );

    expect(setBodyClass).toHaveBeenCalledWith('light');

    rerender({ theme: 'contrast' });
    expect(setBodyClass).toHaveBeenCalledWith('contrast');
  });
});
