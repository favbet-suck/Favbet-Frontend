import { lazy, Suspense } from 'react';
import { useI18n } from '@namespace/i18n';
import NavigationDrawerWrapper from '../../../../components/common/NavigationDrawerWrapper';

import styles from './index.module.css';

const Collections = lazy(() =>
  import('./components/Collections').then((module) => ({
    default: module.Collections
  }))
);

export const CollectionsPopup = ({ onClose, isOpen, casinoType }) => {
  const { t } = useI18n();

  if (!isOpen) {
    return null;
  }

  return (
    <NavigationDrawerWrapper
      isOpen={isOpen}
      onToggle={onClose}
      title={t('casinoGames.collections.search.title')}
      classNames={{ wrapperClassName: styles.wrapperClassName }}
    >
      <Suspense>
        <Collections casinoType={casinoType} onClose={onClose} />
      </Suspense>
    </NavigationDrawerWrapper>
  );
};
