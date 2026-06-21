import { render } from '@testing-library/react';
import {
  useBonusesStore,
  useFreeSpinBonusesHistoryFetchCallbacks
} from '@namespace/bonuses';
import FreeSpinBonusesHistoryListV2 from './FreeSpinBonusesHistoryListV2';

let mockLoadBonusesHistoryList;
let mockLoadMoreBonusesHistoryList;

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useEffect: jest.fn((f) => f())
}));

jest.mock('@alf/uikit', () => ({
  Box: ({ children }) => <div>{children}</div>,
  SkeletTable: () => <div data-testid="skelet-table" />
}));

jest.mock('@namespace/account', () => ({
  PersonalOfficeWrapper: ({ children }) => <div>{children}</div>
}));

jest.mock('@namespace/bonuses', () => {
  mockLoadBonusesHistoryList = jest.fn();
  mockLoadMoreBonusesHistoryList = jest.fn();
  return {
    useBonusesStore: jest.fn().mockReturnValue({ ids: [], totalCount: 0 }),
    useFreeSpinBonusesHistoryFetchCallbacks: jest.fn().mockReturnValue({
      loadBonusesHistoryList: mockLoadBonusesHistoryList,
      loadMoreBonusesHistoryList: mockLoadMoreBonusesHistoryList,
      isFetchingMoreBonuses: false,
      isFetchingBonuses: false,
      isInitialLoaded: true
    })
  };
});

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn((key) => key)
  })
}));

jest.mock('../../common/BonusesListHeader', () => ({
  BonusesListHeader: ({ title }) => <div>{title}</div>
}));

jest.mock('../../common/BonusListShowMoreButton', () => ({
  BonusListShowMoreButton: ({ onClick }) => (
    <button data-testid="show-more-button" onClick={onClick}>
      Show More
    </button>
  )
}));

jest.mock('../FreeSpinBonusCard', () =>
  jest.fn(() => <div data-testid="free-spin-bonus-card" />)
);

describe('libs/bonuses/components/FreeSpinBonusesHistoryListV2', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('Calls loadBonusesHistoryList on mount', () => {
    render(<FreeSpinBonusesHistoryListV2 title="Test Title" />);
    expect(mockLoadBonusesHistoryList).toHaveBeenCalledTimes(1);
  });

  it('Renders SkeletTable when isFetchingBonuses is true', () => {
    useFreeSpinBonusesHistoryFetchCallbacks.mockReturnValue({
      loadBonusesHistoryList: mockLoadBonusesHistoryList,
      loadMoreBonusesHistoryList: mockLoadMoreBonusesHistoryList,
      isFetchingMoreBonuses: false,
      isFetchingBonuses: true,
      isInitialLoaded: false
    });

    const { getByTestId } = render(
      <FreeSpinBonusesHistoryListV2 title="Test Title" />
    );
    expect(getByTestId('skelet-table')).toBeInTheDocument();
  });

  it('Calls setIsEmptyList when bonusesIds is empty and list is loaded', () => {
    const mockSetIsEmptyList = jest.fn();
    useBonusesStore.mockReturnValue({ ids: [], totalCount: 0 });
    useFreeSpinBonusesHistoryFetchCallbacks.mockReturnValue({
      loadBonusesHistoryList: mockLoadBonusesHistoryList,
      loadMoreBonusesHistoryList: mockLoadMoreBonusesHistoryList,
      isFetchingMoreBonuses: false,
      isFetchingBonuses: true,
      isInitialLoaded: true
    });

    render(
      <FreeSpinBonusesHistoryListV2
        title="Test Title"
        setIsEmptyList={mockSetIsEmptyList}
      />
    );
    expect(mockSetIsEmptyList).toHaveBeenCalledTimes(1);
  });

  it('Renders list of FreeSpinBonusCard when bonuses are available', () => {
    useBonusesStore.mockReturnValue({
      ids: ['bonus1', 'bonus2'],
      totalCount: 2
    });
    useFreeSpinBonusesHistoryFetchCallbacks.mockReturnValue({
      loadBonusesHistoryList: mockLoadBonusesHistoryList,
      loadMoreBonusesHistoryList: mockLoadMoreBonusesHistoryList,
      isFetchingMoreBonuses: false,
      isFetchingBonuses: false,
      isInitialLoaded: true
    });

    const { queryAllByTestId } = render(
      <FreeSpinBonusesHistoryListV2 title="Test Title" />
    );

    expect(queryAllByTestId('free-spin-bonus-card')).toHaveLength(2);
  });

  it('Calls loadMoreBonusesHistoryList when clicking Show More button', () => {
    useBonusesStore.mockReturnValue({
      ids: ['bonus1'],
      totalCount: 2
    });

    useFreeSpinBonusesHistoryFetchCallbacks.mockReturnValue({
      loadBonusesHistoryList: mockLoadBonusesHistoryList,
      loadMoreBonusesHistoryList: mockLoadMoreBonusesHistoryList,
      isFetchingMoreBonuses: false,
      isFetchingBonuses: false,
      isInitialLoaded: false
    });

    const { queryByTestId } = render(
      <FreeSpinBonusesHistoryListV2 title="Test Title" />
    );

    queryByTestId('show-more-button').click();

    expect(mockLoadMoreBonusesHistoryList).toHaveBeenCalledTimes(1);
  });

  it('Does not render Show More button if totalCount is not greater than bonusesIds.length', () => {
    useBonusesStore.mockReturnValue({
      ids: ['bonus1', 'bonus2'],
      totalCount: 2
    });

    const { queryByTestId } = render(
      <FreeSpinBonusesHistoryListV2 title="Test Title" />
    );

    expect(queryByTestId('show-more-button')).not.toBeInTheDocument();
  });
});
