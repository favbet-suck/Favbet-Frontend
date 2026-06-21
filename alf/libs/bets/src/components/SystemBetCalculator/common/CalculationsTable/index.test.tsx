import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { CalculationsTable } from './CalculationsTable';

jest.mock('@alf/uikit', () => ({
  AText: () => <div />,
  Box: ({
    children,
    ...props
  }: {
    children: ReactNode;
    'data-testid'?: string;
  }) => <div data-testid={props['data-testid']}>{children}</div>,
  InfoMessage: () => <div />
}));

jest.mock('../TableBody/TableBody', () => ({
  TableBody: () => <div />
}));

describe('bets/components/SystemBetCalculator/CalculationsTable', () => {
  it('should render "over-limit"', () => {
    const props = {
      systemX: 1,
      systemY: 121,
      amount: 100
    };
    const { getByTestId } = render(<CalculationsTable {...props} />);
    const result = getByTestId('over-limit');

    expect(result).toBeInTheDocument();
  });

  it('should render "under-limit"', () => {
    const props = {
      systemX: 1,
      systemY: 3,
      amount: 100
    };
    const { getByTestId } = render(<CalculationsTable {...props} />);
    const result = getByTestId('under-limit');

    expect(result).toBeInTheDocument();
  });
});
