import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { BetInfo } from './index';

jest.mock('@namespace/common', () => ({
  Amount: () => null
}));

jest.mock('@alf/uikit', () => ({
  AText: () => null,
  Box: ({ children, ...props }: { children: ReactNode }) => (
    <div {...props}>{children}</div>
  )
}));

describe('libs/bets/src/common/BetInfo', () => {
  it('should render "bet-info-wrapper"', () => {
    const { container } = render(<BetInfo />);
    const result = container.querySelector('[data-role="bet-info-wrapper"]');

    expect(result).toBeInTheDocument();
  });
});
