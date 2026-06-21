import { renderHook } from '@testing-library/react';
import { useStatuses } from '@namespace/account';
import { useGeneralRoutes } from '@namespace/cms';
import { urlWithParams } from '@namespace/helpers';
import { useNavigate, useSearchParams } from '@namespace/router';
import { useConfirmDocumentsRedirect } from './index';

jest.mock('@namespace/account', () => ({
  useStatuses: jest.fn()
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn()
}));

jest.mock('@namespace/router', () => ({
  useNavigate: jest.fn(),
  useSearchParams: jest.fn()
}));

jest.mock('@namespace/helpers', () => ({
  urlWithParams: jest.fn()
}));

describe('useConfirmDocumentsRedirect', () => {
  const mockNavigate = jest.fn();
  const mockDepositRoute = 'personal-office/balance/deposit';
  const mockProfileDocumentsPage = '/personal-office/profile/documents';

  beforeEach(() => {
    useNavigate.mockReturnValue(mockNavigate);
    useSearchParams.mockReturnValue({ isRedirectedFromKycaid: true });
    useGeneralRoutes.mockReturnValue({
      deposit: mockDepositRoute,
      profileDocuments: mockProfileDocumentsPage
    });
  });

  it('should redirect to the deposit page if isRedirectedFromKycaid is true and isPassportVerifiedByRisk is true', () => {
    useStatuses.mockReturnValue({
      isPassportVerifiedByRisk: true,
      isPassportInVerification: false,
      isAdditionalInformationRequired: false,
      isNotVerified: false
    });

    renderHook(() => useConfirmDocumentsRedirect());

    expect(mockNavigate).toHaveBeenCalledWith(mockDepositRoute);
  });

  it('should not redirect to the deposit page if isRedirectedFromKycaid serch param is not exists and isPassportVerifiedByRisk is true', () => {
    useSearchParams.mockReturnValue({});

    useStatuses.mockReturnValue({
      isPassportVerifiedByRisk: true,
      isPassportInVerification: false,
      isAdditionalInformationRequired: false,
      isNotVerified: false
    });

    renderHook(() => useConfirmDocumentsRedirect());

    expect(mockNavigate).not.toHaveBeenCalled();
  });

  it('should redirect to the profileDocuments page if isRedirectedFromKycaid is true and isPassportInVerification is true', () => {
    useStatuses.mockReturnValue({
      isPassportVerifiedByRisk: false,
      isPassportInVerification: true,
      isAdditionalInformationRequired: false,
      isNotVerified: false
    });

    renderHook(() => useConfirmDocumentsRedirect());

    expect(mockNavigate).toHaveBeenCalledWith(mockProfileDocumentsPage);
  });

  it('should not redirect to the profileDocuments page if isRedirectedFromKycaid serch param is not exists and isPassportInVerification is true', () => {
    useSearchParams.mockReturnValue({});

    useStatuses.mockReturnValue({
      isPassportVerifiedByRisk: false,
      isPassportInVerification: true,
      isAdditionalInformationRequired: false,
      isNotVerified: false
    });

    renderHook(() => useConfirmDocumentsRedirect());

    expect(mockNavigate).not.toHaveBeenCalled();
  });

  it('should redirect to the profileDocuments page if isRedirectedFromKycaid is true and isAdditionalInformationRequired is true', () => {
    useStatuses.mockReturnValue({
      isPassportVerifiedByRisk: false,
      isPassportInVerification: false,
      isAdditionalInformationRequired: true,
      isNotVerified: false
    });

    renderHook(() => useConfirmDocumentsRedirect());

    expect(mockNavigate).toHaveBeenCalledWith(mockProfileDocumentsPage);
  });

  it('should not redirect to the profileDocuments page if isRedirectedFromKycaid serch param is not exists and isAdditionalInformationRequired is true', () => {
    useSearchParams.mockReturnValue({});

    useStatuses.mockReturnValue({
      isPassportVerifiedByRisk: false,
      isPassportInVerification: false,
      isAdditionalInformationRequired: true,
      isNotVerified: false
    });

    renderHook(() => useConfirmDocumentsRedirect());

    expect(mockNavigate).not.toHaveBeenCalled();
  });

  it('should redirect to the profileDocuments page if isRedirectedFromKycaid is true and isNotVerified is true', () => {
    useStatuses.mockReturnValue({
      isPassportVerifiedByRisk: false,
      isPassportInVerification: false,
      isAdditionalInformationRequired: false,
      isNotVerified: true
    });

    renderHook(() => useConfirmDocumentsRedirect());

    expect(mockNavigate).toHaveBeenCalledWith(mockProfileDocumentsPage);
  });

  it('should not redirect to the profileDocuments page if isRedirectedFromKycaid serch param is not exists and isNotVerified is true', () => {
    useSearchParams.mockReturnValue({});

    useStatuses.mockReturnValue({
      isPassportVerifiedByRisk: false,
      isPassportInVerification: false,
      isAdditionalInformationRequired: false,
      isNotVerified: true
    });

    renderHook(() => useConfirmDocumentsRedirect());

    expect(mockNavigate).not.toHaveBeenCalled();
  });

  it('should return urlSuccess with query params', () => {
    const urlSuccess =
      'http://favbet.hr/en/personal-office/profile/documents/?isRedirectedFromKycaid=true';

    urlWithParams.mockReturnValue(urlSuccess);

    const { result } = renderHook(() => useConfirmDocumentsRedirect());

    expect(result.current.urlSuccess).toEqual(urlSuccess);
  });
});
