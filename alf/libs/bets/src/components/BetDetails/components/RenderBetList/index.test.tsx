import { render } from '@testing-library/react';
import { useDeviceStore } from '@namespace/device';
import { RenderBetList } from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn()
}));

jest.mock('../DetailsCardsList', () => ({
  __esModule: true,
  BetDetailsCardList: jest.fn(() => <div data-testid="cards-list" />)
}));

jest.mock('../DetailsTable', () => ({
  __esModule: true,
  BetDetailsTable: jest.fn(() => <div data-testid="info" />)
}));

describe('libs/bets/BetDetails/RenderBetList', () => {
  it('should render BetDetailsCardsList for mobile', () => {
    useDeviceStore.setState({
      isMobile: true
    });

    const { getByTestId } = render(<RenderBetList />);
    const { BetDetailsCardList } = jest.requireMock('../DetailsCardsList');
    const result = getByTestId('cards-list');

    expect(result).toBeInTheDocument();
    expect(BetDetailsCardList).toHaveBeenCalled();
  });

  it('should render BetDetailsTable for non-mobile', () => {
    useDeviceStore.setState({
      isMobile: false
    });

    const { getByTestId } = render(<RenderBetList />);
    const { BetDetailsTable } = jest.requireMock('../DetailsTable');
    const result = getByTestId('info');

    expect(result).toBeInTheDocument();
    expect(BetDetailsTable).toHaveBeenCalled();
  });
});
