import { renderHook } from '@testing-library/react';
import { useUserStore } from '@namespace/user/src/store';
import type { Document } from '@namespace/user/src/store/types';
import { DOCUMENT_STATUSES, DOCUMENT_TYPES } from '../constants';
import { useVerifyDocuments } from './useVerifyDocuments';

type DocumentWithTypeId = Document & { documentTypeId?: number };

jest.mock('@namespace/user/src/store', () => ({
  ...jest.requireActual('@namespace/user/src/store'),
  useAccountStatuses: jest.fn(),
  useMainDocument: jest.fn()
}));

const { useAccountStatuses, useMainDocument } = jest.requireMock(
  '@namespace/user/src/store'
);

describe('useVerifyDocuments', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    useUserStore.setState({
      documents: [],
      isDefaultRegisteredUser: false
    });
    useAccountStatuses.mockReturnValue({ isDocumentsUpload: false });
    useMainDocument.mockReturnValue({});
  });

  it('should return default values when no document', () => {
    useMainDocument.mockReturnValue({});

    const { result } = renderHook(() => useVerifyDocuments());

    expect(result.current.verified).toBe(false);
    expect(result.current.status).toBe('');
    expect(result.current.isEmptyDocument).toBe(true);
    expect(result.current.isIdCardVerified).toBe(false);
    expect(result.current.isDocumentsUpload).toBe(false);
    expect(result.current.document).toEqual({});
    expect(result.current.isDefaultRegisteredUser).toBe(false);
  });

  it('should return verified document status', () => {
    useMainDocument.mockReturnValue({
      verified: true,
      status: DOCUMENT_STATUSES.VERIFIED
    });

    const { result } = renderHook(() => useVerifyDocuments());

    expect(result.current.verified).toBe(true);
    expect(result.current.status).toBe(DOCUMENT_STATUSES.VERIFIED);
    expect(result.current.isEmptyDocument).toBe(false);
  });

  it('should return pending document status', () => {
    useMainDocument.mockReturnValue({
      verified: false,
      status: DOCUMENT_STATUSES.PENDING
    });

    const { result } = renderHook(() => useVerifyDocuments());

    expect(result.current.verified).toBe(false);
    expect(result.current.status).toBe(DOCUMENT_STATUSES.PENDING);
  });

  it('should check if idCard is verified', () => {
    useUserStore.setState({
      documents: [
        {
          documentTypeId: DOCUMENT_TYPES.IDCARD,
          status: DOCUMENT_STATUSES.VERIFIED
        } as DocumentWithTypeId,
        {
          documentTypeId: DOCUMENT_TYPES.PASSPORT,
          status: DOCUMENT_STATUSES.PENDING
        } as DocumentWithTypeId
      ],
      isDefaultRegisteredUser: false
    });

    const { result } = renderHook(() => useVerifyDocuments());

    expect(result.current.isIdCardVerified).toBe(true);
  });

  it('should return false when idCard is not verified', () => {
    useUserStore.setState({
      documents: [
        {
          documentTypeId: DOCUMENT_TYPES.IDCARD,
          status: DOCUMENT_STATUSES.PENDING
        } as DocumentWithTypeId
      ],
      isDefaultRegisteredUser: false
    });

    const { result } = renderHook(() => useVerifyDocuments());

    expect(result.current.isIdCardVerified).toBe(false);
  });

  it('should return false when idCard does not exist', () => {
    useUserStore.setState({
      documents: [
        {
          documentTypeId: DOCUMENT_TYPES.PASSPORT,
          status: DOCUMENT_STATUSES.VERIFIED
        } as DocumentWithTypeId
      ],
      isDefaultRegisteredUser: false
    });

    const { result } = renderHook(() => useVerifyDocuments());

    expect(result.current.isIdCardVerified).toBe(false);
  });

  it('should return false when documents array is empty', () => {
    useUserStore.setState({
      documents: [],
      isDefaultRegisteredUser: false
    });

    const { result } = renderHook(() => useVerifyDocuments());

    expect(result.current.isIdCardVerified).toBe(false);
  });

  it('should return isDocumentsUpload from useAccountStatuses', () => {
    useAccountStatuses.mockReturnValue({ isDocumentsUpload: true });

    const { result } = renderHook(() => useVerifyDocuments());

    expect(result.current.isDocumentsUpload).toBe(true);
  });

  it('should return isDefaultRegisteredUser from store', () => {
    useUserStore.setState({
      documents: [],
      isDefaultRegisteredUser: true
    });

    const { result } = renderHook(() => useVerifyDocuments());

    expect(result.current.isDefaultRegisteredUser).toBe(true);
  });

  it('should return the main document', () => {
    const mockDocument = {
      verified: true,
      status: DOCUMENT_STATUSES.VERIFIED,
      documentNumber: '123456'
    };
    useMainDocument.mockReturnValue(mockDocument);

    const { result } = renderHook(() => useVerifyDocuments());

    expect(result.current.document).toEqual(mockDocument);
  });

  it('should check isEmpty for document with fields', () => {
    useMainDocument.mockReturnValue({
      verified: false,
      status: DOCUMENT_STATUSES.NOT_VERIFIED,
      documentNumber: '123'
    });

    const { result } = renderHook(() => useVerifyDocuments());

    expect(result.current.isEmptyDocument).toBe(false);
  });

  it('should handle undefined documents', () => {
    useUserStore.setState({
      documents: undefined,
      isDefaultRegisteredUser: false
    });

    const { result } = renderHook(() => useVerifyDocuments());

    expect(result.current.isIdCardVerified).toBe(false);
  });

  it('should handle document with additional information status', () => {
    useMainDocument.mockReturnValue({
      verified: false,
      status: DOCUMENT_STATUSES.ADDITIONAL_INFORMATION
    });

    const { result } = renderHook(() => useVerifyDocuments());

    expect(result.current.verified).toBe(false);
    expect(result.current.status).toBe(
      DOCUMENT_STATUSES.ADDITIONAL_INFORMATION
    );
  });

  it('should memoize isIdCardVerified based on documents', () => {
    useUserStore.setState({
      documents: [
        {
          documentTypeId: DOCUMENT_TYPES.IDCARD,
          status: DOCUMENT_STATUSES.VERIFIED
        } as DocumentWithTypeId
      ],
      isDefaultRegisteredUser: false
    });

    const { result, rerender } = renderHook(() => useVerifyDocuments());

    expect(result.current.isIdCardVerified).toBe(true);

    rerender();

    expect(result.current.isIdCardVerified).toBe(true);

    useUserStore.setState({
      documents: [
        {
          documentTypeId: DOCUMENT_TYPES.IDCARD,
          status: DOCUMENT_STATUSES.PENDING
        } as DocumentWithTypeId
      ]
    });

    rerender();

    expect(result.current.isIdCardVerified).toBe(false);
  });
});
