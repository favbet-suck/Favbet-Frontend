import { renderHook } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { useUserSegmentsIncludes } from '@namespace/segments';
import { useUkrainePaymentRedirect } from './index';

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn().mockReturnValue({
    uaPaymentRedirect: {
      disabled: false,
      redirectUrl: '/welcome-to-ua',
      segments: ['ukraine-only'],
      excludedSegments: ['vip-cash']
    }
  })
}));

jest.mock('@namespace/segments', () => ({
  useUserSegmentsIncludes: jest.fn()
}));

describe('useUkrainePaymentRedirect', () => {
  const redirectUrl = '/welcome-to-ua';
  let userSegments = ['ukraine-only'];
  (useUserSegmentsIncludes as jest.Mock).mockReturnValue((segments: string[]) =>
    userSegments.includes(segments[0])
  );

  it('should return redirect url for user with matched segments', () => {
    const { result } = renderHook(() => useUkrainePaymentRedirect());

    const returnedUrl = result.current;

    expect(returnedUrl).toEqual(redirectUrl);
  });

  it('should return null for user with matched segments and matched excludedSegments', () => {
    userSegments = ['ukraine-only', 'vip-cash'];
    const { result } = renderHook(() => useUkrainePaymentRedirect());

    const returnedUrl = result.current;

    expect(returnedUrl).toBeNull();
  });

  it('should return null for user without any matched segments and excludedSegments', () => {
    userSegments = [];
    const { result } = renderHook(() => useUkrainePaymentRedirect());

    const returnedUrl = result.current;

    expect(returnedUrl).toBeNull();
  });

  it('should return null for any user in case of redirect disabled', () => {
    useOtherSettings.mockReturnValue({
      uaPaymentRedirect: {
        disabled: true,
        redirectUrl: '/welcome-to-ua',
        segments: ['ukraine-only'],
        excludedSegments: ['vip-cash']
      }
    });
    const { result } = renderHook(() => useUkrainePaymentRedirect());

    const returnedUrl = result.current;

    expect(returnedUrl).toBeNull();
  });
});
