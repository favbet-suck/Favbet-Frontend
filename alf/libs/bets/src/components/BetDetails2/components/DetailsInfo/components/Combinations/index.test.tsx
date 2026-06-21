import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { Combinations } from './index';

jest.mock('@alf/uikit', () => ({
  AText: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  Box: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  Button: () => <div data-testid="button" />
}));

jest.mock('@namespace/icons2', () => ({ Icon: () => null }));

jest.mock('@namespace/device', () => ({
  useDeviceStore: jest.fn(() => ({
    isMobile: true
  }))
}));

jest.mock('react', () => ({
  ...jest.requireActual('react')
}));

jest.mock('../../../../../../constants', () => ({
  AMOUNT_MULTI_SYSTEM_FIELDS: []
}));

jest.mock('../../../../utils/parseMultiSystemDetails', () => ({
  __esModule: true,
  parseMultiSystemDetails: jest.fn(() => [])
}));
jest.mock('../ExpandedMultiSystemCell', () => ({
  __esModule: true,
  ExpandedMultiSystemCell: () => null
}));

jest.mock('../../../../../../store', () => ({
  betsActions: {
    FETCH_BETS_CASINO_HISTORY: jest.fn(),
    FETCH_FILTER_DATA: jest.fn(),
    FETCH_BET_DETAILS: jest.fn()
  },
  useMultiSystemDetails: jest.fn().mockReturnValue({})
}));

describe('libs/bets/src/components/BetDetails2/components/DetailsInfo/components/Combinations', () => {
  it('should render bid-type', () => {
    const { queryByText } = render(
      <Combinations cardId="" sBidTypes={['random-bid-type']} />
    );
    const result = queryByText('random-bid-type');

    expect(result).toBeInTheDocument();
  });

  it('should render bid-type', () => {
    const { getByTestId } = render(
      <Combinations
        cardId=""
        sBidTypes={['random-bid-type']}
        isExpandedMultiSystem={true}
      />
    );
    const result = getByTestId('button');

    expect(result).toBeInTheDocument();
  });
});
