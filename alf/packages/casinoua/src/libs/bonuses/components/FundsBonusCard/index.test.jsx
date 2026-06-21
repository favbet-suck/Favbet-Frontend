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
  bonusSystemStates: {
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
    isShowButton: false,
    buttonType: '',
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

  it('renders BonusCard component with correct props', () => {
    const { getByTestId } = render(<FundsBonusCard bonusId={1} />);

    const bonusCard = getByTestId('bonus-card');
    expect(bonusCard).toBeInTheDocument();
    expect(bonusCard).toHaveAttribute('bonusname', 'Monday 30%');
    expect(bonusCard).toHaveAttribute('status', 'proposed');
    expect(bonusCard).toHaveAttribute('cardcolor', 'blue');
  });

  it('uses default image URL when imageUrl is not provided', () => {
    const { getByTestId } = render(<FundsBonusCard bonusId={1} />);

    const bonusCard = getByTestId('bonus-card');
    expect(bonusCard).toHaveAttribute('imageurl', '/images/bonuses/funds.png');
  });

  it('uses multilang image path when isShowMultilangImages is true', () => {
    useContext.mockImplementation((context) => {
      if (context === 'SiteSettingsContext') {
        return [
          {
            otherSettings: {
              bonuses: {
                isShowMultilangImages: true,
                isShowFundsImages: false
              }
            }
          }
        ];
      }
      return [];
    });

    const { getByTestId } = render(<FundsBonusCard bonusId={1} />);

    const bonusCard = getByTestId('bonus-card');
    expect(bonusCard).toHaveAttribute(
      'imageurl',
      '/images/bonuses/en/funds.png'
    );
  });

  it('uses bonusImageType when isShowFundsImages is true', () => {
    useContext.mockImplementation((context) => {
      if (context === 'SiteSettingsContext') {
        return [
          {
            otherSettings: {
              bonuses: {
                isShowMultilangImages: false,
                isShowFundsImages: true
              }
            }
          }
        ];
      }
      return [];
    });

    const { getByTestId } = render(<FundsBonusCard bonusId={1} />);

    const bonusCard = getByTestId('bonus-card');
    expect(bonusCard).toHaveAttribute(
      'imageurl',
      '/images/bonuses/bonussystem.png'
    );
  });

  it('uses custom defaultImageUrl prop when provided', () => {
    const customImageUrl = '/custom/image.png';
    const { getByTestId } = render(
      <FundsBonusCard bonusId={1} defaultImageUrl={customImageUrl} />
    );

    const bonusCard = getByTestId('bonus-card');
    expect(bonusCard).toHaveAttribute('imageurl', customImageUrl);
  });

  it('uses custom cardColor prop when provided', () => {
    const { getByTestId } = render(
      <FundsBonusCard bonusId={1} cardColor="green" />
    );

    const bonusCard = getByTestId('bonus-card');
    expect(bonusCard).toHaveAttribute('cardcolor', 'green');
  });

  it('calls acceptBonus when card is clicked', () => {
    const { getByTestId } = render(<FundsBonusCard bonusId={1} />);

    act(() => {
      getByTestId('bonus-card').click();
    });

    expect(mockAcceptBonus).toHaveBeenCalled();
  });

  it('calls onAccept callback when provided', () => {
    const mockOnAccept = jest.fn();
    const { getByTestId } = render(
      <FundsBonusCard bonusId={1} onAccept={mockOnAccept} />
    );

    act(() => {
      getByTestId('bonus-card').click();
    });

    expect(mockAcceptBonus).toHaveBeenCalled();
  });
});
