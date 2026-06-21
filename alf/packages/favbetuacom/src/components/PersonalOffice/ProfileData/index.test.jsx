import { render } from '@testing-library/react';
import ProfileData from './index';

let mockUseStatuses;
jest.mock('@namespace/account', () => {
  mockUseStatuses = jest.fn();

  return {
    PersonalOfficeUserName: jest
      .fn()
      .mockImplementation(() => <div>PersonalOfficeUserName</div>),
    PersonalOfficeWrapper: jest
      .fn()
      .mockImplementation(() => <div>PersonalOfficeWrapper</div>),
    useStatuses: mockUseStatuses,
    DOCUMENT_STATUSES: {
      VERIFIED: 'VERIFIED'
    }
  };
});

jest.mock('@namespace/auth', () => ({
  Support: jest.fn().mockImplementation(() => <div>Support</div>)
}));

let mockUseOtherSettings;
jest.mock('@namespace/cms', () => {
  mockUseOtherSettings = jest.fn();
  return {
    useGeneralRoutes: jest.fn().mockImplementation(() => ({
      fundsBonusList: '/bonuses',
      mandatoryLimit: '/mandatory-limit',
      deposit: '/deposit'
    })),
    useOtherSettings: mockUseOtherSettings
  };
});

jest.mock('@namespace/user', () => ({
  isRepeatedVerificationRequired: jest.fn()
}));

jest.mock('./PersonalData', () =>
  jest.fn().mockImplementation(() => <div>PersonalData</div>)
);

jest.mock('./VerificationForm', () => ({
  VerificationForm: jest
    .fn()
    .mockImplementation(() => <div>VerificationForm</div>)
}));

jest.mock('./VerificationStatusContainer', () =>
  jest.fn().mockImplementation(() => <div>VerificationStatusContainer</div>)
);

let mockSuccessNotification;
jest.mock('@namespace/notifications', () => {
  mockSuccessNotification = jest.fn();

  return {
    useNotifications: jest.fn().mockReturnValue({
      successNotification: mockSuccessNotification
    })
  };
});

let mockClearSearchParams;
let mockReplace;
let mockUseSearchParams;
jest.mock('@namespace/router', () => {
  mockClearSearchParams = jest.fn();
  mockReplace = jest.fn();
  mockUseSearchParams = jest.fn();

  return {
    clearSearchParams: mockClearSearchParams,
    useHistory: jest.fn().mockImplementation(() => ({
      replace: mockReplace
    })),
    useSearchParams: mockUseSearchParams
  };
});

