import { fireEvent, render } from '@testing-library/react';
import { DateTime, Settings } from 'luxon';
import { useJackpotWinBonusActions } from '../../hooks/useJackpotWinBonusActions';
import { normalizedJackpotWin } from '../../mocks';
import { useJackpotWinBonus } from '../../store';
import { JackpotWinBonusCard } from './index';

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

jest.mock('../../hooks/useJackpotWinBonusActions', () => ({
  useJackpotWinBonusActions: jest.fn()
}));

jest.mock('../../store', () => ({
  useJackpotWinBonus: jest.fn(),
  bonusesActions: {},
  useBonusesStore: jest.fn().mockReturnValue({})
}));

jest.mock('@namespace/cms', () => ({
  SiteSettingsContext: 'SiteSettingsContext',
  useOtherSettings: jest.fn(),
  useSiteSettings: jest.fn().mockReturnValue({ otherSettings: {} }),
  PageComponentsContext: 'PageComponentsContext'
}));

const acceptBonus = jest.fn();
const onAfterAccept = jest.fn();
const bonusIdToTest = 5740;

describe('bonuses/src/common/JackpotWinBonusCard', () => {
  beforeEach(() => {
    const date = DateTime.local(2024, 6, 9, 0, 0, 0);
    Settings.now = () => date.toMillis();

    (useJackpotWinBonusActions as jest.Mock).mockReturnValue({
      handleClick: acceptBonus,
      isRequestProcessing: false
    });

    (useJackpotWinBonus as jest.Mock).mockReturnValue(normalizedJackpotWin);
  });

  it('should call hooks correctly and render common BonusCard component inside', () => {
    const { container } = render(
      <JackpotWinBonusCard bonusId={bonusIdToTest} onAccept={onAfterAccept} />
    );
    const bonusCard = container.querySelector('[data-role="bonus-card"]');

    expect(useJackpotWinBonus).toHaveBeenCalledWith(bonusIdToTest);
    expect(useJackpotWinBonusActions).toHaveBeenCalledWith(
      normalizedJackpotWin,
      onAfterAccept
    );
    expect(bonusCard).toBeInTheDocument();
  });

  it('should call accept bonus function on click bonus button', () => {
    (useJackpotWinBonus as jest.Mock).mockReturnValue({
      ...normalizedJackpotWin,
      isShowButton: true
    });
    const { queryByTestId } = render(
      <JackpotWinBonusCard bonusId={bonusIdToTest} onAccept={onAfterAccept} />
    );

    const button = queryByTestId('bonus-action-button') as HTMLButtonElement;
    fireEvent.click(button);

    expect(acceptBonus).toHaveBeenCalled();
  });
});
