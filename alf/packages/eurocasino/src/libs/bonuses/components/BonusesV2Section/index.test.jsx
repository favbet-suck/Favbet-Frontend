import { act, fireEvent, render } from '@testing-library/react';
import { COMPONENTS_TYPES, useComponentConfig } from '@namespace/cms';
import { BonusesV2Section } from './index';

jest.mock('@alf/uikit', () => ({
  AText: ({ children }) => <div>{children}</div>,
  Box: ({ children, ...props }) => <div {...props}>{children}</div>
}));

jest.mock('@namespace/cms', () => ({
  useComponentConfig: jest.fn(),
  COMPONENTS_TYPES: {
    FUNDS_BONUSES_LIST: 'FUNDS_BONUSES_LIST',
    FREE_SPIN_BONUSES_LIST: 'FREE_SPIN_BONUSES_LIST'
  },
  useOtherSettings: jest.fn().mockReturnValue({})
}));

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

jest.mock('../HistoryButton', () => ({
  HistoryButton: ({ title }) => <div data-testid="history-button">{title}</div>
}));

jest.mock('../../hooks', () => ({
  useLoadAllBonusCounters: jest.fn()
}));

jest.mock('../PromoCode', () => ({
  PromoCode: () => <div data-testid="promo-code" />
}));

jest.mock(
  '../FreeSpinBonusesListV2',
  () =>
    ({ setIsEmptyBonusList, setIsBonusFetched }) => (
      <div
        data-testid="free-spin-bonus"
        onClick={() => {
          setIsEmptyBonusList();
        }}
        onDoubleClick={() => {
          setIsBonusFetched(true);
        }}
      />
    )
);

jest.mock(
  '../FundsBonusesListV2',
  () =>
    ({ setIsEmptyBonusList, setIsBonusFetched }) => (
      <div
        data-testid="funds-bonus"
        onClick={() => {
          setIsEmptyBonusList();
        }}
        onDoubleClick={() => {
          setIsBonusFetched(true);
        }}
      />
    )
);

describe('libs/bonuses/components/BonusesV2Section', () => {
  it('Renders EmptyBonusList when there are no bonuses', () => {
    useComponentConfig.mockReturnValue({
      bonusesComponents: [
        { type: COMPONENTS_TYPES.FUNDS_BONUSES_LIST, config: {} },
        { type: COMPONENTS_TYPES.FREE_SPIN_BONUSES_LIST, config: {} }
      ]
    });

    const { queryByTestId } = render(<BonusesV2Section />);

    expect(queryByTestId('empty-bonus-list')).not.toBeInTheDocument();
    act(() => {
      queryByTestId('funds-bonus').click();
      queryByTestId('free-spin-bonus').click();
    });
    expect(queryByTestId('empty-bonus-list')).toBeInTheDocument();
  });

  it('Renders FundsBonusesListV2 and FreeSpinBonusesListV2 when bonuses exist', () => {
    useComponentConfig.mockReturnValue({
      bonusesComponents: [
        { type: COMPONENTS_TYPES.FUNDS_BONUSES_LIST, config: {} },
        { type: COMPONENTS_TYPES.FREE_SPIN_BONUSES_LIST, config: {} }
      ]
    });

    const { queryByTestId } = render(<BonusesV2Section />);

    expect(queryByTestId('funds-bonus')).toBeInTheDocument();
    expect(queryByTestId('free-spin-bonus')).toBeInTheDocument();
    expect(queryByTestId('empty-bonus-list')).not.toBeInTheDocument();
  });

  it('Switches to EmptyBonusList when all bonuses are marked as empty', () => {
    useComponentConfig.mockReturnValue({
      bonusesComponents: [
        { type: COMPONENTS_TYPES.FUNDS_BONUSES_LIST, config: {} },
        { type: COMPONENTS_TYPES.FREE_SPIN_BONUSES_LIST, config: {} }
      ]
    });

    const { queryByTestId } = render(<BonusesV2Section />);

    expect(queryByTestId('funds-bonus')).toBeInTheDocument();
    expect(queryByTestId('free-spin-bonus')).toBeInTheDocument();
    expect(queryByTestId('empty-bonus-list')).not.toBeInTheDocument();

    act(() => {
      queryByTestId('funds-bonus').click();
      queryByTestId('free-spin-bonus').click();
    });

    expect(queryByTestId('empty-bonus-list')).toBeInTheDocument();
    expect(queryByTestId('funds-bonus')).not.toBeInTheDocument();
    expect(queryByTestId('free-spin-bonus')).not.toBeInTheDocument();
  });

  it('Renders HistoryButton when isBonusFetched is true', () => {
    useComponentConfig.mockReturnValue({
      bonusesComponents: [
        { type: COMPONENTS_TYPES.FUNDS_BONUSES_LIST, config: {} },
        { type: COMPONENTS_TYPES.FREE_SPIN_BONUSES_LIST, config: {} }
      ]
    });

    const { queryByTestId } = render(<BonusesV2Section />);

    expect(queryByTestId('history-button')).not.toBeInTheDocument();

    act(() => {
      fireEvent.dblClick(queryByTestId('funds-bonus'));
      fireEvent.dblClick(queryByTestId('free-spin-bonus'));
    });

    expect(queryByTestId('history-button')).toBeInTheDocument();
  });
});
