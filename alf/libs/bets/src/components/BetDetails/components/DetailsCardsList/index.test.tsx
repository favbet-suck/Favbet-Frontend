import { render } from '@testing-library/react';
import { BetDetailsCardList } from './index';

jest.mock('../EventDetails', () => ({
  BetEventDetails: () => null
}));

jest.mock('@namespace/common', () => ({
  useOutcomeCalculation: () => () => null
}));

jest.mock('@alf/uikit', () => ({
  DataCard: () => <div data-testid="data-card" />
}));

describe('libs/bets/BetDetails/DetailsCardsList', () => {
  it('should render DataCard', () => {
    const elements = [{ carditemResult: '' }];
    const { getByTestId } = render(<BetDetailsCardList elements={elements} />);
    const result = getByTestId('data-card');

    expect(result).toBeInTheDocument();
  });

  it('should not render DataCard', () => {
    const { queryByTestId } = render(<BetDetailsCardList elements={[]} />);
    const result = queryByTestId('data-card');

    expect(result).not.toBeInTheDocument();
  });
});
