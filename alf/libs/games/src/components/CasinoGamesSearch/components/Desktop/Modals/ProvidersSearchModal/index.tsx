import { useCallback, useMemo, useState } from 'react';
import clsx from 'clsx';
import { Box, Search, SearchEmpty } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { useColorScheme } from '@namespace/themes';
import GamesProviders from '../../../../../../common/GamesProviders';
import {
  MAX_RECOMMENDED_PROVIDERS_AMOUNT,
  MIN_GAMES_PROVIDERS_SEARCH_QUERY_LENGTH
} from '../../../../../../constants';
import { useGetFeedName } from '../../../../../../hooks';
import {
  useGetRecommendedProvidersIds,
  useProvidersData
} from '../../../../../../store';
import { CasinoTypeUnion } from '../../../../../../types';
import BaseSearchModal from '../../../Shared/BaseSearchModal';

import styles from './index.module.css';

export const ProvidersSearchModal = ({
  providersIds,
  casinoType,
  selectedProvider,
  showProvidersTags,
  onToggle,
  onClose
}: {
  providersIds: string[];
  casinoType: CasinoTypeUnion;
  selectedProvider?: string;
  showProvidersTags?: boolean;
  onToggle: () => void;
  onClose: () => void;
}) => {
  const { t } = useI18n();
  const { isDarkModeEnabled } = useColorScheme();
  const { isDesktop } = useDeviceStore();
  const feedName = useGetFeedName(casinoType);

  const providersData = useProvidersData();
  const recomendedProvidersIds = useGetRecommendedProvidersIds(
    casinoType,
    MAX_RECOMMENDED_PROVIDERS_AMOUNT
  );

  const [query, setQuery] = useState('');

  const handleQueryChange = useCallback((newValue: string) => {
    setQuery(newValue);
  }, []);

  const isQueryFilledValid =
    query.length >= MIN_GAMES_PROVIDERS_SEARCH_QUERY_LENGTH;

  const isRecommendedProvidersIdsShown =
    !!recomendedProvidersIds?.length && !isQueryFilledValid;

  const filteredProvidersIds = useMemo(() => {
    if (isQueryFilledValid) {
      const lowerCaseQuery = query.toLowerCase();

      return providersIds.filter((id) =>
        providersData[id].providerName.toLowerCase().includes(lowerCaseQuery)
      );
    }

    return providersIds;
  }, [isQueryFilledValid, providersIds, providersData, query]);

  const providerIdsToDisplayInMainSection = isQueryFilledValid
    ? filteredProvidersIds
    : filteredProvidersIds.filter(
        (providerId) => !recomendedProvidersIds.includes(providerId)
      );

  const providerIcon: string | null = !isDesktop
    ? 'icons/general/state/settings-default'
    : null;

  return (
    <BaseSearchModal
      title={t('web.games.search.filters.providers')}
      onClose={onClose}
      icon={providerIcon || undefined}
      classNamesConfig={{
        modalWrapperClassName: styles.providersModalWrapper,
        modalBodyClassName: styles.providersModalMody
      }}
    >
      <Box direction="column" className={styles.providersSearchContent}>
        <Search
          data-role="c-providers-search-modal-search-input"
          setQuery={handleQueryChange}
          query={query}
          minQueryLength={MIN_GAMES_PROVIDERS_SEARCH_QUERY_LENGTH}
          usePopover={false}
          haveToCloseOutsideClick={false}
          placeholder={t('casinoproviders.searchplaceholder')}
          classNames={{
            wrapperClass: styles.searchWrapper
          }}
        />
        <Box
          className={styles.providersModalBodyScrollableContainer}
          data-role="providers-modal-body-scrollable-container"
        >
          {isRecommendedProvidersIdsShown && (
            <Box
              className={styles.recommendedProvidersSectionWrapper}
              data-role="recommended-providers-section-wrapper"
            >
              <Box
                className={clsx([
                  styles.recommendedProvidersBg,
                  isDarkModeEnabled && styles.recommendedProvidersBgDark
                ])}
                data-role="recommended-providers-bg"
              />
              <GamesProviders
                providersIds={recomendedProvidersIds}
                casinoType={casinoType}
                selectedProvider={selectedProvider}
                onToggle={onToggle}
                feedName={feedName}
                showProvidersTags={showProvidersTags}
                title="web.providers.favourites"
                titleColor={isDarkModeEnabled ? 'txt_color_3' : 'txt_color_4'}
              />
            </Box>
          )}
          {!!providerIdsToDisplayInMainSection?.length && (
            <GamesProviders
              providersIds={providerIdsToDisplayInMainSection}
              casinoType={casinoType}
              selectedProvider={selectedProvider}
              onToggle={onToggle}
              feedName={feedName}
              showProvidersTags={showProvidersTags}
              title={
                isRecommendedProvidersIdsShown
                  ? 'web.providers.other'
                  : undefined
              }
              titleColor="txt_color_3"
            />
          )}
        </Box>

        {!filteredProvidersIds?.length && (
          <Box
            direction="row"
            align="center"
            justify="center"
            className={styles.searchEmptyWrapper}
            data-role="providers-search-empty-wrapper"
          >
            <SearchEmpty
              text={t('casinoGames.notFound')}
              infoText={t('web.games.search.sorry')}
            />
          </Box>
        )}
      </Box>
    </BaseSearchModal>
  );
};
