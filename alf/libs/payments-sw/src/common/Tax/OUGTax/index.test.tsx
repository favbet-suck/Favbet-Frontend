import { useFormContext } from 'react-hook-form';
import { render } from '@testing-library/react';
import { useTaxApi } from '../../../hooks';
import { usePaymentsStore } from '../../../store';
import { OUGTax } from './index';

jest.mock('react-hook-form', () => ({
  useFormContext: jest.fn()
}));

jest.mock('../../../hooks', () => ({
  useTaxApi: jest.fn()
}));

jest.mock('../../../store', () => ({
  usePaymentsStore: jest.fn().mockReturnValue('deposit'),
  useGetPaymentService: jest.fn().mockReturnValue({
    limits: {
      max: 10,
      min: 1
    }
  }),
  STORE_PROPS: {
    ACTIVE_PAYMENT_TYPE: 'ACTIVE_PAYMENT_TYPE'
  }
}));

describe('OUGTax', () => {
  const mockLoadTaxes = jest.fn();
  const mockGetValues = jest.fn();

  beforeEach(() => {
    mockLoadTaxes.mockResolvedValue({
      fee2: 10,
      taxRate: 5,
      taxSum: 5,
      total: 20,
      currency: 'RON'
    });
    mockGetValues.mockReturnValue({ amount: 100 });
    (useFormContext as jest.Mock).mockReturnValue({ getValues: mockGetValues });
    (useTaxApi as jest.Mock).mockReturnValue({ loadTaxes: mockLoadTaxes });
  });

  it('should render correct layout when payment type is deposit', async () => {
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue('deposit');
    const { container } = render(<OUGTax />);

    expect(container).toMatchSnapshot();
  });

  it('should render correct layout when payment type is withdraw', async () => {
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue('withdraw');
    const { container } = render(<OUGTax />);

    expect(container).toMatchSnapshot();
  });

  it('should render correct layout and normalize amount with comma for deposit', async () => {
    mockGetValues.mockReturnValue({ amount: '100,50' });
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue('deposit');
    const { container } = render(<OUGTax />);

    expect(container).toMatchSnapshot();
  });

  it('should render correct layout and normalize amount with comma for withdraw', async () => {
    mockGetValues.mockReturnValue({ amount: '100,50' });
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue('withdraw');
    const { container } = render(<OUGTax />);

    expect(container).toMatchSnapshot();
  });
});
