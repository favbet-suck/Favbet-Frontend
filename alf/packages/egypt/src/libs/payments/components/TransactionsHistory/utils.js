import { WalletColumn } from '@namespace/payments-sw';
import { AmountColumn } from './AmountColumn';
import { TransactionIdColumn } from './TransactionIdColumn';

export const formatData = (source, t) =>
  source.map(({ direction, id, status, dt, serviceId, details, ...rest }) => ({
    status,
    type: t(
      direction === 1
        ? 'web.transaction_history.type.deposit'
        : 'web.transaction_history.type.withdrawal'
    ),
    wallet: <WalletColumn serviceId={serviceId} />,
    details,
    amount: <AmountColumn {...rest} />,
    dt,
    id: <TransactionIdColumn displayId={id} {...rest} />
  }));
