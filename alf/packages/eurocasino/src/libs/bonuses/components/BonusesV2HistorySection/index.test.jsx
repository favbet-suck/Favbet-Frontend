import { act, render } from '@testing-library/react';
import { COMPONENTS_TYPES, useComponentConfig } from '@namespace/cms';
import { BonusesV2HistorySection } from './index';

jest.mock('../BonusHunterWrapper', () => ({
  BonusHunterWrapper: ({ children, ...props }) => (
    <div {...props}>{children}</div>
  )
}));

jest.mock('../EmptyBonusList', () => ({
  EmptyBonusList: ({ isHistory }) => (
    <div data-testid="empty-bonus-list">{isHistory && 'History'}</div>
  )
}));

jest.mock('../FreeSpinBonusesHistoryListV2', () => ({ setIsEmptyList }) => (
  <div data-testid="free-spin-bonus" onClick={() => setIsEmptyList()} />
));

jest.mock('../FundsBonusesHistoryListV2', () => ({ setIsEmptyList }) => (
  <div data-testid="funds-bonus" onClick={() => setIsEmptyList()} />
));

jest.mock('@alf/uikit', () => ({
  AText: ({ children }) => <div>{children}</div>,
  Box: ({ children, ...props }) => <div {...props}>{children}</div>
}));

jest.mock('@namespace/cms', () => ({
  useComponentConfig: jest.fn(),
  COMPONENTS_TYPES: {
    FUNDS_BONUSES_HISTORY_LIST: 'FUNDS_BONUSES_HISTORY_LIST',
    FREE_SPIN_BONUSES_HISTORY_LIST: 'FREE_SPIN_BONUSES_HISTORY_LIST'
  },
  useOtherSettings: jest.fn().mockReturnValue({})
}));

describe('BonusesV2HistorySection component', () => {
  it('Renders EmptyBonusList when there are no bonuses', () => {
    useComponentConfig.mockReturnValue({
      bonusesComponents: [
        { type: COMPONENTS_TYPES.FUNDS_BONUSES_HISTORY_LIST, config: {} },
        { type: COMPONENTS_TYPES.FREE_SPIN_BONUSES_HISTORY_LIST, config: {} }
      ]
    });
    const { queryByTestId } = render(<BonusesV2HistorySection />);

    expect(queryByTestId('empty-bonus-list')).not.toBeInTheDocument();
    act(() => {
      queryByTestId('funds-bonus').click();
      queryByTestId('free-spin-bonus').click();
    });
    expect(queryByTestId('empty-bonus-list')).toBeInTheDocument();
  });

  it('Renders FundsBonusesHistoryListV2 and FreeSpinBonusesHistoryListV2 when bonuses exist', () => {
    useComponentConfig.mockReturnValue({
      bonusesComponents: [
        { type: COMPONENTS_TYPES.FUNDS_BONUSES_HISTORY_LIST, config: {} },
        { type: COMPONENTS_TYPES.FREE_SPIN_BONUSES_HISTORY_LIST, config: {} }
      ]
    });

    const { queryByTestId } = render(<BonusesV2HistorySection />);

    expect(queryByTestId('funds-bonus')).toBeInTheDocument();
    expect(queryByTestId('free-spin-bonus')).toBeInTheDocument();
    expect(queryByTestId('empty-bonus-list')).not.toBeInTheDocument();
  });

  it('Switches to EmptyBonusList when all bonuses are marked as empty', () => {
    useComponentConfig.mockReturnValue({
      bonusesComponents: [
        { type: COMPONENTS_TYPES.FUNDS_BONUSES_HISTORY_LIST, config: {} },
        { type: COMPONENTS_TYPES.FREE_SPIN_BONUSES_HISTORY_LIST, config: {} }
      ]
    });

    const { queryByTestId } = render(<BonusesV2HistorySection />);

    expect(queryByTestId('empty-bonus-list')).not.toBeInTheDocument();

    act(() => {
      queryByTestId('funds-bonus').click();
      queryByTestId('free-spin-bonus').click();
    });

    expect(queryByTestId('empty-bonus-list')).toBeInTheDocument();
    expect(queryByTestId('funds-bonus')).not.toBeInTheDocument();
    expect(queryByTestId('free-spin-bonus')).not.toBeInTheDocument();
  });
});
