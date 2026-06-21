import { renderHook } from '@testing-library/react';
import { useStatuses } from '@namespace/account';
import { useAmplitude } from '@namespace/analytics';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { parseBTagParam } from '@namespace/user';
import { useUserStore } from '@namespace/user/src/store';
import type { UserState } from '@namespace/user/src/store/types';
import { useAmplitudeInit } from './index';

jest.mock('@namespace/account', () => ({
  useStatuses: jest.fn()
}));

jest.mock('@namespace/analytics', () => ({
  useAmplitude: jest.fn()
}));

jest.mock('@namespace/device', () => ({
  useDeviceStore: jest.fn(() => ({ isMobile: false }))
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({ f: {} })
}));

jest.mock('@namespace/user', () => ({
  parseBTagParam: jest.fn()
}));

const useDeviceStoreMocked = useDeviceStore as unknown as jest.Mock;
const useStatusesMocked = useStatuses as jest.Mock;

describe('useAmplitudeInit', () => {
  beforeEach(() => {
    jest.clearAllMocks();

    useUserStore.setState({} as UserState);

    useStatusesMocked.mockReturnValue({ isNotVerified: false });
    useDeviceStoreMocked.mockReturnValue({ isMobile: true });

    (useI18n as jest.Mock).mockReturnValue({ f: {} });

    (parseBTagParam as jest.Mock).mockReturnValue({
      trackerId: '',
      creativeId: '',
      zoneId: '',
      affiliateId: ''
    });
  });

  it('calls useAmplitude with correct args', () => {
    const f = {};
    (useI18n as jest.Mock).mockReturnValue({ f });

    useUserStore.setState({
      title: 'mr',
      vipStatus: 'vip',
      dateOfBirth: '2000-01-01',
      id: 123,
      bTag: 'btag'
    } as unknown as UserState);

    useDeviceStoreMocked.mockReturnValue({ isMobile: true });
    useStatusesMocked.mockReturnValue({ isNotVerified: true });

    renderHook(() => useAmplitudeInit());

    expect(useAmplitude).toHaveBeenCalledTimes(1);

    const [userData, isNotVerified, fArg, isMobile, parseFn] = (
      useAmplitude as jest.Mock
    ).mock.calls[0];

    expect(userData).toEqual(
      expect.objectContaining({
        title: 'mr',
        vipStatus: 'vip',
        dateOfBirth: '2000-01-01',
        id: 123,
        bTag: 'btag'
      })
    );
    expect(isNotVerified).toBe(true);
    expect(fArg).toBe(f);
    expect(isMobile).toBe(true);
    expect(parseFn).toBe(parseBTagParam);
  });
});
