import { useI18n } from '@namespace/i18n';
import NavigationDrawerWrapper from '../../common/NavigationDrawerWrapper';
import { Collections } from './components/Collections';

import styles from './index.module.css';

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
      <Collections
        casinoType={casinoType}
        onClose={onClose}
        isCollectionPopup={true}
        isCasinoCollections={true}
      />
    </NavigationDrawerWrapper>
  );
};
