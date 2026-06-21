import { act, renderHook } from '@testing-library/react';
import { useConfirmDocuments } from '@namespace/account';
import { useGeneralRoutes } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useNavigate } from '@namespace/router';
import { useConfirmDocumentsRedirectUrl } from '../../hooks/useConfirmDocumentsRedirectUrl';
import { useVerificationForm } from './useVerificationForm';

jest.mock('@namespace/router', () => ({
  useNavigate: jest.fn()
}));

jest.mock('@namespace/analytics', () => ({
  ...jest.requireActual('@namespace/analytics'),
  useLogAmplitude: jest.fn(() => jest.fn())
}));

jest.mock('@namespace/device', () => ({
  useDeviceStore: jest.fn()
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn(),
  useOtherSettings: jest.fn(() => ({}))
}));

jest.mock('@namespace/account', () => ({
  useConfirmDocuments: jest.fn()
}));

jest.mock('../../hooks/useConfirmDocumentsRedirectUrl', () => ({
  useConfirmDocumentsRedirectUrl: jest.fn()
}));

jest.mock('@namespace/common', () => ({
  useUserSettings: jest.fn(() => ({}))
}));

jest.mock('@namespace/analytics', () => ({
  LOG_ACTIONS: {},
  logAction: jest.fn(),
  useLogAmplitude: jest.fn().mockReturnValue(jest.fn())
}));

describe('useVerificationForm', () => {
  const mockNavigate = jest.fn();
  const mockFetchBankIDFormUrl = jest.fn();
  const mockFetchDiiaFormUrl = jest.fn();
  const mockFetchVideoVerificationUrl = jest.fn();
  const mockFetchPhotoVerificationUrl = jest.fn();

  beforeEach(() => {
    useNavigate.mockReturnValue(mockNavigate);
    useDeviceStore.mockReturnValue({ isDesktop: true });
    useGeneralRoutes.mockReturnValue({ diiaVerification: 'diia-verification' });
    useConfirmDocumentsRedirectUrl.mockReturnValue({
      urlSuccess: '',
      urlFailure: ''
    });
    useConfirmDocuments.mockReturnValue({
      isFetching: false,
      verificationOption: ['diia'],
      fetchBankIDFormUrl: mockFetchBankIDFormUrl,
      fetchDiiaFormUrl: mockFetchDiiaFormUrl,
      fetchMakeVideoFormUrl: mockFetchVideoVerificationUrl,
      fetchMakePhotoFormUrl: mockFetchPhotoVerificationUrl
    });
  });

  it('should call fetchBankIDFormUrl on bank_id submit', async () => {
    const { result } = renderHook(() => useVerificationForm());

    mockFetchBankIDFormUrl.mockResolvedValueOnce('http://test.com');
    await act(async () => {
      await result.current.onSubmit({ method: 'bank_id' });
    });

    expect(mockFetchBankIDFormUrl).toHaveBeenCalled();
  });

  it('should call fetchMakePhotoFormUrl on make_photo submit', async () => {
    const { result } = renderHook(() => useVerificationForm());

    mockFetchPhotoVerificationUrl.mockResolvedValueOnce('http://test.com');

    await act(async () => {
      await result.current.onSubmit({ method: 'make_photo' });
    });

    expect(mockFetchPhotoVerificationUrl).toHaveBeenCalled();
  });

  it('should call fetchMakeVideoFormUrl on make_video submit', async () => {
    const { result } = renderHook(() => useVerificationForm());

    mockFetchVideoVerificationUrl.mockResolvedValueOnce('http://test.com');

    await act(async () => {
      await result.current.onSubmit({ method: 'video' });
    });

    expect(mockFetchVideoVerificationUrl).toHaveBeenCalled();
  });

  it('should call fetchDiiaFormUrl on diia submit', async () => {
    const { result } = renderHook(() => useVerificationForm());

    mockFetchDiiaFormUrl.mockResolvedValueOnce('http://test.com');
    await act(async () => {
      await result.current.onSubmit({ method: 'diia' });
    });

    expect(mockFetchDiiaFormUrl).toHaveBeenCalled();
  });
});
