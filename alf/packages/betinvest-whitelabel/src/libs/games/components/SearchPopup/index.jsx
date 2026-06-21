import { useI18n } from '@namespace/i18n';
import NavigationDrawerWrapper from '../../common/NavigationDrawerWrapper';
import { Content } from './components/Content';

export const SearchPopup = ({ onClose, isOpen, casinoType, config }) => {
  const { t } = useI18n();

  return (
    <NavigationDrawerWrapper
      onToggle={onClose}
      title={t('casinoGames.searchPopup.title')}
      isOpen={isOpen}
    >
      <Content casinoType={casinoType} onToggle={onClose} config={config} />
    </NavigationDrawerWrapper>
  );
};
