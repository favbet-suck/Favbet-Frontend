import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { ExpandedBox } from './index';

jest.mock('@alf/uikit', () => ({
  Box: ({ children }: { children: ReactNode }) => <div>{children}</div>
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn(() => ({ t: jest.fn() }))
}));

jest.mock('../ExpandedCell', () => ({
  __esModule: true,
  ExpandedCell: jest.fn(() => <div />)
}));

describe('libs/bets/BetDetails/DetailsInfo/ExpandedBox', () => {
  it('should render ExpandedBox content', () => {
    const { container } = render(<ExpandedBox />);
    const { ExpandedCell } = jest.requireMock('../ExpandedCell');

    expect(container).toMatchSnapshot();
    expect(ExpandedCell).toHaveBeenCalled();
  });
});
