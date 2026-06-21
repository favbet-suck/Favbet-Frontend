import type { JSX } from 'react';
import { fireEvent, render } from '@testing-library/react';
import { ReceiptColumn } from './index';

jest.mock('@alf/uikit', () => ({
  Button: ({
    onClick,
    children,
    ...props
  }: {
    onClick: jest.Mock;
    children: JSX.Element;
  }) => (
    <button onClick={onClick} {...props}>
      {children}
    </button>
  ),
  Box: ({ children }: { children: JSX.Element }) => <div>{children}</div>,
  Icon: () => <span />
}));

describe('ReceiptColumn', () => {
  const receiptUrl = 'https://receipt-url.com';
  const receiptReturnUrl = 'https://receipt-return.com';

  const mockWindowOpen = jest.fn();

  beforeAll(() => {
    window.open = mockWindowOpen;
  });

  it('renders receipt button if receiptUrl is provided', () => {
    const { container } = render(<ReceiptColumn receiptUrl={receiptUrl} />);

    const receiptButton = container.querySelector(
      '[data-role="row-receipt-btn"]'
    );

    expect(receiptButton).toBeInTheDocument();
  });

  it('renders receipt return button if receiptReturnUrl is provided', () => {
    const { container } = render(
      <ReceiptColumn receiptReturnUrl={receiptReturnUrl} />
    );

    const receiptReturnButton = container.querySelector(
      '[data-role="row-receipt-return-btn"]'
    );

    expect(receiptReturnButton).toBeInTheDocument();
  });

  it('opens the receipt URL when the receipt button is clicked', () => {
    const { container } = render(<ReceiptColumn receiptUrl={receiptUrl} />);

    const receiptButton = container.querySelector(
      '[data-role="row-receipt-btn"]'
    );

    if (receiptButton) {
      fireEvent.click(receiptButton);
    }

    expect(mockWindowOpen).toHaveBeenCalledWith(receiptUrl);
  });

  it('opens the receipt return URL when the receipt return button is clicked', () => {
    const { container } = render(
      <ReceiptColumn receiptReturnUrl={receiptReturnUrl} />
    );
    const receiptReturnButton = container.querySelector(
      '[data-role="row-receipt-return-btn"]'
    );

    if (receiptReturnButton) {
      fireEvent.click(receiptReturnButton);
    }

    expect(mockWindowOpen).toHaveBeenCalledWith(receiptReturnUrl);
  });
});
