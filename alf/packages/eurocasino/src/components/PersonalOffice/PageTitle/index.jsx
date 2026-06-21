import { PageTitle as CorePageTitle } from '@namespace/account';
import { useNativeAppStore } from '@namespace/native-app';

import styles from './index.module.css';

const PageTitle = (props) => {
  const { isNativeApp } = useNativeAppStore();

  if (isNativeApp) {
    return null;
  }

  return (
    <CorePageTitle
      isFullMobileHeaderLink={true}
      arrow={{ size: 'xs', name: 'icons/general/nav/left' }}
      classNames={{
        pageTitle: styles.pageTitle,
        headerClassNames: styles.headerClassNames
      }}
      {...props}
    />
  );
};

export default PageTitle;
