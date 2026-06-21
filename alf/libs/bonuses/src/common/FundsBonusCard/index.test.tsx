import { fireEvent, render } from '@testing-library/react';
import { DateTime, Settings } from 'luxon';
import { useFundsBonusActions } from '../../hooks/useFundsBonusActions';
import { normalizedCrmFundsBonus } from '../../mocks';
import { useFundsBonus } from '../../store';
import { FundsBonusCard } from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn().mockImplementation((context) => {
    switch (context) {
      case 'SiteSettingsContext':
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
      default:
        return undefined;
    }
  })
}));

jest.mock('@namespace/cms', () => ({
  SiteSettingsContext: 'SiteSettingsContext',
  useOtherSettings: jest
    .fn()
    .mockReturnValue({ bonuses: { isShowServices: true } }),
  useSiteSettings: jest
    .fn()
    .mockReturnValue({ otherSettings: { isNewBonusImagesEnabled: true } }),
  COMPONENTS_TYPES: {
    CONFIRM_MODAL: 'confirm-modal'
  }
}));

jest.mock('@namespace/themes', () => ({
  useGetImage: jest.fn().mockReturnValue(() => jest.fn()),
  useGetThemeConfig: jest.fn().mockReturnValue({}),
  COLOR_SCHEME: {
    SECONDARY: 'secondary',
    PRIMARY: 'primary'
  },
  ELEMENT_NAMES: {
    ALERT_NOTIFICATION: 'AlertNotification'
  },
  themesStoreActions: {
    SET_COLOR_SCHEME: jest.fn()
  },
  useColorScheme: jest.fn().mockReturnValue({
    setColorScheme: jest.fn(),
    colorScheme: { selectedColorMode: 'light' }
  }),
  useGetThemeImages: jest.fn(),
  getThemesComponent: jest.fn(),
  useGetThemeIcons: jest.fn(),
  useThemeComponents: jest.fn().mockReturnValue({}),

  getPartnerComponent: jest.fn((Component) => Component)
}));

jest.mock('@namespace/i18n', () => {
  const actualI18n = jest.requireActual('@namespace/i18n');
  return {
    ...actualI18n,
    useI18n: jest.fn(() => actualI18n.useI18n())
  };
});

jest.mock('../../hooks/useFundsBonusActions', () => ({
  useFundsBonusActions: jest.fn()
}));

jest.mock('../../store', () => ({
  useFundsBonus: jest.fn(),
  bonusesActions: {},
  useBonusesStore: jest.fn().mockReturnValue({})
}));

const acceptBonus = jest.fn();
const onAfterAccept = jest.fn();
const openDetails = jest.fn();
const onWagerAccept = jest.fn();
const bonusIdToTest = 8778755;

describe('', () => {
  beforeEach(() => {
    const date = DateTime.local(2024, 6, 9, 0, 0, 0);
    Settings.now = () => date.toMillis();

    (useFundsBonusActions as jest.Mock).mockReturnValue({
      openDetails,
      acceptBonus,
      isRequestProcessing: false
    });

    (useFundsBonus as jest.Mock).mockReturnValue(normalizedCrmFundsBonus);
  });

  it('should call hooks correctly and render common BonusCard component inside and open details by click on bonusCard', () => {
    const { container } = render(
      <FundsBonusCard
        bonusId={bonusIdToTest}
        onAccept={onAfterAccept}
        onWagerAccept={onWagerAccept}
      />
    );

    const bonusCard = container.querySelector(
      '[data-role="bonus-card"]'
    ) as HTMLElement;

    expect(useFundsBonus).toHaveBeenCalledWith(bonusIdToTest);
    expect(useFundsBonusActions).toHaveBeenCalledWith(
      normalizedCrmFundsBonus,
      onAfterAccept,
      onWagerAccept
    );
    expect(bonusCard).toBeInTheDocument();

    fireEvent.click(bonusCard);
    expect(openDetails).toHaveBeenCalled();
  });

  it('should call acceptBonus when button is clicked', () => {
    const { queryByTestId } = render(
      <FundsBonusCard
        bonusId={bonusIdToTest}
        onAccept={onAfterAccept}
        onWagerAccept={onWagerAccept}
      />
    );
    const button = queryByTestId('bonus-action-button') as HTMLElement;
    fireEvent.click(button);

    expect(acceptBonus).toHaveBeenCalled();
  });

  it('should render bonus image', () => {
    const { queryByTestId } = render(
      <FundsBonusCard
        bonusId={bonusIdToTest}
        onAccept={onAfterAccept}
        onWagerAccept={onWagerAccept}
      />
    );
    const bonusImage = queryByTestId('bonus-image') as HTMLImageElement;
    expect(bonusImage).toBeInTheDocument();
  });

  it('button should have secondary intent type instead of primary if isShowWagerButton is true', () => {
    (useFundsBonus as jest.Mock).mockReturnValue({
      ...normalizedCrmFundsBonus,
      isShowWagerButton: true
    });
    const { queryByTestId } = render(
      <FundsBonusCard
        bonusId={bonusIdToTest}
        onAccept={onAfterAccept}
        onWagerAccept={onWagerAccept}
      />
    );
    const button = queryByTestId('bonus-action-button') as HTMLElement;
    expect(button.className).toContain('secondary');
  });
});
