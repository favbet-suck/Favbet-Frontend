import { useLocation } from 'react-router';
import { act, renderHook } from '@testing-library/react';
import { addSlashToPathEnd } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useNavigate } from '../useNavigate';
import { useHistory } from './index';

jest.mock('react-router', () => ({
  useLocation: jest.fn()
}));

jest.mock('@namespace/helpers', () => ({
  addSlashToPathEnd: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn()
}));

jest.mock('../useNavigate', () => ({
  useNavigate: jest.fn()
}));

const useLocationMock = useLocation as jest.Mock;
const addSlashToPathEndMock = addSlashToPathEnd as jest.Mock;
const useI18nMock = useI18n as jest.Mock;
const useNavigateMock = useNavigate as jest.Mock;

const baseLocation = {
  pathname: '/sports',
  search: '',
  hash: '',
  state: null,
  key: 'key'
};

describe('useHistory', () => {
  beforeEach(() => {
    useI18nMock.mockReturnValue({ language: 'en' });
    useLocationMock.mockReturnValue(baseLocation);
  });

  it('does not navigate when pushing the same path', () => {
    const navigate = jest.fn();
    useNavigateMock.mockReturnValue(navigate);
    addSlashToPathEndMock.mockReturnValue('/sports');

    const { result } = renderHook(() => useHistory());

    act(() => {
      result.current.push('/sports');
    });

    expect(navigate).not.toHaveBeenCalled();
  });

  it('pushes a new path with state', () => {
    const navigate = jest.fn();
    const state = { from: 'home' };
    useNavigateMock.mockReturnValue(navigate);
    addSlashToPathEndMock.mockReturnValue('/games/');

    const { result } = renderHook(() => useHistory());

    act(() => {
      result.current.push('/games', state);
    });

    expect(navigate).toHaveBeenCalledWith('/games/', { state });
  });

  it('replaces a path with state', () => {
    const navigate = jest.fn();
    const state = { from: 'promo' };
    useNavigateMock.mockReturnValue(navigate);
    addSlashToPathEndMock.mockReturnValue('/games/');

    const { result } = renderHook(() => useHistory());

    act(() => {
      result.current.replace('/games', state);
    });

    expect(navigate).toHaveBeenCalledWith('/games/', {
      state,
      replace: true
    });
  });

  it('navigates back', () => {
    const navigate = jest.fn();
    useNavigateMock.mockReturnValue(navigate);

    const { result } = renderHook(() => useHistory());

    act(() => {
      result.current.goBack();
    });

    expect(navigate).toHaveBeenCalledWith(-1);
  });
});
