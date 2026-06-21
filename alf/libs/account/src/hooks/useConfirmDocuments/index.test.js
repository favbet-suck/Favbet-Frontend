import { renderHook } from '@testing-library/react';
import { useGeneralRoutes } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { getDocVerificationFormUrl } from '@namespace/user';
import { useDocumentsStatus, useUserStore } from '@namespace/user/src/store';
import {
  BANK_ID_DOC_TYPE_ID,
  KYCAID_SERVICE_ID,
  useConfirmDocuments
} from './index';

jest.mock('@namespace/i18n');
jest.mock('@namespace/cms');
jest.mock('@namespace/notifications');

jest.mock('@namespace/user', () => ({
  getVerificationOptions: jest.fn(),
  getDocVerificationFormUrl: jest.fn(),
  confirmDocuments: jest.fn()
}));

jest.mock('@namespace/user/src/store', () => ({
  ...jest.requireActual('@namespace/user/src/store'),
  useDocumentsStatus: jest.fn()
}));

describe('useConfirmDocuments', () => {
  const mockLanguage = 'en';
  const mockDocument = {
    documentNumber: 1,
    documentTypeId: 2,
    citizenship: 'UA',
    documentCountry: 'Ukraine'
  };
  const mockCountryId = 38;
  const mockEmail = 'test@bet.tech';
  const mockOrigin = 'https://favbet.com';
  const mockVerificationDocumentsSuccess = '/mock-success-url';
  const mockVerificationDocumentsFailure = '/mock-failure-url';
  const errorNotification = jest.fn();

  beforeEach(() => {
    useI18n.mockReturnValue({
      t: jest.fn((msg) => msg),
      language: mockLanguage
    });

    useDocumentsStatus.mockImplementation(() => ({
      countryId: mockCountryId,
      document: {
        documentNumber: mockDocument.documentNumber,
        documentTypeId: mockDocument.documentTypeId,
        citizenship: mockDocument.citizenship,
        documentCountry: mockDocument.documentCountry
      }
    }));

    useUserStore.setState({ email: mockEmail });

    useGeneralRoutes.mockImplementation(() => ({
      verificationDocumentsSuccess: mockVerificationDocumentsSuccess,
      verificationDocumentsFailure: mockVerificationDocumentsFailure
    }));

    useNotifications.mockImplementation(() => ({
      errorNotification
    }));

    jest.spyOn(window, 'location', 'get').mockReturnValue({
      origin: mockOrigin
    });
  });

  it('fetchFormUrl should call getDocVerificationFormUrl with correct arguments', async () => {
    getDocVerificationFormUrl.mockResolvedValue({
      status: 'ok',
      response: {
        redirect_link: 'test.com'
      }
    });
    const { result } = renderHook(() => useConfirmDocuments());
    const { fetchFormUrl } = result.current;

    await fetchFormUrl();

    const expected = {
      language: mockLanguage,
      documentNumber: mockDocument.documentNumber,
      documentTypeId: mockDocument.documentTypeId,
      country: mockDocument.documentCountry,
      serviceId: KYCAID_SERVICE_ID,
      email: mockEmail,
      countryId: mockCountryId,
      urlFailure: `${mockOrigin}${mockVerificationDocumentsFailure}`,
      urlSuccess: `${mockOrigin}${mockVerificationDocumentsSuccess}`
    };

    expect(getDocVerificationFormUrl).toHaveBeenCalledWith(expected);
  });

  it('fetchFormUrl should show error notification if getDocVerificationFormUrl request was failed', async () => {
    const mockError = new Error('error');
    getDocVerificationFormUrl.mockRejectedValue(mockError);

    const { result } = renderHook(() => useConfirmDocuments());
    const { fetchFormUrl } = result.current;

    await fetchFormUrl();

    expect(errorNotification).toHaveBeenCalledTimes(1);
  });

  it('fetchBankIDFormUrl should call getDocVerificationFormUrl with BANK_ID_DOC_TYPE_ID when hasDocumentTypeId is true', async () => {
    getDocVerificationFormUrl.mockResolvedValue({
      status: 'ok',
      response: {
        redirect_link: 'test-bankid.com'
      }
    });

    const { result } = renderHook(() => useConfirmDocuments());
    const { fetchBankIDFormUrl } = result.current;

    await fetchBankIDFormUrl({ hasDocumentTypeId: true });

    expect(getDocVerificationFormUrl).toHaveBeenCalledWith(
      expect.objectContaining({ documentTypeId: BANK_ID_DOC_TYPE_ID })
    );
  });

  it('fetchBankIDFormUrl should call getDocVerificationFormUrl with BANK_ID_DOC_TYPE_ID when getDocVerificationFormUrl doesnt has arguments', async () => {
    getDocVerificationFormUrl.mockResolvedValue({
      status: 'ok',
      response: {
        redirect_link: 'test-bankid.com'
      }
    });

    const { result } = renderHook(() => useConfirmDocuments());
    const { fetchBankIDFormUrl } = result.current;

    await fetchBankIDFormUrl();

    expect(getDocVerificationFormUrl).toHaveBeenCalledWith(
      expect.objectContaining({ documentTypeId: BANK_ID_DOC_TYPE_ID })
    );
  });

  it('fetchBankIDFormUrl should call getDocVerificationFormUrl without documentTypeId when hasDocumentTypeId is false', async () => {
    getDocVerificationFormUrl.mockResolvedValue({
      status: 'ok',
      response: {
        redirect_link: 'test-bankid.com'
      }
    });

    const { result } = renderHook(() => useConfirmDocuments());
    const { fetchBankIDFormUrl } = result.current;

    await fetchBankIDFormUrl({ hasDocumentTypeId: false });

    expect(getDocVerificationFormUrl).toHaveBeenCalledWith(
      expect.not.objectContaining({ documentTypeId: expect.anything() })
    );
  });
});
