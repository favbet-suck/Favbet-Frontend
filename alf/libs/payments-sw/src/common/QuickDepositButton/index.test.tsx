import { fireEvent, render } from '@testing-library/react';
import { useShowQuickDeposit } from '@namespace/user';
import { QuickDepositButton } from './index';

jest.mock('@namespace/user', () => ({
  useShowQuickDeposit: jest.fn()
}));

describe('QuickDepositButton Component', () => {
  const mockToggleQuickDeposit = jest.fn();

  beforeEach(() => {
    (useShowQuickDeposit as jest.Mock).mockReturnValue({
      isShowQuickDeposit: false,
      toggleQuickDeposit: mockToggleQuickDeposit
    });
  });

  it('renders deposit button text when isShowQuickDeposit is false', () => {
    const { getByText } = render(<QuickDepositButton />);

    expect(getByText('personalOffice.deposit')).toBeInTheDocument();
  });

  it('renders close button text when isShowQuickDeposit is true', () => {
    (useShowQuickDeposit as jest.Mock).mockReturnValue({
      isShowQuickDeposit: true,
      toggleQuickDeposit: mockToggleQuickDeposit
    });

    const { getByText } = render(<QuickDepositButton />);

    expect(getByText('personalOffice.close')).toBeInTheDocument();
  });

  it('triggers toggleQuickDeposit when the button is clicked', () => {
    const { getByText } = render(<QuickDepositButton />);

    fireEvent.click(getByText('personalOffice.deposit'));

    expect(mockToggleQuickDeposit).toHaveBeenCalledTimes(1);
  });
});
