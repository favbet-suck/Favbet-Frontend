import { render } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { PAYMENT_TYPES } from '../../constants';
import { usePaymentsStore } from '../../store';
import { DynamicBCFormLoader } from './index';

jest.mock('../../store', () => ({
  ...jest.requireActual('../../store'),
  usePaymentsStore: jest.fn()
}));

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn()
}));

jest.mock('../../components/Deposit/PaymentForms/BankCard', () => ({
  BankCardDepositForm: jest.fn(() => <div data-testid="BankCardDepositForm" />)
}));

jest.mock('../../components/Deposit/PaymentForms/BC', () => ({
  BCDepositForm: jest.fn(() => <div data-testid="BCDepositForm" />)
}));

jest.mock('../../components/Withdraw/PaymentForms/BC', () => ({
  BCWithdrawForm: jest.fn(() => <div data-testid="BCWithdrawForm" />)
}));

jest.mock(
  '../../components/Withdraw/PaymentForms/PanKeeperWithdrawForm',
  () => ({
    PanKeeperWithdrawForm: jest.fn(() => (
      <div data-testid="PanKeeperWithdrawForm" />
    ))
  })
);

describe('DynamicBCFormLoader', () => {
  const isCreatingTransaction = false;
  const shouldShowAmountCurrency = false;
  const resultData = null;
  const onDeposit = jest.fn();
  const onWithdraw = jest.fn();

  it('renders BCDepositForm when disablePankeeperUI is true and activePaymentType is DEPOSIT', () => {
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue(
      PAYMENT_TYPES.DEPOSIT
    );
    useOtherSettings.mockReturnValue({
      payments: { disablePankeeperUI: true }
    });

    const { getByTestId } = render(
      <DynamicBCFormLoader
        isCreatingTransaction={isCreatingTransaction}
        shouldShowAmountCurrency={shouldShowAmountCurrency}
        resultData={resultData}
        onDeposit={onDeposit}
        onWithdraw={onWithdraw}
      />
    );

    expect(getByTestId('BCDepositForm')).toBeInTheDocument();
  });

  it('renders BankCardDepositForm when disablePankeeperUI is false and activePaymentType is DEPOSIT', () => {
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue(
      PAYMENT_TYPES.DEPOSIT
    );
    useOtherSettings.mockReturnValue({
      payments: { disablePankeeperUI: false }
    });

    const { getByTestId } = render(
      <DynamicBCFormLoader
        isCreatingTransaction={isCreatingTransaction}
        shouldShowAmountCurrency={shouldShowAmountCurrency}
        resultData={resultData}
        onDeposit={onDeposit}
        onWithdraw={onWithdraw}
      />
    );

    expect(getByTestId('BankCardDepositForm')).toBeInTheDocument();
  });

  it('renders BCWithdrawForm when disablePankeeperUI is true and activePaymentType is WITHDRAW', () => {
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue(
      PAYMENT_TYPES.WITHDRAW
    );
    useOtherSettings.mockReturnValue({
      payments: { disablePankeeperUI: true }
    });

    const { getByTestId } = render(
      <DynamicBCFormLoader
        isCreatingTransaction={isCreatingTransaction}
        shouldShowAmountCurrency={shouldShowAmountCurrency}
        resultData={resultData}
        onDeposit={onDeposit}
        onWithdraw={onWithdraw}
      />
    );

    expect(getByTestId('BCWithdrawForm')).toBeInTheDocument();
  });

  it('renders PanKeeperWithdrawForm when disablePankeeperUI is false and activePaymentType is WITHDRAW', () => {
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue(
      PAYMENT_TYPES.WITHDRAW
    );
    useOtherSettings.mockReturnValue({
      payments: { disablePankeeperUI: false }
    });

    const { getByTestId } = render(
      <DynamicBCFormLoader
        isCreatingTransaction={isCreatingTransaction}
        shouldShowAmountCurrency={shouldShowAmountCurrency}
        resultData={resultData}
        onDeposit={onDeposit}
        onWithdraw={onWithdraw}
      />
    );

    expect(getByTestId('PanKeeperWithdrawForm')).toBeInTheDocument();
  });
});
