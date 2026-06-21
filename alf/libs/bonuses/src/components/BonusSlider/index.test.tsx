import { render, screen } from '@testing-library/react';
import { useThemeComponents } from '@namespace/themes';
import { useUserStore } from '@namespace/user/src/store';
import { useDepositBonuses } from '../../hooks/useDepositBonuses';
import { BonusSlider } from './index';

// Mocks setup
let mockLocalActive: number | null = null;

jest.mock('@namespace/i18n', () => ({
  useLocation: jest.fn(() => ({ pathname: '' }))
}));

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn().mockReturnValue({
    isPreWagerBonusesEnabled: false,
    isPreWagerDepositFundsEnabled: true,
    isNewBonusImagesEnabled: false
  })
}));

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  getLocalStorageValue: jest.fn(() => mockLocalActive),
  setLocalStorageValue: jest.fn((key: string, value: unknown) => {
    if (key === 'BONUS_SLIDER_ACTIVE_BONUS') {
      mockLocalActive = (value as number) ?? null;
    }
  })
}));

jest.mock('@namespace/themes', () => ({
  ...jest.requireActual('@namespace/themes'),
  useThemeComponents: jest.fn(),
  getPartnerComponent: jest.fn((Component) => Component)
}));

jest.mock('../../hooks/useDepositBonuses', () => ({
  useDepositBonuses: jest.fn()
}));

jest.mock('./SliderContainer', () => ({
  SliderContainer: ({
    activeBonusId,
    userCurrency
  }: {
    activeBonusId?: number | null;
    userCurrency: string;
  }) => (
    <div data-testid="slider-container">
      slider-active:{String(activeBonusId)};currency:{String(userCurrency)}
    </div>
  )
}));

jest.mock('../../api', () => ({
  selectBonusSystemBonus: jest.fn(),
  unselectBonusSystemBonus: jest.fn()
}));

const baseHookReturn = {
  bonuses: [] as Array<{ bonusId: number }>,
  bonusesByType: {},
  fetchBonuses: jest.fn(),
  isHasBonusSystemBonuses: true,
  activeBonusSystemBonusId: undefined as number | undefined
};

describe('bonuses/src/components/BonusSlider', () => {
  beforeEach(() => {
    useUserStore.setState({ activeWallet: {}, defaultCurrency: 'usd' });
    mockLocalActive = null;
    (useThemeComponents as jest.Mock).mockReturnValue({});
    (useDepositBonuses as jest.Mock).mockReturnValue({ ...baseHookReturn });
  });

  test('returns null when hasBonus is false', () => {
    const { container } = render(<BonusSlider hasBonus={false} />);
    expect(container.firstChild).toBeNull();
  });

  test('returns null when isHasBonusSystemBonuses is false', () => {
    (useDepositBonuses as jest.Mock).mockReturnValue({
      ...baseHookReturn,
      isHasBonusSystemBonuses: false
    });
    const { container } = render(<BonusSlider hasBonus={true} />);
    expect(container.firstChild).toBeNull();
  });

  test('renders Partner BonusSlider when provided and passes props', () => {
    const Partner: React.FC<Record<string, unknown>> = (props) => (
      <div data-testid="partner-slider">{JSON.stringify(props)}</div>
    );
    (useThemeComponents as jest.Mock).mockReturnValue({ BonusSlider: Partner });
    (useDepositBonuses as jest.Mock).mockReturnValue({
      ...baseHookReturn,
      bonuses: [{ bonusId: 1 }],
      bonusesByType: { all: [{ bonusId: 1 }] },
      activeBonusSystemBonusId: 0
    });
    useUserStore.setState({ defaultCurrency: 'eur' });

    render(<BonusSlider hasBonus={true} depositAmount={123} />);

    const node = screen.getByTestId('partner-slider');
    const props = JSON.parse(node.textContent || '{}');
    expect(props.userCurrency).toBe('EUR');
    expect(props.depositAmount).toBe(123);
    expect(props.bonuses).toEqual([{ bonusId: 1 }]);
  });

  test('renders default SliderContainer with correct activeBonusId and currency', () => {
    mockLocalActive = 5; // from localStorage helper
    (useDepositBonuses as jest.Mock).mockReturnValue({
      ...baseHookReturn,
      bonuses: [{ bonusId: 5 }],
      activeBonusSystemBonusId: undefined
    });
    useUserStore.setState({
      activeWallet: { currency: 'usd' },
      defaultCurrency: ''
    });

    render(<BonusSlider hasBonus={true} />);

    // SliderContainer was rendered with activeBonusId 5 and currency USD
    expect(screen.getByTestId('slider-container')).toHaveTextContent(
      'slider-active:5;currency:USD'
    );
    // Ensure wrapper element with data-role exists
    expect(
      document.querySelector('[data-role="bonus-slider-container"]')
    ).toBeTruthy();
  });

  test('activeBonusSystemBonusId takes precedence over local active id', () => {
    mockLocalActive = 5;
    (useDepositBonuses as jest.Mock).mockReturnValue({
      ...baseHookReturn,
      bonuses: [{ bonusId: 5 }, { bonusId: 10 }],
      activeBonusSystemBonusId: 10
    });

    render(<BonusSlider hasBonus={true} />);
    expect(screen.getByTestId('slider-container')).toHaveTextContent(
      'slider-active:10'
    );
  });
});
