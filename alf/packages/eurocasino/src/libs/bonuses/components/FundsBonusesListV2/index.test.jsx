import { render } from '@testing-library/react';
import {
  useFundsBonuses,
  useFundsBonusesFetchCallbacks
} from '@namespace/bonuses';
import { useOtherSettings } from '@namespace/cms';
import FundsBonusesList from './FundsBonusesListV2';

let mockLoadBonusesList = jest.fn();
let mockLoadMoreBonusesList = jest.fn();
let mockSetIsEmptyBonusList = jest.fn();
let mockSetIsBonusFetched = jest.fn();

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn((key) => key)
  })
}));

jest.mock('@namespace/analytics', () => ({
  LOG_ACTIONS: {
    PROFILE_BONUS: 'profile_bonus'
  },
  logAction: jest.fn()
}));

jest.mock('@namespace/helpers', () => ({
  scrollTo: jest.fn(),
  useTimeout: jest.fn()
}));

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn(),
  useGetInHouseJackpotSettings: jest.fn().mockReturnValue({
    isJackpotBonusTabEnabled: false
  })
}));

jest.mock('@namespace/bonuses', () => ({
  useBonusesStore: jest.fn().mockReturnValue({
    isUpdateFundsBonusList: false,
    crmFundsBonuses: { ids: ['bonus1'], totalCount: 2 }
  }),
  useFundsBonuses: jest.fn(),
  ACCOUNTING_BONUS_TYPES: {
    ALL: 'ALL',
    FREE_SPIN: 'FREE_SPIN',
    REAL_MONEY: 'REAL_MONEY'
  },
  ACTIVATION_CHECK_DELAY: 3000,
  BONUS_SYSTEM_BONUS_TYPE: 'BONUS_SYSTEM',
  PWS_BONUS_TYPE: 'pws',
  OTHER_BONUS_TYPES: {
    JACKPOT_WINS: 'JACKPOT_WINS'
  },
  fundsStates: {
    BONUS_POTENCIAL: 0,
    BONUS_PROPOSED: 1,
    BONUS_WAGERING: 100,
    BONUS_ACTVATED: 2,
    BONUS_RELEASED: 3,
    BONUS_INCOME_NOT_ACHIEVED: 8,
    BONUS_OUTPUT_NOT_ACHIEVED: 9,
    BONUS_WASNOT_ACTIVATED: 10,
    PROPOSED_ACCEPT_REQUEST_BY_GAMER: -1
  },
  MAX_ACTIVATION_CHECK_ATTEMPT: 2,
  useIsBsWagerBonusActive: jest.fn().mockReturnValue(false),
  useGetBonusesCounters: jest.fn(() => jest.fn()),
  useFundsBonusesFetchCallbacks: jest.fn().mockReturnValue({
    loadBonusesList: mockLoadBonusesList,
    loadMoreBonusesList: mockLoadMoreBonusesList,
    isFetchingBonuses: false,
    isFetchingMoreBonuses: false,
    isInitialLoaded: true
  }),
  bonusesActions: {
    SET_IS_UPDATE_FUNDS_BONUS_LIST: jest.fn()
  }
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

describe('libs/bonuses/components/FundsBonusesListV2', () => {
  beforeEach(() => {
    jest.clearAllMocks();

    mockLoadBonusesList = jest.fn();
    mockLoadMoreBonusesList = jest.fn();
    mockSetIsEmptyBonusList = jest.fn();
    mockSetIsBonusFetched = jest.fn();

    useOtherSettings.mockReturnValue({
      isPreWagerBonusesEnabled: false
    });

    useFundsBonuses.mockReturnValue([
      { bonusId: 'bonus1', bonusType: 'funds', isBsBonus: false }
    ]);

    useFundsBonusesFetchCallbacks.mockReturnValue({
      loadBonusesList: mockLoadBonusesList,
      loadMoreBonusesList: mockLoadMoreBonusesList,
      isFetchingBonuses: false,
      isFetchingMoreBonuses: false,
      isInitialLoaded: true
    });
  });

  it('displays SkeletTable if bonuses are loading', () => {
    useFundsBonusesFetchCallbacks.mockReturnValueOnce({
      ...useFundsBonusesFetchCallbacks(),
      isFetchingBonuses: true
    });

    const { queryByTestId } = render(
      <FundsBonusesList
        title="Bonus List"
        setIsBonusFetched={mockSetIsBonusFetched}
        isBonusFetched={true}
      />
    );

    expect(queryByTestId('skelet-table')).toBeInTheDocument();
  });

  it('will call setIsBonusFetched if bonuses are available', () => {
    render(
      <FundsBonusesList
        title="Bonus List"
        setIsBonusFetched={mockSetIsBonusFetched}
        isBonusFetched={false}
      />
    );

    expect(mockSetIsBonusFetched).toHaveBeenCalledWith(true);
  });

  it('will call setIsEmptyBonusList(true) if there are no bonuses after loading', () => {
    useFundsBonuses.mockReturnValue([]);
    render(
      <FundsBonusesList
        title="Bonus List"
        setIsBonusFetched={mockSetIsBonusFetched}
        isBonusFetched={true}
        setIsEmptyBonusList={mockSetIsEmptyBonusList}
      />
    );

    expect(mockSetIsEmptyBonusList).toHaveBeenCalledWith(true);
  });

  it('does not display the list if there are no bonuses', () => {
    useFundsBonuses.mockReturnValue([]);
    const { container } = render(<FundsBonusesList title="Bonus List" />);

    expect(container.firstChild).toBeNull();
  });

  it('renders a list of bonuses if any', () => {
    useFundsBonuses.mockReturnValue([
      { bonusId: 'bonus1', bonusType: 'funds', isBsBonus: false },
      { bonusId: 'bonus2', bonusType: 'funds', isBsBonus: false }
    ]);

    const { getByText, queryAllByTestId } = render(
      <FundsBonusesList
        title="Bonus List"
        setIsBonusFetched={mockSetIsBonusFetched}
        isBonusFetched={true}
      />
    );

    expect(getByText('Bonus List')).toBeInTheDocument();

    const bonusCards = queryAllByTestId('bonus-card');
    expect(bonusCards).toHaveLength(2);
    expect(bonusCards[0]).toHaveTextContent('bonus1');
    expect(bonusCards[1]).toHaveTextContent('bonus2');
  });

  it('shows the "Show more" button if there are additional bonuses', () => {
    const { getByTestId } = render(
      <FundsBonusesList
        title="Bonus List"
        setIsBonusFetched={mockSetIsBonusFetched}
        isBonusFetched={true}
      />
    );

    expect(getByTestId('show-more-button')).toBeInTheDocument();
  });

  it('calls loadMoreBonusesList when the "Show more" button is clicked', () => {
    const { getByTestId } = render(
      <FundsBonusesList
        title="Bonus List"
        setIsBonusFetched={mockSetIsBonusFetched}
        isBonusFetched={true}
      />
    );

    getByTestId('show-more-button').click();

    expect(mockLoadMoreBonusesList).toHaveBeenCalled();
  });
});
