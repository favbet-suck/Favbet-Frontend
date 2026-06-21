import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { ExpandedCell } from './index';

jest.mock('@alf/uikit', () => ({
  Box: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  AText: ({ children }: { children: ReactNode }) => <div>{children}</div>
}));

jest.mock('@namespace/common', () => ({
  Amount: () => <div />
}));

describe('libs/bets/BetDetails/DetailsInfo/ExpandedCell', () => {
  it('should render ExpandedCell content', () => {
    const { container } = render(<ExpandedCell header="" data="" />);

    expect(container).toMatchSnapshot();
  });
});
