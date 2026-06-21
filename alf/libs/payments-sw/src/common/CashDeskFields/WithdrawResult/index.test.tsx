import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { Data, WithdrawResult } from './index';

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: jest.fn().mockReturnValue({
    swWithdraw: 'sw-withdraw'
  })
}));

jest.mock('@namespace/common', () => ({
  lazyComponent: jest.fn()
}));

jest.mock('@namespace/themes', () => ({
  useColorScheme: jest.fn().mockReturnValue({
    setColorScheme: jest.fn(),
    colorScheme: { selectedColorMode: 'light' }
  }),
  useGetThemeImages: jest.fn()
}));

jest.mock('@alf/uikit', () => ({
  Box: ({ children, ...props }: { children: ReactNode }) => (
    <div {...props}>{children}</div>
  ),
  AText: (props: unknown) => global.mockComponent('AText')(props),
  Button: (props: unknown) => global.mockComponent('Button')(props)
}));

describe('@payments-sw/src/components/Deposit/PaymentForms/Poslovnica/WithdrawResult', () => {
  it('should render WithdrawResult', () => {
    const { container } = render(<WithdrawResult data={{} as Data} />);

    expect(container).toMatchSnapshot();
  });

  it('should render WithdrawResult for Avaza', () => {
    const { container } = render(
      <WithdrawResult data={{} as Data} isAvaza={true} />
    );

    expect(container).toMatchSnapshot();
  });
});
