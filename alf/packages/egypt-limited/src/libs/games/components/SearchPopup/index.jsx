import { GamesControlsZustandProvider } from '@namespace/games/src';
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
      <GamesControlsZustandProvider>
        <Content casinoType={casinoType} onToggle={onClose} config={config} />
      </GamesControlsZustandProvider>
    </NavigationDrawerWrapper>
  );
};
