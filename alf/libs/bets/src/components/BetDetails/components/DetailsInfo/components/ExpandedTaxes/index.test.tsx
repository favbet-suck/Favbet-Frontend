import { ReactNode, useState } from 'react';
import { render } from '@testing-library/react';
import { ExpandedTaxes } from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useState: jest.fn(() => [false, jest.fn])
}));

jest.mock('@alf/uikit', () => ({
  Box: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  Button: () => null
}));

jest.mock('@namespace/icons2', () => ({
  Icon: () => null
}));

jest.mock('@namespace/device', () => ({
  useResizeObserver: jest.fn(() => [])
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({
    t: (key: string) => key,
    c: { formatCurrency: (value: number) => String(value) }
  })
}));

jest.mock('@namespace/common', () => ({
  Amount: () => null
}));

jest.mock('../ExpandedBox', () => ({
  __esModule: true,
  ExpandedBox: jest.fn(() => <div data-testid="expanded-box" />)
}));

jest.mock('../Cell', () => ({
  __esModule: true,
  Cell: jest.fn(() => null)
}));

describe('libs/bets/BetDetails/DetailsInfo/ExpandedTaxes', () => {
  it('should render ExpandedBox', () => {
    (useState as jest.Mock).mockImplementation(() => [true, jest.fn()]);

    const { getByTestId } = render(<ExpandedTaxes />);
    const { ExpandedBox } = jest.requireMock('../ExpandedBox');
    const { Cell } = jest.requireMock('../Cell');
    const result = getByTestId('expanded-box');

    expect(result).toBeInTheDocument();
    expect(ExpandedBox).toHaveBeenCalled();
    expect(Cell).toHaveBeenCalled();
  });

  it('should not render ExpandedBox', () => {
    (useState as jest.Mock).mockImplementation(() => [false, jest.fn()]);

    const { queryByTestId } = render(<ExpandedTaxes />);
    const result = queryByTestId('expanded-box');

    expect(result).not.toBeInTheDocument();
  });
});
