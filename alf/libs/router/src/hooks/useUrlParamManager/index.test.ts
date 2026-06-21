import { useLocation, useNavigate, useSearchParams } from 'react-router';
import { renderHook } from '@testing-library/react';
import { useUrlParamManager } from './index';

jest.mock('react-router', () => ({
  useLocation: jest.fn(),
  useNavigate: jest.fn(),
  useSearchParams: jest.fn()
}));

const useLocationMock = useLocation as jest.Mock;
const useNavigateMock = useNavigate as jest.Mock;
const useSearchParamsMock = useSearchParams as jest.Mock;

const baseLocation = {
  pathname: '/games',
  search: '',
  hash: '',
  state: null,
  key: 'key'
};

describe('useUrlParamManager', () => {
  beforeEach(() => {
    useSearchParamsMock.mockReturnValue([new URLSearchParams(''), jest.fn()]);
    useLocationMock.mockReturnValue(baseLocation);
    useNavigateMock.mockReturnValue(jest.fn());
  });

  it('reads query params by default and can return the key', () => {
    useSearchParamsMock.mockReturnValue([
      new URLSearchParams('playMode=demo'),
      jest.fn()
    ]);

    const { result } = renderHook(() => useUrlParamManager());

    expect(result.current.getParam('playMode')).toBe('demo');
    expect(result.current.getParam('playMode', 'auto', true)).toBe('playMode');
  });

  it('reads hash params when query is missing', () => {
    useLocationMock.mockReturnValue({
      ...baseLocation,
      hash: '#playMode=demo'
    });

    const { result } = renderHook(() => useUrlParamManager());

    expect(result.current.getParam('playMode')).toBe('demo');
  });

  it('sets query params when target is query', () => {
    const setSearchParams = jest.fn();
    useSearchParamsMock.mockReturnValue([
      new URLSearchParams(''),
      setSearchParams
    ]);

    const { result } = renderHook(() => useUrlParamManager());

    result.current.setParam('playMode', 'demo', 'query', false);

    expect(setSearchParams).toHaveBeenCalledWith(
      new URLSearchParams('playMode=demo'),
      { replace: false }
    );
  });

  it('uses default target and replaceHistory for query updates', () => {
    const setSearchParams = jest.fn();
    useSearchParamsMock.mockReturnValue([
      new URLSearchParams('playMode=demo'),
      setSearchParams
    ]);

    const { result } = renderHook(() => useUrlParamManager());

    result.current.setParam('playMode', 'real');
    result.current.deleteParam('playMode');

    expect(setSearchParams).toHaveBeenNthCalledWith(
      1,
      new URLSearchParams('playMode=real'),
      { replace: true }
    );
    expect(setSearchParams).toHaveBeenNthCalledWith(
      2,
      new URLSearchParams(''),
      { replace: true }
    );
  });

  it('sets hash params and navigates when target is hash', () => {
    const navigate = jest.fn();
    useNavigateMock.mockReturnValue(navigate);
    useLocationMock.mockReturnValue({
      ...baseLocation,
      search: '?a=1',
      hash: '#x=1'
    });

    const { result } = renderHook(() => useUrlParamManager());

    result.current.setParam('playMode', 'demo', 'hash');

    expect(navigate).toHaveBeenCalledWith(
      {
        pathname: '/games',
        search: '?a=1',
        hash: '#x=1&playMode=demo'
      },
      { replace: true }
    );
  });

  it('returns null when hash is undefined and target is hash', () => {
    useLocationMock.mockReturnValue({
      ...baseLocation,
      hash: undefined
    });

    const { result } = renderHook(() => useUrlParamManager());

    expect(result.current.getParam('playMode', 'hash')).toBeNull();
  });

  it('deletes hash params and clears hash when empty', () => {
    const navigate = jest.fn();
    useNavigateMock.mockReturnValue(navigate);
    useLocationMock.mockReturnValue({
      ...baseLocation,
      hash: '#playMode=demo'
    });

    const { result } = renderHook(() => useUrlParamManager());

    result.current.deleteParam('playMode', 'hash');

    expect(navigate).toHaveBeenCalledWith(
      {
        pathname: '/games',
        search: '',
        hash: ''
      },
      { replace: true }
    );
  });

  it('detects existing target based on current params and exposes pathname', () => {
    useSearchParamsMock.mockReturnValue([
      new URLSearchParams('playMode=demo'),
      jest.fn()
    ]);
    useLocationMock.mockReturnValue({
      ...baseLocation,
      hash: '#real=1'
    });

    const { result } = renderHook(() => useUrlParamManager());

    expect(result.current.detectExistingTarget('playMode')).toBe('query');
    expect(result.current.detectExistingTarget('real')).toBe('hash');
    expect(result.current.detectExistingTarget('missing')).toBe('query');
  });
});
