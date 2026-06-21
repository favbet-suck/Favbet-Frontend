import { fireEvent, render } from '@testing-library/react';
// import { useOnClickOutside } from '@alf/uikit';
import { CardBackContent } from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: jest.fn((key, props) => `${key}.${props}`)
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

jest.mock('../BonusTitle', () => ({
  BonusTitle: ({ children }) => <div>{children}</div>
}));

jest.mock('../../../BonusProgressDetails', () => ({
  BonusProgressDetails: ({ children }) => <div>{children}</div>
}));

jest.mock('../../../WagerProgressBar', () => ({
  WagerProgressBar: ({ children }) => (
    <div data-testid="wager-progress">{children}</div>
  )
}));

jest.mock('../../../RemainFreeSpinsProgressBar', () => ({
  RemainFreeSpinsProgressBar: ({ children }) => (
    <div data-testid="remain-spins">{children}</div>
  )
}));

jest.mock('../../../ActionButton', () => ({
  ActionButton: ({ children, ...props }) => (
    <div data-testid="action-button" {...props}>
      {children}
    </div>
  )
}));

jest.mock('@alf/uikit', () => ({
  useOnClickOutside: jest.fn(),
  Button: ({ children, ...props }) => <button {...props}>{children}</button>,
  AText: ({ children }) => <div>{children}</div>,
  Box: ({ children }) => <div>{children}</div>
}));

describe('libs/bonuses/common/BonusCard/components/CardBackContent', () => {
  const defaultProps = {
    status: 'active',
    name: 'Test Bonus',
    detailsList: [],
    id: '123',
    bonusType: 'regular',
    onCardSideSwitch: jest.fn(),
    bonus: { outputMaxTotal: 500 },
    isHideProgressBar: false,
    isWagerEnabled: true,
    progressBarStatus: 'inProgress',
    isReleased: false,
    isShowButton: false,
    onAccept: jest.fn(),
    buttonTitle: 'Claim Bonus',
    isActivation: false,
    isRequestProcessing: false,
    actionButton: 'custom-class',
    actionButtonActionType: 'primary',
    cardColor: 'blue'
  };

  test('The close button calls `onCardSideSwitch()`', () => {
    const { getByTestId } = render(<CardBackContent {...defaultProps} />);
    fireEvent.click(getByTestId('card-side-switch-button'));
    expect(defaultProps.onCardSideSwitch).toHaveBeenCalled();
  });

  test('Shows `WagerProgressBar` if `isHideProgressBar=false`', () => {
    const { getByTestId } = render(<CardBackContent {...defaultProps} />);
    expect(getByTestId('wager-progress')).toBeInTheDocument();
  });

  test('Renders `RemainFreeSpinsProgressBar` if `isReleased=true`', () => {
    const props = {
      ...defaultProps,
      bonus: {
        ...defaultProps.bonus,
        isReleased: true,
        typeCheckingBonusType: 'crm_free_spins'
      },
      isReleased: true
    };
    const { getByTestId } = render(
      <CardBackContent {...props} isReleased={true} />
    );
    expect(getByTestId('remain-spins')).toBeInTheDocument();
  });

  test('Shows `ActionButton` if `isShowButton=true`', () => {
    const { getByTestId } = render(
      <CardBackContent {...defaultProps} isShowButton={true} />
    );
    expect(getByTestId('action-button')).toBeInTheDocument();
  });

  test('Passes `onAccept()` to `ActionButton`', () => {
    const { getByTestId } = render(
      <CardBackContent {...defaultProps} isShowButton={true} />
    );
    fireEvent.click(getByTestId('action-button'));
    expect(defaultProps.onAccept).toHaveBeenCalled();
  });
});
