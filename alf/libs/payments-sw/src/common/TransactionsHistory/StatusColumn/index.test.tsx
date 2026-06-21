import { render } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { CANCEL_REASONS, STATUS_TYPES } from '../../../constants/history';
import { TransactionStatusPopover } from '../TransactionStatusPopover';
import { StatusColumn } from './index';

jest.mock('../TransactionStatusPopover', () => ({
  TransactionStatusPopover: jest.fn(() => (
    <div data-testid="TransactionStatusPopover" />
  ))
}));

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn().mockReturnValue({
    payments: {
      supportServicePhone: '0 (800) 213 283',
      isShowReasonOfWithdrawalCanceling: true
    }
  })
}));

describe('StatusColumn', () => {
  it('should render StatusIconWithText with correct label and status', () => {
    const { getByText } = render(
      <StatusColumn status={STATUS_TYPES.SUCCESS} type="withdraw" />
    );

    const status = getByText('web.balance.deposithistory.filter.state_2');

    expect(status).toBeInTheDocument();
  });

  it('should render TransactionStatusPopover when cancelReason is provided', () => {
    const { getByTestId } = render(
      <StatusColumn
        status={STATUS_TYPES.CANCELED}
        cancelReason={CANCEL_REASONS.BANK}
        type="withdraw"
      />
    );

    const transactionStatusPopover = getByTestId('TransactionStatusPopover');

    expect(transactionStatusPopover).toBeInTheDocument();
  });

  it('should call TransactionStatusPopover with correct props', () => {
    render(
      <StatusColumn
        status={STATUS_TYPES.CANCELED}
        cancelReason={CANCEL_REASONS.BANK}
        type="withdraw"
      />
    );

    expect(TransactionStatusPopover).toHaveBeenCalledWith(
      expect.objectContaining({
        title: 'web.balance.typeReason.bank',
        description: ['web.balance.typeReason.bankDetails']
      }),
      undefined
    );
  });

  it('should not render TransactionStatusPopover when cancelReason is not provided', () => {
    const { queryByTestId } = render(
      <StatusColumn status={STATUS_TYPES.CANCELED} type="withdraw" />
    );

    const transactionStatusPopover = queryByTestId('TransactionStatusPopover');

    expect(transactionStatusPopover).not.toBeInTheDocument();
  });

  it('should not render TransactionStatusPopover when isShowReasonOfWithdrawalCanceling is false', () => {
    useOtherSettings.mockReturnValueOnce({
      supportServicePhone: '0 (800) 213 283',
      isShowReasonOfWithdrawalCanceling: false
    });
    const { queryByTestId } = render(
      <StatusColumn
        status={STATUS_TYPES.CANCELED}
        cancelReason={CANCEL_REASONS.BANK}
        type="deposit"
      />
    );

    const transactionStatusPopover = queryByTestId('TransactionStatusPopover');

    expect(transactionStatusPopover).not.toBeInTheDocument();
  });
});