describe('ProfileData', () => {
  beforeEach(() => {
    mockUseOtherSettings.mockReturnValue({
      registration: {
        navigateBalanceOnCompletion: true
      }
    });

    mockUseSearchParams.mockReturnValue({
      isRedirectedAfterVerification: false
    });

    mockUseStatuses.mockReturnValue({
      isNotVerified: true,
      isPassportVerifiedByRisk: false,
      repeatedVerificationRequired: false,
      isNeedSetupLimits: false
    });
  });

  describe('if isRedirectedAfterVerification is true', () => {
    beforeEach(() => {
      mockUseSearchParams.mockReturnValue({
        isRedirectedAfterVerification: true
      });
    });

    it('should redirect to mandatoryLimit page if isNeedSetupLimits is true', () => {
      mockUseStatuses.mockReturnValue({
        isNotVerified: true,
        isPassportVerifiedByRisk: false,
        repeatedVerificationRequired: false,
        isNeedSetupLimits: true
      });

      render(<ProfileData />);

      expect(mockReplace).toHaveBeenCalledWith('/mandatory-limit');
    });

    it('should call successNotification with correct message if isNeedSetupLimits is true', () => {
      mockUseStatuses.mockReturnValue({
        isNotVerified: true,
        isPassportVerifiedByRisk: false,
        repeatedVerificationRequired: false,
        isNeedSetupLimits: true
      });

      render(<ProfileData />);

      expect(mockSuccessNotification).toHaveBeenCalledWith(
        'web.verification.success.toast.inlimits'
      );
    });

    it('should redirect to bonuses page if isNeedSetupLimits is false, isPassportVerifiedByRisk is true and navigateBalanceOnCompletion is true', () => {
      mockUseStatuses.mockReturnValue({
        isNotVerified: true,
        isPassportVerifiedByRisk: true,
        repeatedVerificationRequired: false,
        isNeedSetupLimits: false
      });

      mockUseOtherSettings.mockReturnValue({
        registration: {
          navigateBalanceOnCompletion: true
        }
      });

      render(<ProfileData />);

      expect(mockReplace).toHaveBeenCalledWith('/bonuses');
    });

    it('should call successNotification with correct message if isNeedSetupLimits is false, isPassportVerifiedByRisk is true and navigateBalanceOnCompletion is true', () => {
      mockUseStatuses.mockReturnValue({
        isNotVerified: true,
        isPassportVerifiedByRisk: true,
        repeatedVerificationRequired: false,
        isNeedSetupLimits: false
      });

      mockUseOtherSettings.mockReturnValue({
        registration: {
          navigateBalanceOnCompletion: true
        }
      });

      render(<ProfileData />);

      expect(mockSuccessNotification).toHaveBeenCalledWith(
        'web.verification.success.toast.approved.inbonuses'
      );
    });

    it('should redirect to deposit page if isNeedSetupLimits is false, isPassportVerifiedByRisk is true and navigateBalanceOnCompletion is false', () => {
      mockUseStatuses.mockReturnValue({
        isNotVerified: true,
        isPassportVerifiedByRisk: true,
        repeatedVerificationRequired: false,
        isNeedSetupLimits: false
      });

      mockUseOtherSettings.mockReturnValue({
        registration: {
          navigateBalanceOnCompletion: false
        }
      });

      render(<ProfileData />);

      expect(mockReplace).toHaveBeenCalledWith('/deposit');
    });

    it('should call successNotification with correct message if isNeedSetupLimits is false, isPassportVerifiedByRisk is true and navigateBalanceOnCompletion is false', () => {
      mockUseStatuses.mockReturnValue({
        isNotVerified: true,
        isPassportVerifiedByRisk: true,
        repeatedVerificationRequired: false,
        isNeedSetupLimits: false
      });

      mockUseOtherSettings.mockReturnValue({
        registration: {
          navigateBalanceOnCompletion: false
        }
      });

      render(<ProfileData />);

      expect(mockSuccessNotification).toHaveBeenCalledWith(
        'web.verification.success.toast.approved.indeposit'
      );
    });

    it('should call clearSearchParams if isNeedSetupLimits is false, isPassportVerifiedByRisk is false', () => {
      mockUseStatuses.mockReturnValue({
        isNotVerified: true,
        isPassportVerifiedByRisk: false,
        repeatedVerificationRequired: false,
        isNeedSetupLimits: false
      });

      render(<ProfileData />);

      expect(mockClearSearchParams).toHaveBeenCalledTimes(1);
    });

    it('should call successNotification with correct message if isNeedSetupLimits is false, isPassportVerifiedByRisk is false', () => {
      mockUseStatuses.mockReturnValue({
        isNotVerified: true,
        isPassportVerifiedByRisk: false,
        repeatedVerificationRequired: false,
        isNeedSetupLimits: false
      });

      render(<ProfileData />);

      expect(mockSuccessNotification).toHaveBeenCalledWith(
        'web.verification.success.toast.inprofile'
      );
    });

    describe('if isRedirectedAfterVerification is false', () => {
      beforeEach(() => {
        mockUseSearchParams.mockReturnValue({
          isRedirectedAfterVerification: false
        });
      });

      it('should not redirect to any page if isNeedSetupLimits is true', () => {
        mockUseStatuses.mockReturnValue({
          isNotVerified: true,
          isPassportVerifiedByRisk: false,
          repeatedVerificationRequired: false,
          isNeedSetupLimits: true
        });

        render(<ProfileData />);

        expect(mockReplace).not.toHaveBeenCalled();
      });

      it('should not redirect to any page if isNeedSetupLimits is false, isPassportVerifiedByRisk is true and navigateBalanceOnCompletion is true', () => {
        mockUseStatuses.mockReturnValue({
          isNotVerified: true,
          isPassportVerifiedByRisk: true,
          repeatedVerificationRequired: false,
          isNeedSetupLimits: false
        });

        mockUseOtherSettings.mockReturnValue({
          registration: {
            navigateBalanceOnCompletion: true
          }
        });

        render(<ProfileData />);

        expect(mockReplace).not.toHaveBeenCalled();
      });

      it('should not redirect to any page if isNeedSetupLimits is false, isPassportVerifiedByRisk is true and navigateBalanceOnCompletion is false', () => {
        mockUseStatuses.mockReturnValue({
          isNotVerified: true,
          isPassportVerifiedByRisk: true,
          repeatedVerificationRequired: false,
          isNeedSetupLimits: false
        });

        mockUseOtherSettings.mockReturnValue({
          registration: {
            navigateBalanceOnCompletion: false
          }
        });

        render(<ProfileData />);

        expect(mockReplace).not.toHaveBeenCalled();
      });

      it('should not call clearSearchParams if isNeedSetupLimits is false, isPassportVerifiedByRisk is false', () => {
        mockUseStatuses.mockReturnValue({
          isNotVerified: true,
          isPassportVerifiedByRisk: false,
          repeatedVerificationRequired: false,
          isNeedSetupLimits: false
        });

        render(<ProfileData />);

        expect(mockClearSearchParams).not.toHaveBeenCalled();
      });
    });
  });
});
