import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { ExpandedCell } from './index';

jest.mock('@alf/uikit', () => ({
  Box: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  AText: () => null
}));

jest.mock('@namespace/common', () => ({
  Amount: () => <div data-testid="amount" />
}));

describe('libs/bets/src/components/BetDetails2/components/DetailsInfo/components/ExpandedCell', () => {
  it('should render "ExpandedCell"', () => {
    const props = {
      header: 'random-header',
      data: 'random-data',
      currency: 'random-currency'
    };
    const { container } = render(<ExpandedCell {...props} />);

    expect(container).toMatchSnapshot();
  });
});
