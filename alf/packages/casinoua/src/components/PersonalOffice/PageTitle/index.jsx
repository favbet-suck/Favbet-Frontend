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
      arrow={{ size: 'm' }}
      classNames={{ pageTitle: styles.pageTitle }}
      {...props}
    />
  );
};

export default PageTitle;
