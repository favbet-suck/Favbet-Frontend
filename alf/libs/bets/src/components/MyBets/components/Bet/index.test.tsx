import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { Bet } from './index';

jest.mock('@alf/uikit', () => ({
  AText: () => <div />,
  Box: ({ children }: { children: ReactNode }) => <div>{children}</div>
}));

jest.mock('@namespace/common', () => ({
  useOutcomeCalculation: () => () => null
}));

jest.mock('../../../../common/BetItem', () => ({
  BetItem: () => <div />
}));
jest.mock('../../../../common/BetInfo', () => ({
  BetInfo: () => <div />
}));
jest.mock('../../../../common/StatusIcon', () => ({
  StatusIcon: () => <div />
}));
jest.mock('../../../../common/BetCashout', () => ({
  BetCashout: () => <div data-testid="bets-cashout" />
}));
jest.mock('../../../ShareBet', () => ({
  ShareBet: () => null
}));

describe('bets/components/MyBets/Bet', () => {
  it('should render "BetCashout"', () => {
    const props = {
      betData: { cardId: 1 },
      enableCashout: true
    };
    const { getByTestId } = render(<Bet {...props} />);

    const result = getByTestId('bets-cashout');

    expect(result).toBeInTheDocument();
  });

  it('should not render "BetCashout"', () => {
    const props = {
      betData: {},
      enableCashout: false
    };
    const { queryByTestId } = render(<Bet {...props} />);

    const result = queryByTestId('bets-cashout');

    expect(result).not.toBeInTheDocument();
  });
});
