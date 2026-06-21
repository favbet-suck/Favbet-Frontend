import { MailOutbox as CoreMailOutbox } from '@namespace/account';

import styles from './index.module.css';

const MailOutbox = ({ id }: { id: string }) => (
  <CoreMailOutbox
    id={id}
    imgName="general/not_found"
    customClassName={{
      wrapperClassName: styles.wrapperMailOutbox,
      emptyClassName: {
        customIconClass: styles.emptyIcon,
        customTextClass: styles.emptyText
      }
    }}
  />
);

export default MailOutbox;
