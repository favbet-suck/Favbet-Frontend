import { useOtherSettings } from '@namespace/cms';
import {
  useGetFeedName,
  useGetProvidersIds,
  useGetURLFilters
} from '@namespace/games';
import { useI18n } from '@namespace/i18n';
import NavigationDrawerWrapper from '../../common/NavigationDrawerWrapper';
import GamesProviders from './components/GamesProviders';

export const ProvidersPopup = ({
  onClose,
  isOpen,
  casinoType,
  showProvidersTags,
  showProviders
}) => {
  const feedName = useGetFeedName(casinoType);
  const providersIds = useGetProvidersIds(feedName, casinoType);
  const [selectedProvider] = useGetURLFilters(casinoType);
  const { casinoComingSoonProviders = {} } = useOtherSettings();
  const { t } = useI18n();

  const comingSoonProviders = casinoComingSoonProviders[casinoType];

  if (!showProviders) {
    return null;
  }

  return (
    <NavigationDrawerWrapper
      isOpen={isOpen}
      onToggle={onClose}
      title={t('casinoGames.providerPopup.title')}
    >
      <GamesProviders
        feedName={feedName}
        providersIds={providersIds}
        comingSoonProviders={comingSoonProviders}
        casinoType={casinoType}
        selectedProvider={selectedProvider}
        onToggle={onClose}
        showProvidersTags={showProvidersTags}
      />
    </NavigationDrawerWrapper>
  );
};
