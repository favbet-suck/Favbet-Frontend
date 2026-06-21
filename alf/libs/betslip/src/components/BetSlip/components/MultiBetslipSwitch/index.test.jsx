import { render, screen } from '@testing-library/react';
import { MultiBetslipSwitch } from '.';

jest.mock('@alf/uikit', () => ({
  Box: (props) => <div data-testid="box" {...props} />
}));

jest.mock('./components/Button', () => ({
  __esModule: true,
  default: (props) => {
    const { 'data-role': dataRole, children, ...rest } = props;
    return (
      <button type="button" data-role={dataRole} {...rest}>
        {children || rest.value}
      </button>
    );
  }
}));

jest.mock('../../../../storeLs', () => ({
  useBetslipLsStore: jest.fn().mockImplementation(() => 1),
  betslipLsStoreActions: {
    SET_BASKET_NUMBER: jest.fn()
  }
}));

jest.mock(
  './index.module.css',
  () => ({
    loaderOverlay: 'loaderOverlay',
    isProcessingOverlay: 'isProcessingOverlay'
  }),
  { virtual: true }
);

describe('MultiBetslipSwitch', () => {
  it('should render 5 tabs', () => {
    render(
      <MultiBetslipSwitch
        betslipCount={5}
        isProcessing={false}
        isDone={false}
        showPreorder={false}
        isVipBettingPropose={false}
        nonEmptyBetslips={[1, 3]}
      />
    );

    const buttons = screen.getAllByRole('button');
    expect(buttons).toHaveLength(5);
  });

  it('should render tab B as active when basketNumber is 1', () => {
    render(
      <MultiBetslipSwitch
        betslipCount={5}
        isProcessing={false}
        isDone={false}
        showPreorder={false}
        isVipBettingPropose={false}
        nonEmptyBetslips={[1, 3]}
      />
    );
    const buttonB = screen.getByRole('button', { name: 'B' });
    expect(buttonB).toHaveAttribute('data-role', 'tab-B-active');
  });

  it('should render tab A as inactive when basketNumber is 1', () => {
    render(
      <MultiBetslipSwitch
        betslipCount={5}
        isProcessing={false}
        isDone={false}
        showPreorder={false}
        isVipBettingPropose={false}
        nonEmptyBetslips={[1, 3]}
      />
    );
    const buttonA = screen.getByRole('button', { name: 'A' });

    expect(buttonA).toHaveAttribute('data-role', 'tab-A');
  });
});
