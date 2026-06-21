import { type JSX } from 'react';
import { render } from '@testing-library/react';
import { Withdraw } from './index';

jest.mock('../../hooks', () => ({
  useWithdrawHandlers: jest.fn().mockReturnValue({
    handleSuccess: jest.fn(),
    handleError: jest.fn()
  }),
  useWithdraw: jest.fn().mockReturnValue({
    onWithdraw: jest.fn()
  }),
  useVerifyUrl: jest.fn().mockReturnValue(jest.fn(() => 'url'))
}));

jest.mock('../../common/PaymentsView', () => ({
  PaymentsView: ({ children, ...props }: { children: JSX.Element }) => (
    <div {...props}>{children}</div>
  )
}));

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn().mockReturnValue({ payments: {} })
}));

jest.mock('@namespace/user', () => ({
  getPreWagerBalance: jest.fn()
}));

jest.mock('../../store', () => ({
  usePaymentsStore: jest
    .fn()
    .mockReturnValue({ activePaymentType: 'withdraw', activeServiceId: 10119 }),
  STORE_PROPS: {},
  paymentsActions: {
    SET_ACTIVE_PAYMENT_TYPE: jest.fn()
  },
  useGetPaymentSystemsByType: jest.fn().mockReturnValue([])
}));

describe('payments-sw/src/components/Withdraw', () => {
  it('should render without props', () => {
    const { container } = render(<Withdraw />);
    expect(container).toMatchSnapshot();
  });
});
