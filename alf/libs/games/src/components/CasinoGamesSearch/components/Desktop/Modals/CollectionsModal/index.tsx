import { useI18n } from '@namespace/i18n';
import type { CasinoTypeUnion } from '../../../../../../types';
import BaseSearchModal from '../../../Shared/BaseSearchModal';
import { CollectionsContainer } from './CollectionsContainer';

import styles from './index.module.css';

export const CollectionsModal = ({
  onClose,
  casinoType
}: {
  onClose: () => void;
  casinoType: CasinoTypeUnion;
}) => {
  const { t } = useI18n();

  return (
    <BaseSearchModal
      title={t('web.games.widget.collections')}
      onClose={onClose}
      classNamesConfig={{
        modalWrapperClassName: styles.collectionsModal,
        modalBodyClassName: styles.modalContent
      }}
    >
      <CollectionsContainer casinoType={casinoType} onClose={onClose} />
    </BaseSearchModal>
  );
};
