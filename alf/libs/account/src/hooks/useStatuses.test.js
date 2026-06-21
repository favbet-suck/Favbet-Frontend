import { renderHook } from '@testing-library/react';
import { useUserStore } from '@namespace/user/src/store';
import { DOCUMENT_STATUSES } from '../constants';
import { useStatuses } from './useStatuses';

describe('useStatuses', () => {
  it('isNotVerified should equal to true if isPassportInVerification === false and isAdditionalInformationRequired === false, and isPassportVerifiedByRisk === false', () => {
    useUserStore.setState({
      accountStatuses: {
        isPassportInVerification: false,
        isAdditionalInformationRequired: false,
        isPassportVerifiedByRisk: false
      },
      userOptions: { uploadAdditionalInfoDocTypes: [] }
    });

    const { result } = renderHook(() => useStatuses());

    expect(result.current.isNotVerified).toEqual(true);
  });

  it('should return NOT_VERIFIED when no verifications are in progress', () => {
    useUserStore.setState({
      accountStatuses: {},
      userOptions: { uploadAdditionalInfoDocTypes: [] }
    });

    const { result } = renderHook(() => useStatuses());

    expect(result.current.documentStatusFormatStatus).toEqual(
      DOCUMENT_STATUSES.NOT_VERIFIED
    );
  });

  it('should return VERIFIED when isPassportVerifiedByRisk is true', () => {
    useUserStore.setState({
      accountStatuses: { isPassportVerifiedByRisk: true },
      userOptions: { uploadAdditionalInfoDocTypes: [] }
    });

    const { result } = renderHook(() => useStatuses());

    expect(result.current.documentStatusFormatStatus).toEqual(
      DOCUMENT_STATUSES.VERIFIED
    );
  });

  it('should return PENDING when isPassportInVerification is true', () => {
    useUserStore.setState({
      accountStatuses: { isPassportInVerification: true },
      userOptions: { uploadAdditionalInfoDocTypes: [] }
    });

    const { result } = renderHook(() => useStatuses());

    expect(result.current.documentStatusFormatStatus).toEqual(
      DOCUMENT_STATUSES.PENDING
    );
  });

  it('should return ADDITIONAL_INFORMATION when isAdditionalInformationRequired is true', () => {
    useUserStore.setState({
      accountStatuses: {
        isAdditionalInformationRequired: true
      },
      userOptions: { uploadAdditionalInfoDocTypes: [] }
    });

    const { result } = renderHook(() => useStatuses());

    expect(result.current.documentStatusFormatStatus).toEqual(
      DOCUMENT_STATUSES.ADDITIONAL_INFORMATION
    );
  });
});
