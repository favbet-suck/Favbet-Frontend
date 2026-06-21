import { useContext } from 'react';
import { act, render } from '@testing-library/react';
import FundsBonusCard from './index';

let mockOpenDetails;
let mockAcceptBonus;

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn(),
  useEffect: jest.fn((f) => f()),
  useCallback: jest.fn((val) => val)
}));

jest.mock('@namespace/cms', () => ({
  SiteSettingsContext: 'SiteSettingsContext',
  useOtherSettings: jest.fn(() => ({}))
}));

jest.mock('@namespace/bonuses', () => ({
  fundsBonusSystemStates: {
    POTENTIAL: 'potential',
    PROPOSED: 'proposed'
  },
  fundsAggregatedStatusesMap: {
    new: 'new',
    proposed: 'proposed'
  },
  useFundsBonusActions: jest.fn(() => ({
    openDetails: mockOpenDetails,
    acceptBonus: mockAcceptBonus,
    isRequestProcessing: false
  })),
  useFundsBonus: jest.fn(() => ({
    imageUrl: '',
    bonusName: 'Monday 30%',
    expireTime: {
      ms: null
    },
    bonusModelId: 274,
    bonusType: 'prewager',
    state: 'proposed',
    isShowButton: true,
    buttonType: 'accept',
    isWagerEnabled: false,
    progressBarStatus: '',
    countdownTimerTitle: '',
    isCountdownTimerEnabled: false,
    bonusDetailsList: [
      {
        key: 'DATE',
        isAlwaysWithoutOpacity: true,
        name: 'Expired:',
        value: '18.02.2025 | 22:10'
      }
    ],
    bonusImageType: 'bonussystem'
  }))
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn((key) => key),
    language: 'en'
  })
}));

jest.mock('@namespace/common', () => ({
  ConfirmModal: ({ onConfirm, title }) => (
    <div data-testid="confirm-modal" onClick={onConfirm}>
      {title}
    </div>
  )
}));

jest.mock('../../common/BonusCard', () =>
  jest.fn(({ children, onAccept, ...props }) => (
    <div data-testid="bonus-card" {...props} onClick={onAccept}>
      {children}
    </div>
  ))
);

jest.mock('../../constants', () => ({
  BONUS_CARD_COLORS: {
    BLUE: 'blue',
    GREEN: 'green',
    ORANGE: 'orange'
  }
}));

describe('libs/bonuses/components/FundsBonusCard', () => {
  beforeEach(() => {
    jest.clearAllMocks();

    useContext.mockImplementation((context) => {
      if (context === 'SiteSettingsContext') {
        return [
          {
            otherSettings: {
              bonuses: {
                isShowMultilangImages: false,
                isShowFundsImages: false
              }
            }
          }
        ];
      }
      return [];
    });

    mockOpenDetails = jest.fn();
    mockAcceptBonus = jest.fn();
  });

  it('renders bonus card with correct props', () => {
    const { getByTestId } = render(<FundsBonusCard bonusId={1} />);

    expect(getByTestId('bonus-card')).toBeInTheDocument();
  });

  it('calls acceptBonus when card is clicked', () => {
    const { getByTestId } = render(<FundsBonusCard bonusId={1} />);

    act(() => {
      getByTestId('bonus-card').click();
    });

    expect(mockAcceptBonus).toHaveBeenCalled();
  });
});
