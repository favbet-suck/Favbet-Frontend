import { TextCopy } from '@namespace/common';

import styles from '../index.module.css';

export const TransactionIdColumn = ({ displayId, fullBlockchainId }) => (
  <TextCopy
    gap="xs"
    breed="R"
    iconSize="s"
    color="po_txt_color_1"
    iconColor="po_txt_color_3"
    textDisplay={displayId}
    textCopy={fullBlockchainId ?? displayId}
    classNames={{ copyTextWrapper: styles.copyTextWrapper }}
    textNotify="ID"
    dataRoles={{
      dataRoleText: 'transactions-history-copyId-value',
      dataRoleIcon: 'transactions-history-copyId-icon'
    }}
  />
);
