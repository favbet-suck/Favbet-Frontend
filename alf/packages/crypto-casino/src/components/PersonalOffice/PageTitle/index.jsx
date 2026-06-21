import { PageTitle as CorePageTitle } from '@namespace/account';

import styles from './index.module.css';

const PageTitle = (props) => (
  <CorePageTitle
    isFullMobileHeaderLink={true}
    arrow={{ size: 'm', name: 'icons/general/nav/left' }}
    classNames={{
      pageTitle: styles.pageTitle,
      headerClassNames: styles.headerClassNames
    }}
    {...props}
  />
);

export default PageTitle;
