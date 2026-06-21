import { act, render } from '@testing-library/react';
import { useBonusesStore } from '@namespace/bonuses';
import { useOtherSettings } from '@namespace/cms';
import FreeSpinBonusesList from './FreeSpinBonusesListV2';

let mockLoadBonusesList;
let mockLoadMoreBonusesList;

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useRef: jest.fn().mockReturnValue({ current: '' }),
  useContext: jest
    .fn()
    .mockReturnValue([{ accountStatuses: { isSuspendedUser: true } }, []]),
  useEffect: jest.fn((f) => f()),
  useCallback: jest.fn((val) => val)
}));

jest.mock('@alf/uikit', () => ({
  Box: ({ children }) => <div>{children}</div>,
  SkeletTable: () => <div data-testid="skelet-table" />
}));

jest.mock('@namespace/account', () => ({
  PersonalOfficeWrapper: ({ children }) => <div>{children}</div>
}));

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn(),
  useGetInHouseJackpotSettings: jest.fn().mockReturnValue({})
}));

jest.mock('@namespace/analytics', () => ({
  useLogAmplitude: jest.fn().mockReturnValue(jest.fn()),
  LOG_ACTIONS: {},
  logAction: jest.fn()
}));

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  getSessionStorageValue: jest.fn(),
  useTimeout: jest.fn(),
  scrollTo: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn((key) => key)
  })
}));

jest.mock('@namespace/bonuses', () => {
  mockLoadBonusesList = jest.fn();
  mockLoadMoreBonusesList = jest.fn();
  return {
    useBonusesStore: jest.fn(),
    ACCOUNTING_BONUS_TYPES: {
      ALL: 'ALL',
      FREE_SPIN: 'FREE_SPIN',
      REAL_MONEY: 'REAL_MONEY'
    },
    BONUS_SYSTEM_BONUS_TYPE: 'BONUS_SYSTEM',
    OTHER_BONUS_TYPES: {
      JACKPOT_WINS: 'JACKPOT_WINS'
    },
    freeSpinStates: {
      FREESPIN_POTENCIAL: 5,
      FREESPIN_PROPOSED: 10,
      FREESPIN_WAGERING: 100,
      FREESPIN_ACTVATED: 0,
      FREESPIN_ACCEPT_REQUEST: -1,
      FREESPIN_RELEASED: 1,
      FREESPIN_INCOME_NOT_ACHIEVED: 6,
      FREESPIN_EXPIRED: 2,
      FREESPIN_USED: 7
    },
    useGetBonusesCounters: jest.fn(() => ({})),
    useFreeSpinBonusesFetchCallbacks: jest.fn().mockReturnValue({
      loadBonusesList: mockLoadBonusesList,
      loadMoreBonusesList: mockLoadMoreBonusesList,
      isFetchingBonuses: false,
      isFetchingMoreBonuses: false,
      isInitialLoaded: true
    }),
    bonusesActions: {
      FETCH_WAGER_BONUSES: jest.fn(() => ({})),
      SET_IS_UPDATE_FREE_SPIN_BONUS_LIST: jest.fn(() => ({}))
    }
  };
});

jest.mock('../../common/BonusesListHeader', () => ({
  BonusesListHeader: ({ title }) => <div>{title}</div>
}));

jest.mock('../../common/BonusListShowMoreButton', () => ({
  BonusListShowMoreButton: ({ onClick, title }) => (
    <button data-testid="show-more-button" onClick={onClick}>
      {title}
    </button>
  )
}));

jest.mock('../FreeSpinBonusCard', () =>
  jest.fn(() => <div data-testid="free-spin-bonus-card" />)
);

