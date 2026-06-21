import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { TaxWithCurrency as Tax } from './index';

jest.mock('@alf/uikit', () => ({
  Box: ({ children, ...props }: { children: ReactNode }) => (
    <div {...props}>{children}</div>
  ),
  AText: ({ children, ...props }: { children: ReactNode }) => (
    <div {...props}>{children}</div>
  )
}));

jest.mock('react-hook-form', () => ({
  useFormContext: jest.fn().mockReturnValue({
    getValues: jest.fn().mockReturnValue({
      amount: 0
    })
  })
}));

jest.mock('../../../store', () => ({
  usePaymentsStore: jest.fn().mockReturnValue('deposit'),
  STORE_PROPS: {},
  PAYMENT_TYPES: {},
  useGetPaymentService: jest.fn().mockReturnValue({
    tax: { amount: '0' },
    deposit: { amount: '1.5' },
    currency: 'EUR'
  })
}));

describe('payments-sw/src/common/Tax', () => {
  it('should render Tax component', () => {
    const { container } = render(<Tax classNames={{}} />);
    expect(container).toMatchSnapshot();
  });
});
