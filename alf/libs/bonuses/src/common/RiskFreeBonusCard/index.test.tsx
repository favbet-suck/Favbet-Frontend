import { fireEvent, render } from '@testing-library/react';
import { DateTime, Settings } from 'luxon';
import { useRiskFreeBonusActions } from '../../hooks/useRiskFreeBonusActions';
import { normalizedRiskFreeBonus } from '../../mocks';
import { useRiskFreeBonus } from '../../store';
import { RiskFreeBonusCard } from './index';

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
  useSiteSettings: jest.fn().mockReturnValue({})
}));

jest.mock('@namespace/themes', () => ({
  useGetImage: jest.fn().mockReturnValue(() => jest.fn()),
  useGetThemeConfig: jest.fn().mockReturnValue({}),
  themesStoreActions: {
    SET_COLOR_SCHEME: jest.fn()
  },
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

jest.mock('../../hooks/useRiskFreeBonusActions', () => ({
  useRiskFreeBonusActions: jest.fn()
}));

jest.mock('../../store', () => ({
  useRiskFreeBonus: jest.fn(),
  bonusesActions: {},
  useBonusesStore: jest.fn().mockReturnValue({})
}));

const acceptBonus = jest.fn();
const onAfterAccept = jest.fn();
const openDetails = jest.fn();
const bonusIdToTest = 10476238;

describe('bonuses/src/common/RiskFreeBonusCard', () => {
  beforeEach(() => {
    const date = DateTime.local(2024, 6, 9, 0, 0, 0);
    Settings.now = () => date.toMillis();

    (useRiskFreeBonusActions as jest.Mock).mockReturnValue({
      openDetails,
      handleClick: acceptBonus,
      isRequestProcessing: false
    });
    (useRiskFreeBonus as jest.Mock).mockReturnValue(normalizedRiskFreeBonus);
  });

  it('should call hooks correctly and render common BonusCard component inside and open details by click on bonusCard', () => {
    const { container } = render(
      <RiskFreeBonusCard bonusId={bonusIdToTest} onAccept={onAfterAccept} />
    );
    const bonusCard = container.querySelector(
      '[data-role="bonus-card"]'
    ) as HTMLElement;

    expect(useRiskFreeBonus).toHaveBeenCalledWith(bonusIdToTest);
    expect(useRiskFreeBonusActions).toHaveBeenCalledWith(
      normalizedRiskFreeBonus,
      onAfterAccept
    );
    expect(bonusCard).toBeInTheDocument();

    fireEvent.click(bonusCard);
    expect(openDetails).toHaveBeenCalled();
  });

  it('should call accept bonus function on click bonus button', () => {
    const { queryByTestId } = render(
      <RiskFreeBonusCard bonusId={bonusIdToTest} onAccept={onAfterAccept} />
    );

    const button = queryByTestId('bonus-action-button') as HTMLElement;
    fireEvent.click(button);

    expect(acceptBonus).toHaveBeenCalled();
  });
});
