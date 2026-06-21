import { useRef, useState } from 'react';
import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import { AText, Box, Input } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useOtherSettings } from '@namespace/cms';
import { useFixScroll } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import {
  MAX_RECOMMENDED_PROVIDERS_AMOUNT,
  useGamesFeed,
  useGetLobbyPageUrl,
  useGetRecommendedProvidersIds,
  useProvidersData
} from '@namespace/games';
import { CasinoTypeUnion } from '@namespace/games/src/types';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useHistory } from '@namespace/router';
import { useGetProviderTagsConfig } from '../../../hooks/useGetProviderTagsConfig';
import ProviderImage from '../../ProviderImage';
import EmptyImage from './img/notfound.png';
import { ProviderFavoritesItem } from './ProviderFavoritesItem';
import { ProviderHeader } from './ProviderHeader';
import { ProviderItem } from './ProviderItem';

import styles from './index.module.css';

type GamesProvidersProps = {
  providersIds: string[];
  comingSoonProviders?: {
    providerLogo: string;
    providerColoredLogo: string;
    providerName: string;
    id: string;
  }[];
  selectedProvider: string;
  casinoType: CasinoTypeUnion;
  onClose: () => void;
  showProvidersTags: boolean;
  feedName: string;
};

const GamesProviders = ({
  providersIds,
  comingSoonProviders: comingSoonProvidersProp = [],
  selectedProvider,
  casinoType,
  onClose,
  showProvidersTags,
  feedName
}: GamesProvidersProps) => {
  const { t } = useI18n();
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchAnalyticsSent, setIsSearchAnalyticsSent] = useState(false);
  const { showGamesCountersForCategoriesAndProviders = false } =
    useOtherSettings();
  const containerRef = useRef(null);
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
  const { push } = useHistory();
  const providersData = useProvidersData();
  const casinoLobby = useGamesFeed(feedName);
  const comingSoonProviders = comingSoonProvidersProp || [];
  const { isMobile } = useDeviceStore();
  useFixScroll('GamesProviders', containerRef, true);
  const recommendedProvidersIds = useGetRecommendedProvidersIds(
    casinoType,
    MAX_RECOMMENDED_PROVIDERS_AMOUNT
  );

  const onProviderClick = (provider: string) => {
    logAction(LOG_ACTIONS.CASINO_PROVIDERS, {
      ProviderName: provider
    });
    onClose();
    push(`${lobbyPageUrl}/${provider}/all`);
  };

  const tagsConfig = useGetProviderTagsConfig();

  const onSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!isSearchAnalyticsSent) {
      logAction(LOG_ACTIONS.CASINO_PROVIDERS_SEARCH_ACTIVE);
      setIsSearchAnalyticsSent(true);
    }

    setSearchQuery(e.target.value);
  };

  const isActiveSearch = searchQuery.length > 2;

  const filteredProvidersIds = isActiveSearch
    ? providersIds.filter((providerId) =>
        providersData[providerId]?.providerName
          ?.toLowerCase()
          ?.includes(searchQuery.toLowerCase())
      )
    : providersIds;

  return (
    <Box flex="1" direction="column" margin="0 m ms m">
      <Box margin="m 0 ms 0" direction="column">
        <Input
          size="s"
          type="text"
          value={searchQuery}
          onChange={onSearch}
          clearable={true}
          placeholder={t('casinoGames.providerPopup.input.placeholder')}
          iconLeft={<Icon name="icons/general/action/search" size="m" />}
        />
        <Box top="xs" />
        <AText breed="R" size="s" color="input_help_txt">
          {t('casinoGames.providerPopup.input.hint')}
        </AText>
      </Box>
      {filteredProvidersIds.length ? (
        <Box
          direction="column"
          className={styles.providersSectionsWrapper}
          ref={containerRef}
        >
          {!isActiveSearch && !isEmpty(recommendedProvidersIds) && (
            <>
              <Box direction="column">
                <ProviderHeader
                  title={t('web.casinogames.providerpopup.favorites')}
                />
                <Box
                  className={
                    isMobile
                      ? styles.providersFavoritesWrapper
                      : styles.providersWrapper
                  }
                >
                  {recommendedProvidersIds.map((providerId: string) => {
                    const {
                      providerLogo,
                      providerColoredLogo,
                      providerName,
                      id,
                      tag
                    } = providersData[providerId];
                    const providersTotalGames =
                      casinoLobby.providersTotalGames?.[providerId];

                    return (
                      <ProviderFavoritesItem
                        key={id}
                        id={id}
                        providerLogo={providerLogo || ''}
                        providerColoredLogo={providerColoredLogo || ''}
                        providerName={providerName}
                        tag={tag}
                        providersTotalGames={providersTotalGames}
                        selectedProvider={selectedProvider}
                        showProvidersTags={showProvidersTags}
                        showGamesCountersForCategoriesAndProviders={
                          showGamesCountersForCategoriesAndProviders
                        }
                        tagsConfig={tagsConfig}
                        onProviderClick={onProviderClick}
                      />
                    );
                  })}
                </Box>
              </Box>
              <ProviderHeader
                title={t('web.casinogames.providerpopup.other')}
                classNames={{
                  headerTitleWrapperClassName: styles.otherProvidersWrapper
                }}
              />
            </>
          )}

          <Box className={styles.providersWrapper}>
            {filteredProvidersIds.map((providerId) => {
              const {
                providerLogo,
                providerColoredLogo,
                providerName,
                id,
                tag
              } = providersData[providerId];
              const providersTotalGames =
                casinoLobby.providersTotalGames?.[providerId];

              return (
                <ProviderItem
                  key={id}
                  id={id}
                  providerLogo={providerLogo || ''}
                  providerColoredLogo={providerColoredLogo || ''}
                  providerName={providerName}
                  tag={tag}
                  providersTotalGames={providersTotalGames}
                  selectedProvider={selectedProvider}
                  showProvidersTags={showProvidersTags}
                  showGamesCountersForCategoriesAndProviders={
                    showGamesCountersForCategoriesAndProviders
                  }
                  tagsConfig={tagsConfig}
                  onProviderClick={onProviderClick}
                />
              );
            })}
          </Box>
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
                {comingSoonProviders.map(
                  ({ providerLogo, providerColoredLogo, providerName, id }) => {
                    return (
                      <Box key={`${providerName}-${id}`}>
                        <Box
                          justify="center"
                          align="center"
                          className={clsx([
                            styles.providerContainer,
                            styles.comingSoonProviderContainer
                          ])}
                        >
                          <ProviderImage
                            label={providerName}
                            providerLogo={providerLogo}
                            providerColoredLogo={providerColoredLogo}
                            classNames={{
                              providerLogoClassName: clsx([
                                styles.providerImage,
                                styles.comingSoonProviderImage
                              ])
                            }}
                          />
                        </Box>
                      </Box>
                    );
                  }
                )}
              </Box>
            </Box>
          )}
        </Box>
      ) : (
        <Box justify="center" flex="1" bottom="ms">
          <Box direction="column" align="center">
            <img src={EmptyImage} alt="" className={styles.emptyImage} />
            <AText breed="R" size="m" color="txt_color_4">
              {t('casinoGames.providerPopup.emptyState.title')}
            </AText>
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default GamesProviders;
