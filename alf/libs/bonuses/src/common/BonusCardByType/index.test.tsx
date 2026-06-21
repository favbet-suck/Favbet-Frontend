import { render } from '@testing-library/react';
import { BONUS_TYPE } from '../../constants';
import { useBffBonusesData, useIsBsWagerBonusActive } from '../../store';
import { BsBonusCard } from '../BsBonusCard';
import { FreeSpinBonusCard } from '../FreeSpinBonusCard';
import { FundsBonusCard } from '../FundsBonusCard';
import { RiskFreeBonusCard } from '../RiskFreeBonusCard';
import { BonusCardByType } from './index';

jest.mock('../../store', () => ({
  ...jest.requireActual('../../store'),
  useBffBonusesData: jest.fn(),
  useIsBsWagerBonusActive: jest.fn()
}));

jest.mock('@namespace/i18n', () => ({
  i18nActions: {
    SET_INITIAL_LANG_TRANSLATIONS: jest.fn()
  }
}));

jest.mock('../BsBonusCard', () => ({
  BsBonusCard: jest.fn(() => <div data-testid="bs-bonus-card" />)
}));

jest.mock('../FundsBonusCard', () => ({
  FundsBonusCard: jest.fn(() => <div data-testid="funds-bonus-card" />)
}));

jest.mock('../RiskFreeBonusCard', () => ({
  RiskFreeBonusCard: jest.fn(() => <div data-testid="risk-free-bonus-card" />)
}));

jest.mock('../FreeSpinBonusCard', () => ({
  FreeSpinBonusCard: jest.fn(() => <div data-testid="free-spin-bonus-card" />)
}));

describe('BonusCardByType', () => {
  const mockUseBffBonusesData = useBffBonusesData as jest.Mock;
  const mockUseIsBsWagerBonusActive = useIsBsWagerBonusActive as jest.Mock;
  const mockBsBonusCard = BsBonusCard as jest.Mock;
  const mockFundsBonusCard = FundsBonusCard as jest.Mock;
  const mockRiskFreeBonusCard = RiskFreeBonusCard as jest.Mock;
  const mockFreeSpinBonusCard = FreeSpinBonusCard as jest.Mock;

  const mockOnAccept = jest.fn();
  const mockOnWagerAccept = jest.fn();

  const defaultProps = {
    bonusId: 123,
    onAccept: mockOnAccept,
    onWagerAccept: mockOnWagerAccept
  };

  beforeEach(() => {
    mockUseIsBsWagerBonusActive.mockReturnValue(false);
    jest.clearAllMocks();
  });

  it('should return null when bonus data is not found', () => {
    mockUseBffBonusesData.mockReturnValue({});

    const { container } = render(<BonusCardByType {...defaultProps} />);

    expect(container.firstChild).toBeNull();
  });

  it('should return null when fullBonusType is not available', () => {
    mockUseBffBonusesData.mockReturnValue({
      123: { bonusId: 123 } // missing fullBonusType
    });

    const { container } = render(<BonusCardByType {...defaultProps} />);

    expect(container.firstChild).toBeNull();
  });

  describe('Component Mapping', () => {
    const testCases = [
      {
        bonusType: BONUS_TYPE.BS_PWB,
        expectedComponent: mockBsBonusCard,
        testId: 'bs-bonus-card',
        description: 'BS PWB bonus'
      },
      {
        bonusType: BONUS_TYPE.BS_PWS,
        expectedComponent: mockBsBonusCard,
        testId: 'bs-bonus-card',
        description: 'BS PWS bonus'
      },
      {
        bonusType: BONUS_TYPE.BS_FS,
        expectedComponent: mockBsBonusCard,
        testId: 'bs-bonus-card',
        description: 'BS FS bonus'
      },
      {
        bonusType: BONUS_TYPE.CRM_FUNDS,
        expectedComponent: mockFundsBonusCard,
        testId: 'funds-bonus-card',
        description: 'CRM Funds bonus'
      },
      {
        bonusType: BONUS_TYPE.CRM_CASHBACK,
        expectedComponent: mockFundsBonusCard,
        testId: 'funds-bonus-card',
        description: 'CRM Cashback bonus'
      },
      {
        bonusType: BONUS_TYPE.CRM_RISK_FREE,
        expectedComponent: mockRiskFreeBonusCard,
        testId: 'risk-free-bonus-card',
        description: 'CRM Risk Free bonus'
      },
      {
        bonusType: BONUS_TYPE.CRM_FREE_SPINS,
        expectedComponent: mockFreeSpinBonusCard,
        testId: 'free-spin-bonus-card',
        description: 'CRM Free Spins bonus'
      }
    ];

    testCases.forEach(
      ({ bonusType, expectedComponent, testId, description }) => {
        it(`should render correct card component for ${description}`, () => {
          mockUseBffBonusesData.mockReturnValue({
            123: { bonusId: 123, fullBonusType: bonusType }
          });

          const { getByTestId } = render(<BonusCardByType {...defaultProps} />);

          expect(getByTestId(testId)).toBeInTheDocument();
          expect(expectedComponent).toHaveBeenCalledWith(
            expect.objectContaining({
              bonusId: 123,
              onAccept: mockOnAccept,
              onWagerAccept: mockOnWagerAccept,
              isThereActiveBonus: false
            }),
            undefined
          );
        });
      }
    );
  });

  it('should pass isThereActiveBonus=true when BS wager bonus is active', () => {
    mockUseIsBsWagerBonusActive.mockReturnValue(true);
    mockUseBffBonusesData.mockReturnValue({
      123: { bonusId: 123, fullBonusType: BONUS_TYPE.CRM_FUNDS }
    });

    render(<BonusCardByType {...defaultProps} />);

    expect(mockFundsBonusCard).toHaveBeenCalledWith(
      expect.objectContaining({
        isThereActiveBonus: true
      }),
      undefined
    );
  });

  it('should handle optional props correctly', () => {
    mockUseBffBonusesData.mockReturnValue({
      456: { bonusId: 456, fullBonusType: BONUS_TYPE.CRM_FUNDS }
    });

    render(<BonusCardByType bonusId={456} />);

    expect(mockFundsBonusCard).toHaveBeenCalledWith(
      expect.objectContaining({
        bonusId: 456,
        onAccept: undefined,
        onWagerAccept: undefined,
        isThereActiveBonus: false
      }),
      undefined
    );
  });

  it('should call store hooks correctly', () => {
    mockUseBffBonusesData.mockReturnValue({
      789: { bonusId: 789, fullBonusType: BONUS_TYPE.CRM_FUNDS }
    });

    render(<BonusCardByType bonusId={789} />);

    expect(mockUseBffBonusesData).toHaveBeenCalled();
    expect(mockUseIsBsWagerBonusActive).toHaveBeenCalled();
  });
});
