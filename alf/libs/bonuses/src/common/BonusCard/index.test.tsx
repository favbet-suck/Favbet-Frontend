import { fireEvent, render } from '@testing-library/react';
import { DateTime, Settings } from 'luxon';
import { fundsAggregatedStatusesMap } from '../../constants';
import { doubleNormalizedProposedBsFundsBonus } from '../../mocks';
import { BonusCard } from './index';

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
  useSiteSettings: jest
    .fn()
    .mockReturnValue({ otherSettings: { isNewBonusImagesEnabled: true } }),
  useOtherSettings: jest.fn().mockReturnValue({})
}));

jest.mock('@namespace/themes', () => ({
  useGetImage: jest.fn().mockReturnValue((value: string) => value),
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
  getThemesHook: jest.fn((defaultHook) => defaultHook),
  getPartnerComponent: jest.fn((Component) => Component)
}));

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers')
}));

jest.mock('@namespace/i18n', () => {
  const actualI18n = jest.requireActual('@namespace/i18n');
  return {
    ...actualI18n,
    useI18n: jest.fn(() => actualI18n.useI18n())
  };
});

const acceptBonus = jest.fn();
const openDetails = jest.fn();

const {
  isShowButton,
  progressBarStatus,
  isWagerEnabled,
  state,
  countdownTimerTitle,
  isCountdownTimerEnabled,
  bonusDetailsList,
  bonusName,
  bonusModelId,
  expireTime,
  isBsBonus
} = doubleNormalizedProposedBsFundsBonus;

const baseProps = {
  bonus: doubleNormalizedProposedBsFundsBonus,
  onAccept: acceptBonus,
  isShowButton,
  buttonTitle: 'Start',
  progressBarStatus,
  isWagerEnabled,
  status: fundsAggregatedStatusesMap[state],
  countdownTimerTitle,
  isCountdownTimerEnabled,
  openDetails,
  detailsList: bonusDetailsList,
  bonusName,
  bonusModelId,
  expireTime,
  isRequestProcessing: false,
  isBsBonus,
  intent: 'primary' as const,
  cardType: 'funds'
};

