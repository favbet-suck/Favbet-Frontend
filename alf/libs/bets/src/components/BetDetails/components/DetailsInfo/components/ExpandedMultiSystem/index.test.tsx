import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { ExpandedMultiSystem } from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn(() => {
    return [undefined, { FETCH_BET_DETAILS: jest.fn() }];
  })
}));

jest.mock('@namespace/device', () => ({
  useDeviceStore: jest.fn(() => ({
    isMobile: false
  }))
}));

jest.mock('@alf/uikit', () => ({
  AText: () => null,
  Box: ({ children }: { children: ReactNode }) => <>{children}</>,
  Button: () => <div data-testid="expanded-multi-system" />
}));

jest.mock('../ExpandedMultiSystemCell', () => () => (
  <div data-testid="system-cell" />
));

jest.mock('../../../../../../store', () => ({
  betsActions: {
    FETCH_BETS_CASINO_HISTORY: jest.fn(),
    FETCH_FILTER_DATA: jest.fn(),
    FETCH_BET_DETAILS: jest.fn()
  },
  useMultiSystemDetails: jest.fn().mockReturnValue({})
}));

describe('libs/bets/BetDetails/DetailsInfo/ExpandedMultiSystem', () => {
  it('should render sBidType', () => {
    const { getByTestId } = render(
      <ExpandedMultiSystem isExpandedMultiSystem={true} />
    );
    const result = getByTestId('expanded-multi-system');

    expect(result).toBeInTheDocument();
  });
});
