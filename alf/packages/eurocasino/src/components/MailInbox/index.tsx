import { MailInbox as CoreMailInbox } from '@namespace/account';

import styles from './index.module.css';

const MailInbox = ({ id }: { id: string }) => (
  <CoreMailInbox
    id={id}
    imgName="general/not_found"
    customClassName={{
      wrapperClassName: styles.wrapperMailInbox,
      emptyClassName: {
        customIconClass: styles.emptyIcon,
        customTextClass: styles.emptyText
      }
    }}
  />
);

export default MailInbox;
