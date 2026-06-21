import { useMemo, useState } from 'react';
import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import { AText, Box, Input } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import {
  useGetLobbyPageUrl,
  useLoadFeedProviders,
  useProvidersData
} from '@namespace/games';
import { useDebounce } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { ProviderItem } from '../../../../common/ProviderItem';
import { useGetProviderTagsConfig } from '../../../../hooks/useGetProviderTagsConfig';

import styles from './index.module.css';

const GamesProviders = ({
  providersIds,
  comingSoonProviders = [],
  selectedProvider,
  casinoType,
  onToggle,
  showProvidersTags,
  feedName
}) => {
  const { t } = useI18n();
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedQuery = useDebounce(searchQuery, 500);
  const [isSearchAnalyticsSent, setIsSearchAnalyticsSent] = useState(false);
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
  const providersData = useProvidersData();
  useLoadFeedProviders({ feedName, limit: 1 });

  const onProviderClick = (provider) => {
    logAction(LOG_ACTIONS.CASINO_PROVIDERS, {
      ProviderName: provider
    });
    onToggle();
  };

  const tagsConfig = useGetProviderTagsConfig();

  const onSearchChange = (e) => {
    if (!isSearchAnalyticsSent) {
      logAction(LOG_ACTIONS.CASINO_PROVIDERS_SEARCH_ACTIVE);
      setIsSearchAnalyticsSent(true);
    }

    setSearchQuery(e.target.value);
  };

  const isActiveSearch = debouncedQuery.length > 2;

  const filteredProvidersIds = useMemo(() => {
    if (isActiveSearch) {
      const ids = providersIds?.filter((providerId) =>
        providersData[providerId]?.name
          ?.toLowerCase()
          ?.includes(debouncedQuery.toLowerCase())
      );

      logAction(LOG_ACTIONS.CASINO_PROVIDER_SEARCH, {
        results_count: ids.length,
        value: debouncedQuery,
        search_query: debouncedQuery
      });

      return ids;
    }

    return providersIds;
  }, [isActiveSearch, providersIds, providersData, debouncedQuery]);

  return (
    <Box flex="1" direction="column">
      <Box direction="column" className={styles.searchPopupWrapper}>
        <Input
          size="s"
          type="text"
          value={searchQuery}
          onChange={onSearchChange}
          placeholder={t('casinogames.providerpopup.input.placeholder')}
          iconLeft={<Icon name="icons/general/state/search" size="m" />}
        />
        <Box top="xs" />
        <AText breed="R" size="s" color="input_help_txt">
          {t('casinoGames.providerPopup.input.hint')}
        </AText>
      </Box>
      {filteredProvidersIds?.length ? (
        <Box direction="column" className={styles.providersSectionsWrapper}>
          {isActiveSearch && (
            <AText
              className={styles.title}
              color="txt_color_1"
              breed="B"
              size="xl"
            >
              {t('casinoGames.providerPopup.results.title')}
            </AText>
          )}
          <Box className={styles.providersWrapper}>
            {filteredProvidersIds?.map((providerId) => {
              const { id, ...rest } = providersData[providerId];

              return (
                <ProviderItem
                  key={id}
                  id={id}
                  {...rest}
                  onClick={onProviderClick}
                  link={`${lobbyPageUrl}/${id}/all`}
                  tagsConfig={tagsConfig}
                  classNames={{
                    providerWrapperClassName: clsx([
                      styles.providerContainer,
                      selectedProvider === id && styles.selectedProvider
                    ])
                  }}
                  showProvidersTags={showProvidersTags}
                />
              );
            })}
            {!isActiveSearch && !isEmpty(comingSoonProviders) && (
              <Box
                className={styles.comingSoonProvidersWrapper}
                margin="ms 0 0 0"
                direction="column"
              >
                <Box margin="0 0 s 0">
                  <AText bred="B" size="l" color="txt_color_1">
                    {t('web.games.providersearch.comingsoon')}
                  </AText>
                </Box>
                <Box className={styles.providersWrapper}>
                  {comingSoonProviders.map(({ id, ...rest }) => {
                    return (
                      <ProviderItem
                        key={id}
                        id={id}
                        {...rest}
                        onClick={onProviderClick}
                        tagsConfig={tagsConfig}
                        classNames={{
                          providerWrapperClassName: clsx([
                            styles.providerContainer,
                            selectedProvider === id && styles.selectedProvider
                          ]),
                          providerLogoClassName: clsx([
                            styles.providerImage,
                            styles.comingSoonProviderImage
                          ])
                        }}
                        showProvidersTags={showProvidersTags}
                      />
                    );
                  })}
                </Box>
              </Box>
            )}
          </Box>
        </Box>
      ) : (
        <Box justify="center" flex="1" className={styles.emptyState}>
          <AText breed="B" size="xl" color="txt_color_2">
            {t('casinoGames.providerPopup.emptyState.title')}
          </AText>
        </Box>
      )}
    </Box>
  );
};

export default GamesProviders;
