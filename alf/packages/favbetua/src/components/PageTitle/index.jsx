import { PageTitle as CorePageTitle } from '@namespace/account';

import styles from './index.module.css';

const PageTitle = (props) => {
  return (
    <CorePageTitle
      classNames={{ pageTitle: styles.pageTitle }}
      skipTitlePrefix={false}
      {...props}
    />
  );
};

export default PageTitle;
