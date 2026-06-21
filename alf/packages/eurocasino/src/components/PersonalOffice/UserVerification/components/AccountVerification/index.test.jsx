import {
  fireEvent,
  render,
  renderHook,
  screen,
  waitFor
} from '@testing-library/react';
import { useVerificationSubmit } from '../../hooks/useVerificationSubmit';
import { AccountVerification } from './index';

const mockPush = jest.fn();
const mockFetchMakePhotoFormUrl = jest.fn();

jest.mock('@alf/uikit', () => ({
  AText: ({ children }) => <span>{children}</span>,
  Box: ({ children, ...props }) => <div {...props}>{children}</div>,
  Button: ({ children, onClick }) => (
    <button type="button" onClick={onClick}>
      {children}
    </button>
  )
}));

jest.mock('@namespace/account', () => ({
  useConfirmDocuments: jest.fn(() => ({
    fetchMakePhotoFormUrl: mockFetchMakePhotoFormUrl
  }))
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn(() => ({
    kycaidVerification: '/kyc',
    additionalInformationRequired: '/additional'
  }))
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn(() => ({ t: (key) => key }))
}));

jest.mock('@namespace/icons2', () => ({
  Icon: () => <div data-testid="icon" />
}));

jest.mock('@namespace/router', () => ({
  useHistory: jest.fn(() => ({ push: mockPush }))
}));

describe('eurocasino/PersonalOffice/UserVerification/components/AccountVerification', () => {
  beforeAll(() => {
    Object.defineProperty(global, 'origin', {
      value: 'https://example.com',
      writable: true
    });
  });

  beforeEach(() => {
    mockPush.mockClear();
    mockFetchMakePhotoFormUrl.mockClear();
  });

  it('renders label and submit button', () => {
    render(<AccountVerification />);

    expect(
      screen.getByText('web.profile.verification.methods.photo.lable')
    ).toBeInTheDocument();
    expect(
      screen.getByText('web.documents.verification.buttons.submit')
    ).toBeInTheDocument();
  });

  it('navigates to kycaid page when photo url is returned', async () => {
    mockFetchMakePhotoFormUrl.mockResolvedValue('https://kyc.example/form');

    render(<AccountVerification />);
    fireEvent.click(
      screen.getByText('web.documents.verification.buttons.submit')
    );

    await waitFor(() => {
      expect(mockFetchMakePhotoFormUrl).toHaveBeenCalledTimes(1);
      expect(mockPush).toHaveBeenCalledWith(
        '/kyc?kycaidUrl=https://kyc.example/form'
      );
    });
  });

  it('does not navigate when photo url is empty', async () => {
    mockFetchMakePhotoFormUrl.mockResolvedValue('');

    render(<AccountVerification />);
    fireEvent.click(
      screen.getByText('web.documents.verification.buttons.submit')
    );

    await waitFor(() => {
      expect(mockFetchMakePhotoFormUrl).toHaveBeenCalledTimes(1);
      expect(mockPush).not.toHaveBeenCalled();
    });
  });

  it('returns null for non-photo verification method', () => {
    const { result } = renderHook(() => useVerificationSubmit());
    const onSubmit = result.current;

    const returnValue = onSubmit({ method: 'document' });

    expect(returnValue).toBeNull();
    expect(mockFetchMakePhotoFormUrl).not.toHaveBeenCalled();
  });

  it('calls onSubmit with method "photo" when submit button is clicked', () => {
    const mockOnSubmit = jest.fn();
    const useVerificationSubmitModule = require('../../hooks/useVerificationSubmit');
    const spy = jest
      .spyOn(useVerificationSubmitModule, 'useVerificationSubmit')
      .mockReturnValue(mockOnSubmit);

    render(<AccountVerification />);
    fireEvent.click(
      screen.getByText('web.documents.verification.buttons.submit')
    );

    expect(mockOnSubmit).toHaveBeenCalledTimes(1);
    expect(mockOnSubmit).toHaveBeenCalledWith({ method: 'photo' });

    spy.mockRestore();
  });
});
