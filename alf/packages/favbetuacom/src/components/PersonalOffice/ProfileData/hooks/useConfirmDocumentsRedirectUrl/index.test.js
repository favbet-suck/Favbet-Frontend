import { renderHook } from '@testing-library/react';
import { useConfirmDocumentsRedirectUrl } from './index';

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn().mockReturnValue({
    profilePage: '/profile',
    verificationDocumentsFailure: '/failure'
  }),
  useOtherSettings: jest.fn()
}));

describe('useConfirmDocumentsRedirectUrl', () => {
  const origin = 'http://test.com';

  beforeAll(() => {
    delete window.location;
    window.location = { origin };
  });

  it('should return correct urlSuccess', () => {
    const { result } = renderHook(() => useConfirmDocumentsRedirectUrl());

    expect(result.current.urlSuccess).toEqual(
      'http://test.com/profile?isRedirectedAfterVerification=true'
    );
  });

  it('should return correct urlFailure', () => {
    const { result } = renderHook(() => useConfirmDocumentsRedirectUrl());

    expect(result.current.urlFailure).toEqual('http://test.com/failure');
  });
});
