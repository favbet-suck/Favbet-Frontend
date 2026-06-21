import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { useBetDetails, useBetsStore } from '../../store';
import { BetDetails2 } from './Details';

jest.mock('@alf/uikit', () => ({
  Box: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  Overlay: ({ children }: { children: ReactNode }) => <div>{children}</div>
}));

jest.mock('@namespace/common', () => ({
  CommonLoader: () => <div data-testid="common-loader" />,
  lazyComponent: () => {}
}));

jest.mock('./components/DetailsInfo', () => ({
  __esModule: true,
  BetDetailsInfo: () => <div data-testid="details-info" />
}));

jest.mock('@namespace/router', () => ({
  useRouteParams: jest.fn(() => ({}))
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

jest.mock('@namespace/device', () => ({
  useDeviceStore: jest.fn(() => ({
    isMobile: false
  }))
}));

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

jest.mock('../../store', () => {
  const actual = jest.requireActual('../../store');
  return {
    ...actual,
    useBetDetails: jest.fn()
  };
});

describe('libs/bets/BetDetails2', () => {
  beforeEach(() => {
    (useBetDetails as jest.Mock).mockReset();
    useBetsStore.setState(() => ({ isBetsFetching: false }));
  });

  it('should render "CommonLoader" for "isBetsFetching" true', () => {
    useBetsStore.setState(() => ({ isBetsFetching: true }));
    (useBetDetails as jest.Mock).mockReturnValue({});

    const { getByTestId } = render(<BetDetails2 id="randomId" />);
    expect(getByTestId('common-loader')).toBeInTheDocument();
  });

  it('should render "BetDetailsInfo" for existing "details"', () => {
    (useBetDetails as jest.Mock).mockReturnValue({
      elements: [],
      cardResult: '',
      cardFlag: ''
    });

    const { getByTestId } = render(<BetDetails2 id="randomId" />);
    expect(getByTestId('details-info')).toBeInTheDocument();
  });
});
