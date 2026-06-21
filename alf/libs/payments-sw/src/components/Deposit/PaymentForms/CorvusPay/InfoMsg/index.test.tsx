import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { InfoMsg } from './index';

jest.mock('@namespace/common', () => ({
  lazyComponent: jest.fn()
}));

jest.mock('@namespace/themes', () => ({
  useColorScheme: jest.fn().mockReturnValue({
    setColorScheme: jest.fn(),
    colorScheme: { selectedColorMode: 'light' }
  })
}));

jest.mock('../../../../../store/selectors/useGetPaymentService', () => ({
  useGetPaymentService: jest.fn().mockReturnValue({
    options: {
      deposit_info: 'deposit_info',
      paymentCards: []
    }
  })
}));

jest.mock('@alf/uikit', () => ({
  AText: ({ children, ...props }: { children?: ReactNode }) => (
    <div {...props}>{children}</div>
  ),
  Box: ({ children, ...props }: { children?: ReactNode }) => (
    <div {...props}>{children}</div>
  )
}));

describe('@payments-sw/src/components/CorvusPay/InfoMsg', () => {
  it('should renders', () => {
    const { getByText, container } = render(<InfoMsg />);
    const firstMessageNode = getByText('balance.deposit.form.corvus.info2');

    expect(firstMessageNode).toBeInTheDocument();
    expect(container).toMatchSnapshot();
  });
});
