import { lazy, Suspense } from 'react';
import { useOtherSettings } from '@namespace/cms';
import {
  useGetFeedName,
  useGetProvidersIds,
  useGetURLFilters
} from '@namespace/games';
import { useI18n } from '@namespace/i18n';
import NavigationDrawerWrapper from '../../../../components/common/NavigationDrawerWrapper';

const GamesProviders = lazy(() => import('./components/GamesProviders'));

export const ProvidersPopup = ({
  onClose,
  isOpen,
  casinoType,
  showProvidersTags
}) => {
  const feedName = useGetFeedName(casinoType);
  const providersIds = useGetProvidersIds(feedName);
  const [selectedProvider] = useGetURLFilters(casinoType);
  const { casinoComingSoonProviders = {} } = useOtherSettings();
  const { t } = useI18n();

  const comingSoonProviders = casinoComingSoonProviders[casinoType];

  return (
    <NavigationDrawerWrapper
      isOpen={isOpen}
      onToggle={onClose}
      title={t('casinoGames.providerPopup.title')}
    >
      <Suspense>
        <GamesProviders
          feedName={feedName}
          providersIds={providersIds}
          comingSoonProviders={comingSoonProviders}
          casinoType={casinoType}
          selectedProvider={selectedProvider}
          onToggle={onClose}
          showProvidersTags={showProvidersTags}
        />
      </Suspense>
    </NavigationDrawerWrapper>
  );
};
