import { render } from '@testing-library/react';
import { betslipActions, useBetslipStore } from '@namespace/betslip/src/store';
import { AddMultiBetsFromExternal } from './index';

jest.mock('@namespace/common', () => ({
  lazyComponent: () => {},
  Loader: () => <div data-testid="loader" />
}));

jest.mock('@namespace/router', () => ({
  useHistory: () => ({ replace: jest.fn() }),
  useSearchParams: jest.fn(() => ({ outcomes: ['4523151,12525551,124214,0'] }))
}));

jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: () => jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  useLocation: jest.fn(() => ({ pathname: '' }))
}));

describe('libs/bets/AddBetsFromExternal', () => {
  it('should render Loader', async () => {
    const { getByTestId } = render(<AddMultiBetsFromExternal />);
    const result = getByTestId('loader');

    expect(result).toBeInTheDocument();
  });

  it('should call ADD_TO_STORE', () => {
    useBetslipStore.setState({ isLoaded: true });
    jest.spyOn(betslipActions, 'ADD_TO_STORE');

    render(<AddMultiBetsFromExternal />);

    const data = {
      bets: [
        {
          eventId: 4523151,
          marketId: 12525551,
          outcomeId: 124214,
          serviceId: 0
        }
      ]
    };

    expect(betslipActions.ADD_TO_STORE).toHaveBeenNthCalledWith(1, data);
  });
});
