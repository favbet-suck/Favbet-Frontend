import '@testing-library/jest-dom';

import { render } from '@testing-library/react';
import { useStatuses } from '@namespace/account';
import { useSearchParams } from '@namespace/router';
import { Verification } from './index';

jest.mock('@namespace/account', () => ({
  useStatuses: jest.fn(),
  AdditionalDocumentsForm: () => <div data-testId="AdditionalDocumentsForm" />,
  PersonalOfficeUserName: () => <div data-testId="PersonalOfficeUserName" />,
  PepInfoLabel: () => <div>PepInfoLabel</div>
}));

jest.mock('@namespace/notifications', () => ({
  useNotifications: jest.fn().mockReturnValue(() => ({
    successNotification: jest.fn(),
    errorNotification: jest.fn()
  }))
}));

jest.mock('@namespace/router', () => ({
  useSearchParams: jest.fn()
}));

jest.mock('@namespace/helpers', () => ({
  useDidUpdateEffect: jest.fn(),
  COLOR_SCHEME_DARK: 'dark'
}));

jest.mock('./components/ExternalVerificationAction', () => ({
  ExternalVerificationAction: () => (
    <div data-testid="ExternalVerificationAction" />
  )
}));

jest.mock('./components/VerificationStatusContainer', () => () => (
  <div data-testid="VerificationStatusContainer" />
));

jest.mock('./utils/clearSearchParams', () => ({
  clearSearchParams: jest.fn()
}));

describe('Verification', () => {
  beforeEach(() => {
    useSearchParams.mockReturnValue({ verificationResult: '' });
    useStatuses.mockReturnValue({
      isAdditionalInformationRequired: false,
      isNotVerified: false,
      isPassportVerifiedByRisk: false
    });
  });

  it('should render VerificationStatusContainer', () => {
    const { getByTestId } = render(
      <Verification email="test@example.com" firstName="John" lastName="Doe" />
    );
    const result = getByTestId('VerificationStatusContainer');

    expect(result).toBeInTheDocument();
  });

  it('should render PersonalOfficeUserName for isPassportVerifiedByRisk is true', () => {
    useStatuses.mockReturnValue({
      isAdditionalInformationRequired: false,
      isNotVerified: false,
      isPassportVerifiedByRisk: true
    });

    const { getByTestId } = render(
      <Verification email="test@example.com" firstName="John" lastName="Doe" />
    );
    const result = getByTestId('PersonalOfficeUserName');

    expect(result).toBeInTheDocument();
  });

  it('should not render PersonalOfficeUserName if isAdditionalInformationRequired is true', () => {
    useStatuses.mockReturnValue({
      isAdditionalInformationRequired: true,
      isNotVerified: false,
      isPassportVerifiedByRisk: false
    });

    const { queryByTestId } = render(
      <Verification email="test@example.com" firstName="John" lastName="Doe" />
    );
    const result = queryByTestId('PersonalOfficeUserName');

    expect(result).not.toBeInTheDocument();
  });

  it('should render AdditionalDocumentsForm if isAdditionalInformationRequired is true', () => {
    useStatuses.mockReturnValue({
      isAdditionalInformationRequired: true,
      isNotVerified: false,
      isPassportVerifiedByRisk: false
    });

    const { getByTestId } = render(
      <Verification email="test@example.com" firstName="John" lastName="Doe" />
    );
    const result = getByTestId('AdditionalDocumentsForm');

    expect(result).toBeInTheDocument();
  });

  it('should not render AdditionalDocumentsForm if isAdditionalInformationRequired is false', () => {
    useStatuses.mockReturnValue({
      isAdditionalInformationRequired: false,
      isNotVerified: false,
      isPassportVerifiedByRisk: false
    });

    const { queryByTestId } = render(
      <Verification email="test@example.com" firstName="John" lastName="Doe" />
    );
    const result = queryByTestId('AdditionalDocumentsForm');

    expect(result).not.toBeInTheDocument();
  });
});
