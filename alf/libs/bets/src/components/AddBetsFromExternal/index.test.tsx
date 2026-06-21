import { render, waitFor } from '@testing-library/react';
import { betslipActions, useBetslipStore } from '@namespace/betslip/src/store';
import { AddBetsFromExternal } from './index';

jest.mock('@namespace/common', () => ({
  lazyComponent: () => {},
  Loader: () => <div data-testid="loader" />
}));

jest.mock('@namespace/router', () => ({
  useHistory: () => ({ replace: jest.fn() }),
  useRouteParams: jest.fn(() => ({
    eventId: 1,
    marketId: 2,
    outcomeId: 3
  }))
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: () => jest.fn()
}));

describe('libs/bets/AddBetsFromExternal', () => {
  it('should render "Loader" on init', async () => {
    const { getByTestId } = render(<AddBetsFromExternal />);
    const result = getByTestId('loader');

    expect(result).toBeInTheDocument();
  });

  it('should call "ADD_TO_STORE" on "isLoaded" true', () => {
    useBetslipStore.setState({ isLoaded: true });
    jest.spyOn(betslipActions, 'ADD_TO_STORE');

    render(<AddBetsFromExternal />);

    const data = {
      bets: [
        {
          eventId: 1,
          marketId: 2,
          outcomeId: 3,
          serviceId: 0
        }
      ]
    };

    expect(betslipActions.ADD_TO_STORE).toHaveBeenNthCalledWith(1, data);
  });

  it('should not call "ADD_TO_STORE" on "isLoaded" false', async () => {
    useBetslipStore.setState({ isLoaded: false });
    jest.spyOn(betslipActions, 'ADD_TO_STORE');

    render(<AddBetsFromExternal />);

    await waitFor(() => {
      expect(betslipActions.ADD_TO_STORE).toHaveBeenCalledTimes(0);
    });
  });
});
