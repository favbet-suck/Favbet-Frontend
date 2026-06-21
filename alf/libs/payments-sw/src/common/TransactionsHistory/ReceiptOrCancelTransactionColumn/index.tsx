import { Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import {
  CancelTransaction,
  CancelTransactionProps
} from '../CancelTransaction';
import { ReceiptColumn, ReceiptColumnProps } from '../ReceiptColumn';

import styles from './index.module.css';

type ReceiptOrCancelTransactionColumnProps = {
  cancelAllowed?: boolean;
  hasChild?: boolean;
  reloadHistory: () => void;
} & CancelTransactionProps &
  ReceiptColumnProps;

export const ReceiptOrCancelTransactionColumn = ({
  receiptUrl,
  receiptReturnUrl,
  iconOptions = {},
  amount,
  parent,
  isChild,
  id,
  cancelAllowed,
  hasChild,
  reloadHistory
}: ReceiptOrCancelTransactionColumnProps) => {
  const { payments } = useOtherSettings();
  const { receiptOnTransactionHistoryEnabled } = payments ?? {};

  if (cancelAllowed) {
    if (hasChild || (isChild && !parent?.cancelAllowed)) {
      return null;
    }

    return (
      <Box className={styles.wrapper}>
        <CancelTransaction
          amount={amount}
          parent={parent}
          isChild={isChild}
          id={id}
          reloadHistory={reloadHistory}
        />
      </Box>
    );
  }

  if (receiptOnTransactionHistoryEnabled) {
    return (
      <Box className={styles.wrapper} padding="0 s">
        <ReceiptColumn
          receiptUrl={receiptUrl}
          receiptReturnUrl={receiptReturnUrl}
          iconOptions={iconOptions}
        />
      </Box>
    );
  }

  return null;
};
