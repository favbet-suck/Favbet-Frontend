import { act, renderHook } from '@testing-library/react';
import { useCreateWindowChangeUrl } from './index';

const mockNavigate = jest.fn();
const mockPush = jest.fn();
const mockUseLocation = jest.fn();
const mockUseI18n = jest.fn();
const mockUseGetActualPrefixForPath = jest.fn();

jest.mock('@namespace/i18n', () => ({
  useGetActualPrefixForPath: () => mockUseGetActualPrefixForPath(),
  useI18n: () => mockUseI18n(),
  useLocation: () => mockUseLocation()
}));

jest.mock('@namespace/router', () => ({
  useHistory: () => ({ push: mockPush }),
  useNavigate: () => mockNavigate
}));

describe('useCreateWindowChangeUrl', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockUseLocation.mockReturnValue({ pathname: '/casino' });
    mockUseI18n.mockReturnValue({ language: 'en' });
    mockUseGetActualPrefixForPath.mockReturnValue((path: string) => path);
  });

  it('sets window.changeUrl and uses history push by default', () => {
    renderHook(() => useCreateWindowChangeUrl());

    act(() => {
      window.changeUrl?.('/sports');
    });

    expect(mockPush).toHaveBeenCalledWith('/sports');
  });

  it('uses navigate when pathWithLang is true and path differs', () => {
    renderHook(() => useCreateWindowChangeUrl());

    act(() => {
      window.changeUrl?.('/en/other', { pathWithLang: true });
    });

    expect(mockNavigate).toHaveBeenCalledWith('/en/other');
  });

  it('does not navigate when pathWithLang target matches current path', () => {
    renderHook(() => useCreateWindowChangeUrl());

    act(() => {
      window.changeUrl?.('/en/casino', { pathWithLang: true });
    });

    expect(mockNavigate).not.toHaveBeenCalled();
  });

  it('does not navigate when path is the same after normalization', () => {
    renderHook(() => useCreateWindowChangeUrl());

    act(() => {
      window.changeUrl?.('/casino');
    });

    expect(mockPush).not.toHaveBeenCalled();
  });
});
