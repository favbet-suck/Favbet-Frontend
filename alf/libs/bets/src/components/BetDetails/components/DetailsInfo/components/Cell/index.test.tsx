import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { Cell } from './index';

jest.mock('@alf/uikit', () => ({
  Box: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  AText: () => null
}));

describe('libs/bets/BetDetails/Cell', () => {
  it('should render Cell content', () => {
    const { container } = render(<Cell header="header" data="2$" />);

    expect(container).toMatchSnapshot();
  });
});