describe('bonuses/src/common/BonusCard', () => {
  beforeEach(() => {
    const date = DateTime.local(2024, 6, 9, 0, 0, 0);
    Settings.now = () => date.toMillis();
  });

  it('should render label with correct status, correct image path and correct bonus name', () => {
    const { getByTestId } = render(<BonusCard {...baseProps} />);

    const statusLabel = getByTestId('status-label');
    const bonusImage = getByTestId('bonus-image') as HTMLImageElement;
    const bonusNameBlock = getByTestId('bonus-name');
    expect(statusLabel).toHaveTextContent(
      'web.personaloffice.bonuses.status.offer'
    );
    expect(bonusImage.src).toContain('accent20');
    expect(bonusNameBlock).toHaveTextContent('First registration bonus');
  });

  it('should render bonus details block that contains all received fields', () => {
    const { getByTestId } = render(<BonusCard {...baseProps} />);

    const bonusProgressDetails = getByTestId('bonus-progress-details');

    expect(bonusProgressDetails).toBeInTheDocument();
    bonusDetailsList.forEach(
      ({ name, value, isBonusAmount, amount, currency }) => {
        const expected = `${name} ${
          isBonusAmount ? `${Number(amount).toFixed(2)} ${currency}` : value
        }`;

        expect(bonusProgressDetails.textContent).toContain(
          expected.replace(/\s+/g, ' ').trim()
        );
      }
    );
  });

  it(`should display countdown timer with correct values(difference between 09.06.2024 - 00:00:00
   and 10.06.2024 - 08:02:40). Should be 01 day 08 hours 02 minutes 40 seconds`, () => {
    const { getByTestId } = render(<BonusCard {...baseProps} />);

    const timerTitle = getByTestId('countdown-timer-title');
    expect(timerTitle).toHaveTextContent('Time to activate');

    const timerDays = getByTestId('countdown-timer-days');
    const timerHours = getByTestId('countdown-timer-hours');
    const timerMinutes = getByTestId('countdown-timer-minutes');
    const timerSeconds = getByTestId('countdown-timer-seconds');

    expect(timerDays).toHaveTextContent('01');
    expect(timerHours).toHaveTextContent('08');
    expect(timerMinutes).toHaveTextContent('02');
    expect(timerSeconds).toHaveTextContent('40');
  });

  it(`should render wager progress bar if isWagerEnabled is true`, () => {
    const { getByTestId } = render(
      <BonusCard {...baseProps} isWagerEnabled={true} />
    );
    const timerTitle = getByTestId('wager-progress-bar');

    expect(timerTitle).toBeInTheDocument();
  });

  it(`should render remain freespins progress bar if isReleased is true`, () => {
    const { getByTestId } = render(
      <BonusCard {...baseProps} isReleased={true} />
    );
    const remainFreespinsProgress = getByTestId(
      'remain-free-spins-progress-bar'
    );

    expect(remainFreespinsProgress).toBeInTheDocument();
  });

  it(`should render action button if isShowButton is true(by default from bonus data)`, () => {
    const { queryByTestId } = render(<BonusCard {...baseProps} />);
    const button = queryByTestId('bonus-action-button');

    expect(button).toBeInTheDocument();
  });

  it(`should not render action button if isShowButton is false`, () => {
    const { queryByTestId } = render(
      <BonusCard {...baseProps} isShowButton={false} />
    );
    const button = queryByTestId('bonus-action-button');

    expect(button).not.toBeInTheDocument();
  });

  it(`should render open details button if there is openDetails callback(by default)`, () => {
    const { queryByTestId } = render(<BonusCard {...baseProps} />);
    const icon = queryByTestId('open-details-icon');

    expect(icon).toBeInTheDocument();
  });

  it(`should not render open details button if there is no openDetails callback`, () => {
    const { queryByTestId } = render(
      <BonusCard {...baseProps} openDetails={undefined} />
    );
    const icon = queryByTestId('open-details-icon');

    expect(icon).not.toBeInTheDocument();
  });

  it(`should trigger accept callback on click action button`, () => {
    const { queryByTestId } = render(<BonusCard {...baseProps} />);
    const button = queryByTestId('bonus-action-button') as HTMLButtonElement;

    fireEvent.click(button);

    expect(acceptBonus).toHaveBeenCalled();
  });

  it(`should render placeholder image if there is error on load bonus image`, () => {
    const { queryByTestId } = render(<BonusCard {...baseProps} />);
    const bonusImage = queryByTestId('bonus-image') as HTMLImageElement;

    fireEvent.error(bonusImage);

    expect(bonusImage.src).toContain('bonusPlaceholder');
  });

  it('should not render wager timer box when conditions are not met', () => {
    const { queryByTestId } = render(
      <BonusCard
        {...baseProps}
        isCountdownTimerEnabled={false}
        isWagerEnabled={false}
        isReleased={false}
      />
    );

    const wagerTimerBox = queryByTestId('bonus-count-down-wrapper');
    expect(wagerTimerBox).not.toBeInTheDocument();
  });

  it('should render children prop when provided', () => {
    const childTestId = 'test-child';
    const { getByTestId } = render(
      <BonusCard {...baseProps}>
        <div data-testid={childTestId}>Test Child Content</div>
      </BonusCard>
    );

    expect(getByTestId(childTestId)).toBeInTheDocument();
    expect(getByTestId(childTestId)).toHaveTextContent('Test Child Content');
  });

  it('should apply custom classNames when provided', () => {
    const customClassNames = {
      labelContainer: 'custom-label-container',
      labelText: 'custom-label-text',
      actionButton: 'custom-action-button',
      bonusCard: 'custom-bonus-card'
    };

    const { container, getByTestId } = render(
      <BonusCard {...baseProps} classNames={customClassNames} />
    );

    const dataCard = container.querySelector('.custom-bonus-card');
    const actionButton = getByTestId('bonus-action-button');

    expect(dataCard).toBeInTheDocument();
    expect(actionButton.className).toContain('custom-action-button');
  });

  it('should apply trimCard class when isWagerEnabled and isShowButton are false', () => {
    const { container } = render(
      <BonusCard {...baseProps} isWagerEnabled={false} isShowButton={false} />
    );

    const dataCard = container.firstChild;
    expect(dataCard).toHaveClass('trimCard');
  });

  it('should handle undefined expireTime gracefully', () => {
    const { queryByTestId } = render(
      <BonusCard
        {...baseProps}
        expireTime={undefined}
        isCountdownTimerEnabled={true}
      />
    );

    // Should not render countdown timer when expireTime is undefined
    const countdownTimer = queryByTestId('countdown-timer-days');
    expect(countdownTimer).not.toBeInTheDocument();
  });

  it('should render with different intent values', () => {
    const { rerender, getByTestId } = render(
      <BonusCard {...baseProps} intent="secondary" />
    );

    let actionButton = getByTestId('bonus-action-button');
    expect(actionButton).toBeInTheDocument();

    rerender(<BonusCard {...baseProps} intent="tertiary" />);
    actionButton = getByTestId('bonus-action-button');
    expect(actionButton).toBeInTheDocument();
  });

  it('should show loading state when isRequestProcessing is true', () => {
    const { getByTestId } = render(
      <BonusCard {...baseProps} isRequestProcessing={true} />
    );

    const actionButton = getByTestId('bonus-action-button');
    expect(actionButton).toHaveAttribute('disabled');
  });
});
