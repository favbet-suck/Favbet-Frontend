import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { Confirm } from './index';

jest.mock('@alf/uikit', () => ({
  Box: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  Button: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  AText: ({ children }: { children: ReactNode }) => <div>{children}</div>
}));

jest.mock('@namespace/common', () => ({
  useGetCurrencySymbol: jest.fn(() => () => {})
}));

describe('libs/bets/common/BetCashout/Confirm', () => {
  it('should render Confirm', () => {
    const { container } = render(<Confirm amount={9.3} />);

    expect(container).toMatchSnapshot();
  });
});
