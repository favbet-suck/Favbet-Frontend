import '@testing-library/jest-dom';

import { render } from '@testing-library/react';
import { useAccountStatuses, useUserStore } from '@namespace/user/src/store';
import { BonusHunterWrapper } from './index';

jest.mock('@namespace/user/src/store', () => {
  const actual = jest.requireActual('@namespace/user/src/store');
  return {
    ...actual,
    useAccountStatuses: jest.fn()
  };
});

jest.mock('./BonusHunterBlock', () => ({
  BonusHunterBlock: () => <div data-testid="bonus-hunter-block" />
}));

describe('libs/bonuses/components/BonusHunterWrapper', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('Render children if user is not BonusHunter', () => {
    useUserStore.setState({
      accountStatuses: {
        isBonusHunter: false
      }
    });

    useAccountStatuses.mockReturnValue({
      isBonusHunter: false
    });

    const { getByTestId, queryByTestId } = render(
      <BonusHunterWrapper>
        <span data-testid="child">Child Content</span>
      </BonusHunterWrapper>
    );

    expect(getByTestId('child')).toBeInTheDocument();
    expect(queryByTestId('bonus-hunter-block')).not.toBeInTheDocument();
  });

  it('Render BonusHunterBlock if user is BonusHunter', () => {
    useUserStore.setState({
      accountStatuses: {
        isBonusHunter: true
      }
    });

    useAccountStatuses.mockReturnValue({
      isBonusHunter: true
    });

    const { queryByTestId } = render(
      <BonusHunterWrapper>
        <span data-testid="child">Child Content</span>
      </BonusHunterWrapper>
    );

    expect(queryByTestId('child')).not.toBeInTheDocument();
    expect(queryByTestId('bonus-hunter-block')).toBeInTheDocument();
  });
});
