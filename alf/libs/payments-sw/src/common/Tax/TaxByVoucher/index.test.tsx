import { useFormContext } from 'react-hook-form';
import { render } from '@testing-library/react';
import { useGetPaymentService } from '../../../store';
import { TaxByVoucher } from './index';

jest.mock('react-hook-form', () => ({
  useFormContext: jest.fn()
}));

jest.mock('../../../store', () => ({
  ...jest.requireActual('../../../store'),
  useGetPaymentService: jest.fn().mockReturnValue({ withoutToken: true })
}));

describe('TaxByVoucher', () => {
  const mockTaxes = {
    amount: 100,
    taxRate: '2%',
    tax: 2,
    amountTaxed: 102,
    currency: 'RON'
  };
  const mockGetValues = jest.fn();

  beforeEach(() => {
    mockGetValues.mockReturnValue({ token: '1234567890123456' });
    (useGetPaymentService as jest.Mock).mockReturnValue({ withoutToken: true });
    (useFormContext as jest.Mock).mockReturnValue({ getValues: mockGetValues });
  });

  it('should render correct layhout when withoutToken is true', async () => {
    (useGetPaymentService as jest.Mock).mockReturnValue({ withoutToken: true });

    const { container } = render(<TaxByVoucher taxes={mockTaxes} />);

    expect(container).toMatchSnapshot();
  });

  it('should not render anything when withoutToken is false', () => {
    (useGetPaymentService as jest.Mock).mockReturnValue({
      withoutToken: false
    });

    const { container } = render(<TaxByVoucher taxes={mockTaxes} />);

    expect(container).toMatchSnapshot();
  });
});
