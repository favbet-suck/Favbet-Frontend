import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { ExpandedBox } from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({
    t: (key: string) => key
  })
}));

jest.mock('../ExpandedCell', () => ({
  __esModule: true,
  ExpandedCell: jest.fn(() => <div data-testid="expanded-cell" />)
}));

jest.mock('@alf/uikit', () => ({
  Box: ({ children }: { children: ReactNode }) => <div>{children}</div>
}));

describe('libs/bets/src/components/BetDetails2/components/DetailsInfo/components/ExpandedBox', () => {
  it('should render "ExpandedBox"', () => {
    const bet = {
      taxSumIn: 1,
      cardSumIn: 1,
      cardSumOut: 1,
      cardSumWin: 1,
      taxSumOut: 1,
      cardCurrency: 'random-currency'
    };
    const { container } = render(<ExpandedBox bet={bet} />);
    const { ExpandedCell } = jest.requireMock('../ExpandedCell');
    expect(container).toMatchSnapshot();
    expect(ExpandedCell).toHaveBeenCalled();
  });
});
