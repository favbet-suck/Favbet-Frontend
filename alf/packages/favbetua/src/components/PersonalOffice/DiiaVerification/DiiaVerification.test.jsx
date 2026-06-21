import { act } from 'react';
import { render } from '@testing-library/react';
import { useConfirmDocuments, useStatuses } from '@namespace/account';
import {
  useAddSearchParams,
  useHistory,
  useSearchParams
} from '@namespace/router';
import { useConfirmDocumentsRedirectUrl } from '../ProfileData/hooks/useConfirmDocumentsRedirectUrl';
import DiiaVerification from './DiiaVerification';

jest.mock('@alf/uikit', () => ({
  ...jest.requireActual('@alf/uikit'),
  QRCode: () => <div data-testid="qr-code" />
}));

jest.mock('@namespace/account', () => ({
  useStatuses: jest.fn(),
  useConfirmDocuments: jest.fn()
}));

jest.mock('@namespace/router', () => ({
  useHistory: jest.fn(),
  useSearchParams: jest.fn(),
  useAddSearchParams: jest.fn()
}));

jest.mock('../ProfileData/hooks/useConfirmDocumentsRedirectUrl', () => ({
  useConfirmDocumentsRedirectUrl: jest.fn()
}));

describe('DiiaVerification', () => {
  let mockReplace;
  let mockAddSearchParams;
  let mockFetchDiiaFormUrl;
  const urlSuccess =
    'https://test.com/personal-office/balance/deposit?isRedirectedAfterVerification=true';

  beforeEach(() => {
    mockReplace = jest.fn();
    mockAddSearchParams = jest.fn();
    mockFetchDiiaFormUrl = jest.fn();

    useHistory.mockReturnValue({ replace: mockReplace });
    useStatuses.mockReturnValue({
      isPassportInVerification: false,
      isPassportVerifiedByRisk: false,
      repeatedVerificationRequired: false
    });
    useSearchParams.mockReturnValue({ qrCodeUrl: 'http://test-qr-code.com' });
    useConfirmDocumentsRedirectUrl.mockReturnValue({
      urlSuccess
    });
    useConfirmDocuments.mockReturnValue({
      isFetching: false,
      fetchDiiaFormUrl: mockFetchDiiaFormUrl
    });
    useAddSearchParams.mockImplementation(() => mockAddSearchParams);
  });

  it('renders the QR code if qrCodeUrl is exists', () => {
    const { getByTestId } = render(<DiiaVerification />);

    expect(getByTestId('qr-code')).toBeInTheDocument();
  });

  it('does not render the QR code if qrCodeUrl is missing', () => {
    useSearchParams.mockReturnValue({ qrCodeUrl: null });

    const { queryByTestId } = render(<DiiaVerification />);

    expect(queryByTestId('qr-code')).not.toBeInTheDocument();
  });

  it('should not call replace if pasport is not in verification and repeated verification is required', () => {
    useStatuses.mockReturnValue({
      isPassportInVerification: false,
      isPassportVerifiedByRisk: true,
      repeatedVerificationRequired: true
    });

    act(() => {
      render(<DiiaVerification />);
    });

    expect(mockReplace).not.toHaveBeenCalled();
  });

  it('should call replace with the correct URL if passport is in verification and repeated verification not required', () => {
    useStatuses.mockReturnValue({
      isPassportInVerification: true,
      isPassportVerifiedByRisk: false,
      repeatedVerificationRequired: false
    });

    act(() => {
      render(<DiiaVerification />);
    });

    expect(mockReplace).toHaveBeenCalledWith(
      '/personal-office/balance/deposit?isRedirectedAfterVerification=true'
    );
  });

  it('should call replace with the correct URL if passport is verified by risks', () => {
    useStatuses.mockReturnValue({
      isPassportInVerification: false,
      isPassportVerifiedByRisk: true,
      repeatedVerificationRequired: false
    });

    act(() => {
      render(<DiiaVerification />);
    });

    expect(mockReplace).toHaveBeenCalledWith(
      '/personal-office/balance/deposit?isRedirectedAfterVerification=true'
    );
  });

  it('renders the refresh button when the QR code is expired', async () => {
    jest.useFakeTimers();

    const { findByText } = render(<DiiaVerification />);

    jest.advanceTimersByTime(170000);

    const refreshButton = await findByText(
      'web.documents.verification.buttons.refresh_qr'
    );

    expect(refreshButton).toBeInTheDocument();
    jest.useRealTimers();
  });

  it('calls addSearchParams to remove qrCodeUrl when it exists', () => {
    useSearchParams.mockReturnValue({ qrCodeUrl: 'http://test-qr-code.com' });

    render(<DiiaVerification />);

    expect(mockAddSearchParams).toHaveBeenCalledWith({ qrCodeUrl: undefined });
  });

  it('generates a QR code when qrCodeUrl is not provided', () => {
    useSearchParams.mockReturnValue({ qrCodeUrl: undefined });

    render(<DiiaVerification />);

    expect(mockFetchDiiaFormUrl).toHaveBeenCalledTimes(1);
  });

  it('renders QR code instructions when QR code is not expired', () => {
    const { getByText } = render(<DiiaVerification />);

    const qrInstruction = getByText(
      'web.documents.verification.notifications.qr_instruction'
    );

    expect(qrInstruction).toBeInTheDocument();
  });
});
