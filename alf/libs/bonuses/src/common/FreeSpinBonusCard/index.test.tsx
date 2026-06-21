import { fireEvent, render } from '@testing-library/react';
import { DateTime, Settings } from 'luxon';
import { useFreeSpinBonusActions } from '../../hooks/useFreeSpinBonusActions';
import { normalizedFreeSpinBonus } from '../../mocks';
import { useFreeSpinBonus } from '../../store';
import { FreeSpinBonusCard } from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn().mockImplementation((context) => {
    switch (context) {
      case 'SiteSettingsContext':
        return [
          {
            otherSettings: {
              bonuses: {
                isShowMultilangImages: false
              }
            }
          }
        ];

      default:
        return undefined;
    }
  })
}));

jest.mock('@namespace/cms', () => ({
  SiteSettingsContext: 'SiteSettingsContext',
  useSiteSettings: jest.fn().mockReturnValue({ otherSettings: {} }),
  useOtherSettings: jest
    .fn()
    .mockReturnValue({ isDisplayCurrencySymbol: false })
}));

jest.mock('@namespace/themes', () => ({
  useGetImage: jest.fn().mockReturnValue(() => jest.fn()),
  themesStoreActions: {
    SET_COLOR_SCHEME: jest.fn()
  },
  useGetThemeConfig: jest.fn().mockReturnValue({}),
  COLOR_SCHEME: {
    SECONDARY: 'secondary',
    PRIMARY: 'primary'
  },
  ELEMENT_NAMES: {
    ALERT_NOTIFICATION: 'AlertNotification'
  },
  useColorScheme: jest.fn().mockReturnValue({
    setColorScheme: jest.fn(),
    colorScheme: { selectedColorMode: 'light' }
  }),
  useGetThemeImages: jest.fn(),
  getThemesComponent: jest.fn(),
  useGetThemeIcons: jest.fn(),

  getPartnerComponent: jest.fn((Component) => Component)
}));

jest.mock('@namespace/i18n', () => {
  const actualI18n = jest.requireActual('@namespace/i18n');
  return {
    ...actualI18n,
    useI18n: jest.fn(() => actualI18n.useI18n())
  };
});

jest.mock('../../hooks/useFreeSpinBonusActions', () => ({
  useFreeSpinBonusActions: jest.fn()
}));

jest.mock('../../store', () => ({
  useFreeSpinBonus: jest.fn(),
  bonusesActions: {},
  useBonusesStore: jest.fn().mockReturnValue({})
}));

const acceptBonus = jest.fn();
const onAfterAccept = jest.fn();
const openDetails = jest.fn();
const onWagerAccept = jest.fn();
const bonusIdToTest = 10476238;

describe('bonuses/src/common/FreeSpinBonusCard', () => {
  beforeEach(() => {
    const date = DateTime.local(2024, 6, 9, 0, 0, 0);
    Settings.now = () => date.toMillis();
    (useFreeSpinBonus as jest.Mock).mockReturnValue(normalizedFreeSpinBonus);
    (useFreeSpinBonusActions as jest.Mock).mockReturnValue({
      openDetails,
      acceptFreeSpin: acceptBonus,
      isRequestProcessing: false
    });
  });

  it('should call hooks correctly and render common BonusCard component inside and open details by click on bonusCard', () => {
    const { container } = render(
      <FreeSpinBonusCard
        bonusId={bonusIdToTest}
        onAccept={onAfterAccept}
        onWagerAccept={onWagerAccept}
      />
    );
    const bonusCard = container.querySelector(
      '[data-role="bonus-card"]'
    ) as HTMLElement;

    expect(useFreeSpinBonus).toHaveBeenCalledWith(bonusIdToTest);
    expect(useFreeSpinBonusActions).toHaveBeenCalledWith({
      bonus: normalizedFreeSpinBonus,
      onAccept: onAfterAccept,
      onWagerAccept
    });
    expect(bonusCard).toBeInTheDocument();

    fireEvent.click(bonusCard);
    expect(openDetails).toHaveBeenCalled();
  });

  it('should call accept bonus function on click bonus button', () => {
    const { queryByTestId } = render(
      <FreeSpinBonusCard
        bonusId={bonusIdToTest}
        onAccept={onAfterAccept}
        onWagerAccept={onWagerAccept}
      />
    );

    const button = queryByTestId('bonus-action-button') as HTMLButtonElement;
    fireEvent.click(button);

    expect(acceptBonus).toHaveBeenCalled();
  });

  it('button should have secondary intent type instead of primary if isShowWagerButton is true', () => {
    (useFreeSpinBonus as jest.Mock).mockReturnValue({
      ...normalizedFreeSpinBonus,
      isShowWagerButton: true
    });
    const { queryByTestId } = render(
      <FreeSpinBonusCard
        bonusId={bonusIdToTest}
        onAccept={onAfterAccept}
        onWagerAccept={onWagerAccept}
      />
    );

    const button = queryByTestId('bonus-action-button') as HTMLButtonElement;
    expect(button.className).toContain('secondary');
  });
});
