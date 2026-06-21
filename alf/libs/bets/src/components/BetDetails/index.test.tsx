import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { initialState, useBetsStore } from '../../store';
import { BetDetails } from './Details';

jest.mock('@alf/uikit', () => ({
  Box: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  Overlay: ({ children }: { children: ReactNode }) => <div>{children}</div>
}));

jest.mock('@namespace/common', () => ({
  CommonLoader: () => <div data-testid="common-loader" />,
  lazyComponent: () => {}
}));

jest.mock('./components/DetailsInfo', () => {
  const BetDetailsInfo = () => <div data-testid="details-info" />;
  return { BetDetailsInfo };
});

jest.mock('@namespace/router', () => ({
  useRouteParams: jest.fn(() => ({ cardId: '1' }))
}));

jest.mock('@namespace/account', () => ({
  PersonalOfficeWrapper: ({ children }: { children: ReactNode }) => (
    <div>{children}</div>
  )
}));

jest.mock('@namespace/cms', () => ({
  PageContext: 'PageContext',
  useGeneralRoutes: jest.fn(() => ({}))
}));

jest.mock('./components/RenderBetList', () => {
  const RenderBetList = () => <div data-testid="render-bet-list" />;
  return { RenderBetList };
});

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn().mockImplementation((context) => {
    const set = jest.requireActual('lodash/set');

    switch (context) {
      case 'PageContext':
        return set({}, 'page.components.randomId.config', {});
      default:
        return undefined;
    }
  })
}));

describe('libs/bets/BetDetails', () => {
  beforeEach(() => {
    useBetsStore.setState(initialState, true);
  });

  it('should render "CommonLoader" for "isBetsFetching" true', () => {
    useBetsStore.setState({ isBetsFetching: true });
    const { getByTestId } = render(<BetDetails id="randomId" />);
    const result = getByTestId('common-loader');

    expect(result).toBeInTheDocument();
  });

  it('should render "BetDetailsInfo" for existing "details"', () => {
    useBetsStore.setState({
      isBetsFetching: false,
      details: {
        1: {
          elements: [],
          cardcontainerCcType: 0,
          cardResult: '',
          cardFlag: 1
        }
      }
    });
    const { getByTestId } = render(<BetDetails id="randomId" />);
    const result = getByTestId('details-info');

    expect(result).toBeInTheDocument();
  });

  it('should render "RenderBetList" for existing "details"', () => {
    useBetsStore.setState({
      isBetsFetching: false,
      details: {
        1: {
          elements: [],
          cardcontainerCcType: 0,
          cardResult: '',
          cardFlag: 1
        }
      }
    });
    const { getByTestId } = render(<BetDetails id="randomId" />);
    const result = getByTestId('render-bet-list');

    expect(result).toBeInTheDocument();
  });
});
