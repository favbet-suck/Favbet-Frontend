import { useNavigate as useReactRouterNavigate } from 'react-router';
import { jest } from '@jest/globals';
import { act, renderHook } from '@testing-library/react';
import {
  removeLangFromPathname,
  useModifyIfRouteShouldBeInModal
} from '@namespace/helpers';
import { useGetActualPrefixForPath, useI18n } from '@namespace/i18n';
import { useNavigate } from './index';

jest.mock('react-router', () => ({
  useNavigate: jest.fn()
}));

jest.mock('@namespace/helpers', () => ({
  removeLangFromPathname: jest.fn(),
  useModifyIfRouteShouldBeInModal: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  useGetActualPrefixForPath: jest.fn(),
  useI18n: jest.fn()
}));

const useReactRouterNavigateMock = useReactRouterNavigate as jest.Mock;
const removeLangFromPathnameMock = removeLangFromPathname as jest.Mock;
const useModifyIfRouteShouldBeInModalMock =
  useModifyIfRouteShouldBeInModal as jest.Mock;
const useGetActualPrefixForPathMock = useGetActualPrefixForPath as jest.Mock;
const useI18nMock = useI18n as jest.Mock;

describe('useNavigate', () => {
  beforeEach(() => {
    useI18nMock.mockReturnValue({ language: 'en' });
    useGetActualPrefixForPathMock.mockReturnValue(() => '/en');
    useModifyIfRouteShouldBeInModalMock.mockReturnValue((path: string) => path);
  });

  it('navigates with prefixed path for string routes', () => {
    const navigate = jest.fn();
    useReactRouterNavigateMock.mockReturnValue(navigate);
    removeLangFromPathnameMock.mockReturnValue('/sports');

    const { result } = renderHook(() => useNavigate());

    act(() => {
      result.current('/en/sports', { replace: true });
    });

    expect(removeLangFromPathnameMock).toHaveBeenCalledWith('/en/sports');
    expect(navigate).toHaveBeenCalledWith('/en/sports', { replace: true });
  });

  it('passes through numeric navigation', () => {
    const navigate = jest.fn();
    useReactRouterNavigateMock.mockReturnValue(navigate);

    const { result } = renderHook(() => useNavigate());

    act(() => {
      result.current(-1);
    });

    expect(navigate).toHaveBeenCalledWith(-1);
  });
});
