import { fireEvent, render, waitFor } from '@testing-library/react';
import { DOCUMENT_STATUSES, useStatuses } from '@namespace/account';
import { useOtherSettings, useResponsibleGamblingV2 } from '@namespace/cms';
import { useHistory } from '@namespace/router';
import SuccessStep from './SuccessStep';

jest.mock('@namespace/router', () => ({
  useHistory: jest.fn()
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn().mockReturnValue({
    fundsBonusList: '/bonuses',
    profileDocuments: '/profile-documents',
    deposit: '/deposit'
  }),
  useOtherSettings: jest.fn(),
  useResponsibleGamblingV2: jest.fn()
}));

jest.mock('@namespace/account', () => ({
  useStatuses: jest.fn(),
  DOCUMENT_STATUSES: {
    VERIFIED: 'VERIFIED'
  }
}));

jest.mock('@namespace/responsible-gambling', () => ({
  SetLimitForm: jest.fn(({ onSubmit }) => (
    <form onSubmit={onSubmit}>
      <button data-testid="submit-btn">Submit</button>
    </form>
  )),
  ResponsibleGamblingV2Form: jest.fn(() => <div data-testid="rg-v2-form" />),
  useOnSaveLimits: jest.fn().mockReturnValue({
    onSaveLimits: jest.fn().mockResolvedValue()
  })
}));

jest.mock('@namespace/user', () => ({}));

jest.mock('./Header', () => ({
  __esModule: true,
  default: ({ children, ...props }) => <div {...props}>{children}</div>
}));

jest.mock('./Alternative', () => ({
  __esModule: true,
  default: ({ children, ...props }) => <div {...props}>{children}</div>
}));

describe('SuccessStep', () => {
  let push;

  beforeEach(() => {
    push = jest.fn();
    useHistory.mockReturnValue({ push });
    useOtherSettings.mockReturnValue({
      registration: {
        navigateBalanceOnCompletion: true
      }
    });
    useResponsibleGamblingV2.mockReturnValue({
      isResponsibleGamblingV2: false
    });
  });

  it('redirects to bonuses when document status is VERIFIED and navigateBalanceOnCompletion is true', async () => {
    useStatuses.mockReturnValue({
      documentStatusFormatStatus: DOCUMENT_STATUSES.VERIFIED
    });

    const { getByTestId } = render(<SuccessStep />);
    const submitButton = getByTestId('submit-btn');

    fireEvent.submit(submitButton);

    await waitFor(() => {
      expect(push).toHaveBeenCalledWith('/bonuses');
    });
  });

  it('redirects to deposit when document status is VERIFIED and navigateBalanceOnCompletion is false', async () => {
    useStatuses.mockReturnValue({
      documentStatusFormatStatus: DOCUMENT_STATUSES.VERIFIED
    });
    useOtherSettings.mockReturnValue({
      registration: {
        navigateBalanceOnCompletion: false
      }
    });

    const { getByTestId } = render(<SuccessStep />);
    const submitButton = getByTestId('submit-btn');

    fireEvent.submit(submitButton);

    await waitFor(() => {
      expect(push).toHaveBeenCalledWith('/deposit');
    });
  });

  it('redirects to profile documents when document status is not VERIFIED and navigateBalanceOnCompletion is true', async () => {
    useStatuses.mockReturnValue({
      documentStatusFormatStatus: DOCUMENT_STATUSES.PENDING
    });

    const { getByTestId } = render(<SuccessStep />);
    const submitButton = getByTestId('submit-btn');

    fireEvent.submit(submitButton);

    await waitFor(() => {
      expect(push).toHaveBeenCalledWith('/profile-documents');
    });
  });

  it('redirects to profile documents when document status is not VERIFIED and navigateBalanceOnCompletion is false', async () => {
    useStatuses.mockReturnValue({
      documentStatusFormatStatus: DOCUMENT_STATUSES.PENDING
    });
    useOtherSettings.mockReturnValue({
      registration: {
        navigateBalanceOnCompletion: false
      }
    });

    const { getByTestId } = render(<SuccessStep />);
    const submitButton = getByTestId('submit-btn');

    fireEvent.submit(submitButton);

    await waitFor(() => {
      expect(push).toHaveBeenCalledWith('/profile-documents');
    });
  });

  it('renders RG v2 form when isResponsibleGamblingV2 = true (new branch coverage)', () => {
    useResponsibleGamblingV2.mockReturnValue({ isResponsibleGamblingV2: true });

    const { getByTestId } = render(<SuccessStep />);

    expect(getByTestId('rg-v2-form')).toBeInTheDocument();
  });
});
