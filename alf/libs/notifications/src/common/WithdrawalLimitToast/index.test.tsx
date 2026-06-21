import { render } from '@testing-library/react';
import { WithdrawalLimitToastMessage } from './components/WithdrawalLimitToastMessage';
import { useWithdrawalLimitToast } from './hooks/useWithdrawalLimitToast';
import { WithdrawalLimitToast } from './index';

jest.mock('./hooks/useWithdrawalLimitToast', () => ({
  useWithdrawalLimitToast: jest.fn()
}));

jest.mock('./components/WithdrawalLimitToastMessage', () => ({
  WithdrawalLimitToastMessage: jest.fn(() => (
    <div data-testid="toast-message" />
  ))
}));

describe('WithdrawalLimitToast', () => {
  const isPassportInVerification = true;

  const mockOnClose = jest.fn();
  const mockOnClick = jest.fn();

  beforeEach(() => {
    (useWithdrawalLimitToast as jest.Mock).mockReturnValue({
      isPassportInVerification,
      onClose: mockOnClose,
      onClick: mockOnClick
    });
  });

  it('should render WithdrawalLimitToastMessage with correct props', () => {
    render(<WithdrawalLimitToast />);

    expect((WithdrawalLimitToastMessage as jest.Mock).mock.calls[0][0]).toEqual(
      {
        isPassportInVerification: true,
        onClick: mockOnClick
      }
    );
  });
});