describe('libs/bonuses/components/FreeSpinBonusesListV2', () => {
  const mockSetIsBonusFetched = jest.fn();
  const mockSetIsEmptyBonusList = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();

    useBonusesStore.mockReturnValue({
      isUpdateFreeSpinBonusList: false,
      freeSpinBonuses: {
        data: {},
        ids: [],
        totalCount: 0
      }
    });

    useOtherSettings.mockReturnValue({
      isPreWagerBonusesEnabled: false
    });
  });

  it('renders without crashing', () => {
    useBonusesStore.mockReturnValue({
      isUpdateFreeSpinBonusList: false,
      freeSpinBonuses: {
        data: {},
        ids: ['bonus1', 'bonus2'],
        totalCount: 0
      }
    });

    const { getByText } = render(
      <FreeSpinBonusesList
        title="Test Title"
        setIsBonusFetched={mockSetIsBonusFetched}
        isBonusFetched={false}
        setIsEmptyBonusList={mockSetIsEmptyBonusList}
      />
    );

    expect(getByText('Test Title')).toBeInTheDocument();
  });

  it('calls loadBonusesList on mount', () => {
    render(
      <FreeSpinBonusesList
        title="Test Title"
        setIsBonusFetched={mockSetIsBonusFetched}
        isBonusFetched={false}
        setIsEmptyBonusList={mockSetIsEmptyBonusList}
      />
    );

    expect(mockLoadBonusesList).toHaveBeenCalledTimes(1);
  });

  it('does not render the list if there are no bonuses', () => {
    const { queryByRole } = render(
      <FreeSpinBonusesList
        title="Test Title"
        setIsBonusFetched={mockSetIsBonusFetched}
        isBonusFetched={false}
        setIsEmptyBonusList={mockSetIsEmptyBonusList}
      />
    );

    expect(queryByRole('list')).not.toBeInTheDocument();
  });

  it('enders the list if bonuses exist', () => {
    useBonusesStore.mockReturnValue({
      isUpdateFreeSpinBonusList: false,
      freeSpinBonuses: {
        data: {
          'bonus-1': { id: 'bonus-1', gameId: 'game-1', state: 'ACTIVE' }
        },
        ids: ['bonus-1'],
        totalCount: 1
      }
    });

    const { getByTestId } = render(
      <FreeSpinBonusesList
        title="Test Title"
        setIsBonusFetched={mockSetIsBonusFetched}
        isBonusFetched={false}
        setIsEmptyBonusList={mockSetIsEmptyBonusList}
      />
    );

    expect(getByTestId('free-spin-bonus-card')).toBeInTheDocument();
  });

  it('calls setIsBonusFetched when bonuses are loaded', () => {
    useBonusesStore.mockReturnValue({
      isUpdateFreeSpinBonusList: false,
      freeSpinBonuses: {
        data: {
          'bonus-1': { id: 'bonus-1', gameId: 'game-1', state: 'ACTIVE' }
        },
        ids: ['bonus-1'],
        totalCount: 1
      }
    });

    render(
      <FreeSpinBonusesList
        title="Test Title"
        setIsBonusFetched={mockSetIsBonusFetched}
        isBonusFetched={false}
        setIsEmptyBonusList={mockSetIsEmptyBonusList}
      />
    );

    expect(mockSetIsBonusFetched).toHaveBeenCalledWith(true);
  });

  it('calls setIsEmptyBonusList if there are no bonuses after loading', () => {
    useBonusesStore.mockReturnValue({
      isUpdateFreeSpinBonusList: false,
      freeSpinBonuses: {
        data: {},
        ids: [],
        totalCount: 0
      }
    });

    render(
      <FreeSpinBonusesList
        title="Test Title"
        setIsBonusFetched={mockSetIsBonusFetched}
        isBonusFetched={true}
        setIsEmptyBonusList={mockSetIsEmptyBonusList}
      />
    );

    expect(mockSetIsEmptyBonusList).toHaveBeenCalledWith(true);
  });

  it('calls loadMoreBonusesList when "Show More" button is clicked', async () => {
    useBonusesStore.mockReturnValue({
      isUpdateFreeSpinBonusList: false,
      freeSpinBonuses: {
        data: {
          'bonus-1': { id: 'bonus-1', gameId: 'game-1', state: 'ACTIVE' }
        },
        ids: ['bonus-1'],
        totalCount: 2
      }
    });

    const { getByText } = render(
      <FreeSpinBonusesList
        title="Test Title"
        setIsBonusFetched={mockSetIsBonusFetched}
        isBonusFetched={false}
        setIsEmptyBonusList={mockSetIsEmptyBonusList}
      />
    );

    act(() => {
      getByText('account.bonusCard.freespins.showMore').click();
    });

    expect(mockLoadMoreBonusesList).toHaveBeenCalledTimes(1);
  });
});
