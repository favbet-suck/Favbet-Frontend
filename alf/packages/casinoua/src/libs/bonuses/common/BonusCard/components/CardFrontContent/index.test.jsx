import { fireEvent, render } from '@testing-library/react';
import { CardFrontContent } from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    f: {
      getDateTime: jest.fn(() => ({
        toMillis: jest.fn(() => 0)
      }))
    }
  })
}));

jest.mock('@namespace/bonuses', () => ({
  bonusesActions: {},
  progressBarStates: {
    ACTIVE: 'active',
    DISABLED: 'disabled',
    NOT_ACTIVE: 'notActive',
    EXPIRED: 'expired',
    COMPLETED: 'completed'
  }
}));

jest.mock('../../../StatusLabel', () => {
  return jest.fn(() => <div data-testid="status-label" />);
});

jest.mock('../BonusTitle', () => ({
  BonusTitle: jest.fn(() => <div data-testid="bonus-title" />)
}));

jest.mock('../../../BonusCountdownTimer', () => ({
  BonusCountdownTimer: jest.fn(() => <div data-testid="countdown-timer" />)
}));

describe('libs/bonuses/common/BonusCard/components/CardFrontContent', () => {
  const defaultProps = {
    status: 'active',
    name: 'Test Bonus',
    id: '123',
    classNames: 'custom-class',
    isBonusDetailsLinkVisible: false,
    bonusType: 'regular',
    expireTime: { ms: 10000 },
    countdownTimerTitle: 'Ends in',
    isCountdownTimerEnabled: false,
    onOpenDetails: jest.fn(),
    onCardSideSwitch: jest.fn(),
    cardColor: 'blue'
  };

  test('Renders without errors', () => {
    const { getByTestId } = render(<CardFrontContent {...defaultProps} />);
    expect(getByTestId('status-label')).toBeInTheDocument();
    expect(getByTestId('bonus-title')).toBeInTheDocument();
  });

  test('Click on `frontContentTopInfo` triggers `onCardSideSwitch()`', () => {
    const { queryByTestId } = render(<CardFrontContent {...defaultProps} />);
    const button = queryByTestId('bonus-card-button');
    fireEvent.click(button);
    expect(defaultProps.onCardSideSwitch).toHaveBeenCalled();
  });

  test('Click on `detailsLink` triggers `onOpenDetails()`', () => {
    const { getByTestId } = render(
      <CardFrontContent {...defaultProps} isBonusDetailsLinkVisible={true} />
    );

    fireEvent.click(getByTestId('bonus-title'));

    expect(defaultProps.onOpenDetails).toHaveBeenCalled();
  });

  test('Renders `BonusCountdownTimer` if `isCountdownTimerEnabled=true`', () => {
    const { getByTestId } = render(
      <CardFrontContent {...defaultProps} isCountdownTimerEnabled={true} />
    );

    expect(getByTestId('countdown-timer')).toBeInTheDocument();
  });
});
