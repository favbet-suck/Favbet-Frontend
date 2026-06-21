import { renderHook } from '@testing-library/react';
import { DOCUMENT_STATUSES, useVerifyDocuments } from '@namespace/account';
import { useUserStore } from '@namespace/user/src/store';
import { useVerifyUrl } from './index';

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn().mockReturnValue({
    verificationDocuments: '/verificationDocuments',
    profileDocuments: '/profileDocuments',
    profilePage: '/profilePage',
    loadDocumentsSuccess: '/loadDocumentsSuccess'
  })
}));

jest.mock('@namespace/account', () => ({
  useVerifyDocuments: jest.fn(),
  DOCUMENT_STATUSES: {
    PENDING: 'PENDING',
    ADDITIONAL_INFORMATION: 'ADDITIONAL_INFORMATION'
  }
}));

const successUrl = 'success_url';

describe('useVerifyUrl', () => {
  beforeEach(() => {
    useUserStore.setState({ isDefaultRegisteredUser: false });
  });

  it('callback should return successUrl in case of verified user', async () => {
    const verifyDocumentsSettings = {
      verified: true
    };
    (useVerifyDocuments as jest.Mock).mockImplementationOnce(
      () => verifyDocumentsSettings
    );

    const { result } = renderHook(() => useVerifyUrl());

    const callback = result.current;
    const value = callback(successUrl);

    expect(value).toEqual(successUrl);
  });

  it('callback should return profilePage url in case of defaultRegistrated user', async () => {
    const verifyDocumentsSettings = {
      verified: false
    };
    (useVerifyDocuments as jest.Mock).mockImplementationOnce(
      () => verifyDocumentsSettings
    );
    useUserStore.setState({ isDefaultRegisteredUser: true });

    const { result } = renderHook(() => useVerifyUrl());

    const callback = result.current;
    const value = callback();

    expect(value).toEqual('/profilePage');
  });

  it('callback should return profileDocuments url in case of needed additional information', async () => {
    const verifyDocumentsSettings = {
      verified: false,
      isEmptyDocument: false,
      status: DOCUMENT_STATUSES.ADDITIONAL_INFORMATION
    };
    (useVerifyDocuments as jest.Mock).mockImplementationOnce(
      () => verifyDocumentsSettings
    );

    const { result } = renderHook(() => useVerifyUrl());

    const callback = result.current;
    const value = callback();

    expect(value).toEqual('/profileDocuments');
  });

  it('callback should return profileDocuments url in case of documents are in pending status', async () => {
    const verifyDocumentsSettings = {
      verified: false,
      isEmptyDocument: false,
      status: DOCUMENT_STATUSES.PENDING
    };
    (useVerifyDocuments as jest.Mock).mockImplementationOnce(
      () => verifyDocumentsSettings
    );

    const { result } = renderHook(() => useVerifyUrl());

    const callback = result.current;
    const value = callback();

    expect(value).toEqual('/profileDocuments');
  });

  it('callback should return loadDocumentsSuccess url in case of documents have been uploaded', async () => {
    const verifyDocumentsSettings = {
      isDocumentsUpload: true
    };
    (useVerifyDocuments as jest.Mock).mockImplementationOnce(
      () => verifyDocumentsSettings
    );

    const { result } = renderHook(() => useVerifyUrl());

    const callback = result.current;
    const value = callback();

    expect(value).toEqual('/loadDocumentsSuccess');
  });

  it('callback should return verificationDocuments url in case of documents are in verification status', async () => {
    const verifyDocumentsSettings = {};
    (useVerifyDocuments as jest.Mock).mockImplementationOnce(
      () => verifyDocumentsSettings
    );

    const { result } = renderHook(() => useVerifyUrl());

    const callback = result.current;
    const value = callback();

    expect(value).toEqual('/verificationDocuments');
  });
});
