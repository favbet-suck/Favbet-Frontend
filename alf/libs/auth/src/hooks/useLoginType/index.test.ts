import { act, renderHook } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { useAddSearchParams, useSearchParams } from '@namespace/router';
import { useLoginType } from './index';

jest.mock('@namespace/router', () => ({
  useAddSearchParams: jest.fn(),
  useSearchParams: jest.fn()
}));

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn()
}));

describe('useLoginType', () => {
  const mockAddSearchParams = jest.fn();
  const clearErrors = jest.fn();

  beforeEach(() => {
    (useAddSearchParams as jest.Mock).mockReturnValue(mockAddSearchParams);
  });

  it('sets default loginType to "email" if search param is missing', () => {
    (useSearchParams as jest.Mock).mockReturnValue({});
    (useOtherSettings as jest.Mock).mockReturnValue({
      loginWithPhoneNumber: { isEnabled: true }
    });

    const { result } = renderHook(() => useLoginType({ clearErrors }));

    expect(result.current.loginType).toEqual('email');
  });

  it('calls addSearchParams with "email" when default is used', () => {
    (useSearchParams as jest.Mock).mockReturnValue({});
    (useOtherSettings as jest.Mock).mockReturnValue({
      loginWithPhoneNumber: { isEnabled: true }
    });

    renderHook(() => useLoginType({ clearErrors }));

    expect(mockAddSearchParams).toHaveBeenCalledWith({ type: 'email' });
  });

  it('sets loginType to "email" if provided in siteSettings.defaultLoginType', () => {
    (useSearchParams as jest.Mock).mockReturnValue({});
    (useOtherSettings as jest.Mock).mockReturnValue({
      loginWithPhoneNumber: { isEnabled: true, defaultLoginType: 'email' }
    });

    const { result } = renderHook(() => useLoginType({ clearErrors }));

    expect(result.current.loginType).toEqual('email');
  });

  it('sets loginType to "email" if no value provided in siteSettings.defaultLoginType', () => {
    (useSearchParams as jest.Mock).mockReturnValue({});
    (useOtherSettings as jest.Mock).mockReturnValue({});

    const { result } = renderHook(() => useLoginType({ clearErrors }));

    expect(result.current.loginType).toEqual('email');
  });

  it('sets loginType to "email" if provided in search params', () => {
    (useSearchParams as jest.Mock).mockReturnValue({ type: 'email' });
    (useOtherSettings as jest.Mock).mockReturnValue({
      loginWithPhoneNumber: { isEnabled: true }
    });

    const { result } = renderHook(() => useLoginType({ clearErrors }));

    expect(result.current.loginType).toEqual('email');
  });

  it('sets loginType to "phone" if provided in search params and in siteSettings.defaultLoginType ', () => {
    (useSearchParams as jest.Mock).mockReturnValue({ type: 'phone' });
    (useOtherSettings as jest.Mock).mockReturnValue({
      loginWithPhoneNumber: { isEnabled: true, defaultLoginType: 'email' }
    });

    const { result } = renderHook(() => useLoginType({ clearErrors }));

    expect(result.current.loginType).toEqual('phone');
  });

  it('calls addSearchParams with "email" when email is used', () => {
    (useSearchParams as jest.Mock).mockReturnValue({ type: 'email' });
    (useOtherSettings as jest.Mock).mockReturnValue({
      loginWithPhoneNumber: { isEnabled: true }
    });

    renderHook(() => useLoginType({ clearErrors }));

    expect(mockAddSearchParams).toHaveBeenCalledWith({ type: 'email' });
  });

  it('does not call addSearchParams if phone login is disabled', () => {
    (useSearchParams as jest.Mock).mockReturnValue({ type: 'email' });
    (useOtherSettings as jest.Mock).mockReturnValue({
      loginWithPhoneNumber: { isEnabled: false }
    });

    renderHook(() => useLoginType({ clearErrors }));

    expect(mockAddSearchParams).not.toHaveBeenCalled();
  });

  it('updates loginType on onLoginTypeChange call', () => {
    (useSearchParams as jest.Mock).mockReturnValue({});
    (useOtherSettings as jest.Mock).mockReturnValue({
      loginWithPhoneNumber: { isEnabled: true }
    });

    const { result } = renderHook(() => useLoginType({ clearErrors }));
    act(() => {
      result.current.onLoginTypeChange('email')();
    });

    expect(result.current.loginType).toEqual('email');
  });

  it('calls clearErrors on loginType change', () => {
    (useSearchParams as jest.Mock).mockReturnValue({});
    (useOtherSettings as jest.Mock).mockReturnValue({
      loginWithPhoneNumber: { isEnabled: true }
    });

    const { result } = renderHook(() => useLoginType({ clearErrors }));
    act(() => {
      result.current.onLoginTypeChange('email')();
    });

    expect(clearErrors).toHaveBeenCalled();
  });

  it('calls addSearchParams on loginType change', () => {
    (useSearchParams as jest.Mock).mockReturnValue({});
    (useOtherSettings as jest.Mock).mockReturnValue({
      loginWithPhoneNumber: { isEnabled: true }
    });

    const { result } = renderHook(() => useLoginType({ clearErrors }));
    act(() => {
      result.current.onLoginTypeChange('email')();
    });

    expect(mockAddSearchParams).toHaveBeenCalledWith({ type: 'email' });
  });
});
