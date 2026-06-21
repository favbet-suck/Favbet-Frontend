import { ReactNode } from 'react';
import { render } from '@testing-library/react';
import { ExpandedMultiSystemCell } from './index';

jest.mock('@alf/uikit', () => ({
  AText: () => null,
  Box: ({ children }: { children: ReactNode }) => <>{children}</>
}));

jest.mock('@namespace/common', () => ({
  Amount: () => <div data-testid="amount" />
}));

describe('libs/bets/BetDetails/DetailsInfo/ExpandedMultiSystemCell', () => {
  it('should render Amount', () => {
    const { getByTestId } = render(
      <ExpandedMultiSystemCell data={['']} amountField={true} />
    );
    const result = getByTestId('amount');

    expect(result).toBeInTheDocument();
  });

  it('should not render Amount', () => {
    const { queryByTestId } = render(
      <ExpandedMultiSystemCell data={['']} amountField={false} />
    );
    const result = queryByTestId('amount');

    expect(result).not.toBeInTheDocument();
  });
});
