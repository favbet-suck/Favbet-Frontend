import { render } from '@testing-library/react';
import {
  useFundsBonuses,
  useFundsBonusesFetchCallbacks
} from '@namespace/bonuses';
import { useOtherSettings } from '@namespace/cms';
import FundsBonusesList from './FundsBonusesListV2';

let mockLoadBonusesList;
let mockLoadMoreBonusesList;
let mockSetIsEmptyBonusList;
let mockSetIsBonusFetched;

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn((key) => key)
  })
}));

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn(),
  useGetInHouseJackpotSettings: jest.fn().mockReturnValue({})
}));

jest.mock('@namespace/bonuses', () => {
  mockLoadBonusesList = jest.fn();
  mockLoadMoreBonusesList = jest.fn();

  return {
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
    OTHER_BONUS_TYPES: {
      JACKPOT_WINS: 'JACKPOT_WINS'
    },
    PWS_BONUS_TYPE: 'freespin',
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
    useIsBsWagerBonusActive: jest.fn(),
    useGetBonusesCounters: jest.fn(() => ({})),
    useFundsBonusesFetchCallbacks: jest.fn().mockReturnValue({
      loadBonusesList: mockLoadBonusesList,
      loadMoreBonusesList: mockLoadMoreBonusesList,
      isFetchingBonuses: false,
      isFetchingMoreBonuses: false,
      isInitialLoaded: true
    }),
    bonusesActions: {
      SET_IS_UPDATE_FUNDS_BONUS_LIST: jest.fn(() => ({}))
    },
    progressBarStates: {
      ACTIVE: 'active',
      DISABLED: 'disabled',
      NOT_ACTIVE: 'notActive',
      EXPIRED: 'expired',
      COMPLETED: 'completed'
    }
  };
});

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

jest.mock('../FundsBonusCard', () => ({ bonusId, onAccept, onWagerAccept }) => (
  <div data-testid="funds-bonus-card" data-bonus-id={bonusId}>
    <button onClick={onAccept}>Accept</button>
    <button onClick={onWagerAccept}>Wager Accept</button>
  </div>
));
jest.mock(
  '../PwsBonusCard',
  () =>
    ({ bonusId, onAccept, onWagerAccept, isThereActiveBonus }) => (
      <div data-testid="pws-bonus-card" data-bonus-id={bonusId}>
        <button onClick={onAccept}>Accept</button>
        <button onClick={onWagerAccept}>Wager Accept</button>
        <div data-testid="active-bonus">{isThereActiveBonus?.toString()}</div>
      </div>
    )
);
jest.mock(
  '../BsBonusCard',
  () =>
    ({ bonusId, onAccept, onWagerAccept, isThereActiveBonus }) => (
      <div data-testid="bs-bonus-card" data-bonus-id={bonusId}>
        <button onClick={onAccept}>Accept</button>
        <button onClick={onWagerAccept}>Wager Accept</button>
        <div data-testid="active-bonus">{isThereActiveBonus?.toString()}</div>
      </div>
    )
);

jest.mock('../../common/BonusListShowMoreButton', () => ({
  BonusListShowMoreButton: ({ onClick, title }) => (
    <button data-testid="show-more-button" onClick={onClick}>
      {title}
    </button>
  )
}));

describe('libs/bonuses/components/FundsBonusesListV2', () => {
  beforeEach(() => {
    mockSetIsEmptyBonusList = jest.fn();
    mockSetIsBonusFetched = jest.fn();

    useOtherSettings.mockReturnValue({
      isPreWagerBonusesEnabled: false
    });

    useFundsBonuses.mockReturnValue([{ bonusId: 'bonus1', isBsBonus: false }]);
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

  it('renders a list of CRM funds bonuses', () => {
    useFundsBonuses.mockReturnValue([
      { bonusId: 'bonus1', isBsBonus: false },
      { bonusId: 'bonus2', isBsBonus: false }
    ]);

    const { getByText, queryAllByTestId } = render(
      <FundsBonusesList
        title="Bonus List"
        setIsBonusFetched={mockSetIsBonusFetched}
        isBonusFetched={true}
      />
    );

    expect(getByText('Bonus List')).toBeInTheDocument();

    const bonusCards = queryAllByTestId('funds-bonus-card');
    expect(bonusCards).toHaveLength(2);
    expect(bonusCards[0]).toHaveAttribute('data-bonus-id', 'bonus1');
    expect(bonusCards[1]).toHaveAttribute('data-bonus-id', 'bonus2');
  });

  it('renders PWS bonus cards correctly', () => {
    useFundsBonuses.mockReturnValue([
      { bonusId: 'pws1', bonusType: 'freespin', isBsBonus: true }
    ]);

    const { queryAllByTestId } = render(
      <FundsBonusesList
        title="Bonus List"
        setIsBonusFetched={mockSetIsBonusFetched}
        isBonusFetched={true}
      />
    );

    const pwsCards = queryAllByTestId('pws-bonus-card');
    expect(pwsCards).toHaveLength(1);
    expect(pwsCards[0]).toHaveAttribute('data-bonus-id', 'pws1');
  });

  it('renders BS bonus cards correctly', () => {
    useFundsBonuses.mockReturnValue([
      { bonusId: 'bs1', bonusType: 'prewager', isBsBonus: true }
    ]);

    const { queryAllByTestId } = render(
      <FundsBonusesList
        title="Bonus List"
        setIsBonusFetched={mockSetIsBonusFetched}
        isBonusFetched={true}
      />
    );

    const bsCards = queryAllByTestId('bs-bonus-card');
    expect(bsCards).toHaveLength(1);
    expect(bsCards[0]).toHaveAttribute('data-bonus-id', 'bs1');
  });

  it('renders mixed bonus types correctly', () => {
    useFundsBonuses.mockReturnValue([
      { bonusId: 'funds1', isBsBonus: false },
      { bonusId: 'pws1', bonusType: 'freespin', isBsBonus: true },
      { bonusId: 'bs1', bonusType: 'prewager', isBsBonus: true },
      { bonusId: 'funds2', isBsBonus: false }
    ]);

    const { queryAllByTestId } = render(
      <FundsBonusesList
        title="Bonus List"
        setIsBonusFetched={mockSetIsBonusFetched}
        isBonusFetched={true}
      />
    );

    const fundsCards = queryAllByTestId('funds-bonus-card');
    const pwsCards = queryAllByTestId('pws-bonus-card');
    const bsCards = queryAllByTestId('bs-bonus-card');

    expect(fundsCards).toHaveLength(2);
    expect(pwsCards).toHaveLength(1);
    expect(bsCards).toHaveLength(1);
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
