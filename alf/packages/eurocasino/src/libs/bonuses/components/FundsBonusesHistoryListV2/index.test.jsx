import { render } from '@testing-library/react';
import {
  useBonusesStore,
  useFundsBonusesHistory,
  useFundsBonusesHistoryFetchCallbacks
} from '@namespace/bonuses';
import FundsBonusesHistoryListV2 from './FundsBonusesHistoryListV2';

let mockLoadBonusesHistoryList = jest.fn();
let mockLoadMoreBonusesHistoryList = jest.fn();

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn((key) => key)
  })
}));

jest.mock('@namespace/bonuses', () => ({
  useBonusesStore: jest.fn().mockReturnValue({ ids: [], totalCount: 0 }),
  useFundsBonusesHistory: jest.fn().mockReturnValue([]),
  PWS_BONUS_TYPE: 'pws',
  useFundsBonusesHistoryFetchCallbacks: jest.fn().mockReturnValue({
    loadBonusesHistoryList: mockLoadBonusesHistoryList,
    loadMoreBonusesHistoryList: mockLoadMoreBonusesHistoryList,
    isFetchingMoreBonuses: false,
    isFetchingBonuses: false,
    isInitialLoaded: true
  })
}));

jest.mock('@alf/uikit', () => ({
  Box: ({ children }) => <div>{children}</div>,
  SkeletTable: () => <div data-testid="skelet-table" />
}));

jest.mock('@namespace/account', () => ({
  PersonalOfficeWrapper: ({ children }) => <div>{children}</div>
}));

jest.mock('../../common/BonusListGridWrapper', () => ({
  BonusListGridWrapper: ({ children, ...props }) => (
    <div {...props}>{children}</div>
  )
}));

jest.mock('../../common/BonusesListHeader', () => ({
  BonusesListHeader: ({ title, ...props }) => <div {...props}>{title}</div>
}));

jest.mock('../FundsBonusCard', () => ({ bonusId }) => (
  <div data-testid="bonus-card">{bonusId}</div>
));

jest.mock('../BsBonusCard', () => ({ bonusId }) => (
  <div data-testid="bonus-card">{bonusId}</div>
));

jest.mock('../PwsBonusCard', () => ({ bonusId }) => (
  <div data-testid="bonus-card">{bonusId}</div>
));

jest.mock('../../common/BonusListShowMoreButton', () => ({
  BonusListShowMoreButton: ({ onClick, title }) => (
    <button data-testid="show-more-button" onClick={onClick}>
      {title}
    </button>
  )
}));

describe('libs/bonuses/components/FundsBonusesHistoryListV2', () => {
  beforeEach(() => {
    jest.clearAllMocks();

    mockLoadBonusesHistoryList = jest.fn();
    mockLoadMoreBonusesHistoryList = jest.fn();

    useBonusesStore.mockReturnValue({ ids: [], totalCount: 0 });
    useFundsBonusesHistory.mockReturnValue([]);
    useFundsBonusesHistoryFetchCallbacks.mockReturnValue({
      loadBonusesHistoryList: mockLoadBonusesHistoryList,
      loadMoreBonusesHistoryList: mockLoadMoreBonusesHistoryList,
      isFetchingMoreBonuses: false,
      isFetchingBonuses: false,
      isInitialLoaded: true
    });
  });

  it('displays SkeletTable if bonuses are loading', () => {
    useFundsBonusesHistoryFetchCallbacks.mockReturnValueOnce({
      ...useFundsBonusesHistoryFetchCallbacks(),
      isFetchingBonuses: true
    });

    const { queryByTestId } = render(
      <FundsBonusesHistoryListV2 title="Bonus History" />
    );

    expect(queryByTestId('skelet-table')).toBeInTheDocument();
  });

  it('will call setIsEmptyList if the list is empty and data is loaded', () => {
    const mockSetIsEmpty = jest.fn();
    render(
      <FundsBonusesHistoryListV2
        title="Bonus History"
        setIsEmptyList={mockSetIsEmpty}
      />
    );

    expect(mockSetIsEmpty).toHaveBeenCalled();
  });

  it('does not display the list if there are no bonuses', () => {
    const { container } = render(
      <FundsBonusesHistoryListV2 title="Bonus History" />
    );

    expect(container.firstChild).toBeNull();
  });

  it('renders a list of bonuses if any', () => {
    useFundsBonusesHistory.mockReturnValue([
      { bonusId: 'bonus1', bonusType: 'funds', isBsBonus: false },
      { bonusId: 'bonus2', bonusType: 'funds', isBsBonus: false }
    ]);

    const { getByText, queryAllByTestId } = render(
      <FundsBonusesHistoryListV2 title="Bonus History" />
    );
    const bonusCards = queryAllByTestId('bonus-card');

    expect(getByText('Bonus History')).toBeInTheDocument();
    expect(bonusCards).toHaveLength(2);
    expect(bonusCards[0]).toHaveTextContent('bonus1');
    expect(bonusCards[1]).toHaveTextContent('bonus2');
  });

  it('shows the "Show more" button if there are additional bonuses', () => {
    useBonusesStore.mockReturnValue({ ids: ['bonus1'], totalCount: 2 });

    useFundsBonusesHistory.mockReturnValue([
      { bonusId: 'bonus1', bonusType: 'funds', isBsBonus: false }
    ]);

    const { queryByTestId } = render(
      <FundsBonusesHistoryListV2 title="Bonus History" />
    );

    expect(queryByTestId('show-more-button')).toBeInTheDocument();
  });

  it('calls loadMoreBonusesHistoryList when the "Show more" button is clicked', () => {
    useBonusesStore.mockReturnValue({ ids: ['bonus1'], totalCount: 2 });

    useFundsBonusesHistory.mockReturnValue([
      { bonusId: 'bonus1', bonusType: 'funds', isBsBonus: false }
    ]);

    const { queryByTestId } = render(
      <FundsBonusesHistoryListV2 title="Bonus History" />
    );

    queryByTestId('show-more-button').click();

    expect(mockLoadMoreBonusesHistoryList).toHaveBeenCalled();
  });
});
