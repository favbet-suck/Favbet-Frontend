import { FC } from 'react';
import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { InputField } from '@namespace/forms';
import { VoucherCodeField } from './index';

jest.mock('@namespace/forms', () => ({
  InputField: jest.fn(() => <input data-testid="input-field" />)
}));

const MockTaxComponent: FC<{ taxes: object }> = jest.fn(() => (
  <div data-testid="tax-component">Tax Component</div>
));

describe('VoucherCodeField Component', () => {
  const mockTaxes = {
    amount: 111,
    amountTaxed: 222,
    currency: '333',
    taxRate: '444',
    tax: 555
  };
  const defaultProps = {
    name: 'voucherCode',
    mask: '9999 9999 9999 9999',
    taxComponent: MockTaxComponent,
    taxes: mockTaxes
  };

  it('renders the InputField component with correct props', () => {
    const { getByTestId } = render(<VoucherCodeField {...defaultProps} />);

    const inputField = getByTestId('input-field');

    expect(inputField).toBeInTheDocument();
  });

  it('renders the Tax component with taxes prop', () => {
    render(<VoucherCodeField {...defaultProps} />);

    expect(MockTaxComponent).toHaveBeenCalledWith(
      expect.objectContaining({ taxes: mockTaxes }),
      undefined
    );
  });

  it('applies the correct mask to InputField', () => {
    render(<VoucherCodeField {...defaultProps} />);

    expect(InputField).toHaveBeenCalledWith(
      expect.objectContaining({
        name: 'voucherCode',
        mask: '9999 9999 9999 9999'
      }),
      undefined
    );
  });

  it('handles user interactions in InputField', async () => {
    const { getByTestId } = render(<VoucherCodeField {...defaultProps} />);

    const inputField = getByTestId('input-field');
    await userEvent.type(inputField, '1234');

    expect(inputField).toHaveValue('1234');
  });
});
