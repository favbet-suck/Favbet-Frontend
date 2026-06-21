import { act, render } from '@testing-library/react';
import { FundsCrmBonusDetails } from './index';

let mockAcceptBonus;
let mockLoadBonusDetails;

jest.mock('@namespace/cms', () => ({
  useComponentConfig: jest.fn().mockReturnValue({ isHeaderBackShow: true }),
  useGeneralRoutes: jest.fn(() => ({
    fundsBonusList: '/funds-bonus-list'
  }))
}));

jest.mock('@namespace/bonuses', () => {
  mockLoadBonusDetails = jest.fn();

  return {
    ACTIVATION_CHECK_DELAY: 3000,
    bonusTab: {
      bonus: 'bonus',
      casino: 'casino',
      riskFree: 'riskfree'
    },
    fundsAggregatedStatusesMap: {
      new: 'new',
      proposed: 'proposed'
    },
    MAX_ACTIVATION_CHECK_ATTEMPT: 2,
    useCrmBonusDetailsFetchCallback: jest.fn().mockReturnValue({
      isFetchingDetails: false,
      loadBonusDetails: mockLoadBonusDetails
    }),
    useFundsBonus: jest.fn(() => ({
      state: 'proposed',
      bonusName: 'Понеділок 30%',
      isActivation: true,
      bonusModelId: 'crm123'
    })),
    useFundsBonusActions: jest.fn(() => ({
      acceptBonus: mockAcceptBonus,
      isRequestProcessing: false
    }))
  };
});

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  useTimeout: jest.fn(),
  getLocalStorageValue: jest.fn((_key, defaultValue) => defaultValue),
  LOCAL_STORAGE_KEYS: {
    ...jest.requireActual('@namespace/helpers').LOCAL_STORAGE_KEYS,
    COEF_TYPE: 'COEF_TYPE'
  },
  COEF_TYPE_DECIMAL: 'decimal',
  SESSION_STORAGE_KEYS: {
    ...jest.requireActual('@namespace/helpers').SESSION_STORAGE_KEYS,
    TRANSLATION_KEYS_SHOW: 'TRANSLATION_KEYS_SHOW'
  },
  getSessionStorageValue: jest.fn()
}));

jest.mock('../../common/BonusBackHeader', () => ({
  BonusBackHeader: ({ title, ...props }) => (
    <div data-testid="bonus-back-header" {...props}>
      {title}
    </div>
  )
}));

jest.mock('../../common/CrmBonusDetails', () =>
  jest.fn(({ onAccept, ...props }) => (
    <div data-testid="crm-bonus-details" onClick={onAccept} {...props} />
  ))
);

jest.mock('../../constants', () => ({
  BONUS_CARD_COLORS: {
    BLUE: 'blue',
    GREEN: 'green',
    ORANGE: 'orange'
  }
}));

describe('libs/bonuses/components/FundsCrmBonusDetails', () => {
  beforeEach(() => {
    mockAcceptBonus = jest.fn();
  });

  it('calls loadBonusDetails on mount if bonusId is present', () => {
    render(<FundsCrmBonusDetails bonusId="crm123" id="config1" />);

    expect(mockLoadBonusDetails).toHaveBeenCalled();
  });

  it('renders `BonusBackHeader` if `isHeaderBackShow=true` and there is no loading', () => {
    const { getByTestId } = render(
      <FundsCrmBonusDetails bonusId="crm123" id="config1" />
    );

    expect(getByTestId('bonus-back-header')).toHaveTextContent(
      'content.bonus.template.name.crm123'
    );
  });

  it('calls `acceptBonus()` when a button in `CrmBonusDetails` is clicked', () => {
    const { getByTestId } = render(
      <FundsCrmBonusDetails bonusId="crm123" id="config1" />
    );

    act(() => {
      getByTestId('crm-bonus-details').click();
    });

    expect(mockAcceptBonus).toHaveBeenCalled();
  });
});
