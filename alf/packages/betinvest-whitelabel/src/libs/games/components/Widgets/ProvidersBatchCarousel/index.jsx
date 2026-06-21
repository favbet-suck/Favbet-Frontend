import { useState } from 'react';
import { BatchCarousel } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useOtherSettings } from '@namespace/cms';
import {
  useGetFeedName,
  useGetLobby,
  useGetLobbyPageUrl,
  useGetProvidersIds,
  useProvidersData,
  useScrollToPrevGamesPosition
} from '@namespace/games';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { ProviderItem } from '../../../common/ProviderItem';
import { useGetIsMainLobby } from '../../../hooks';
import { useGetProviderTagsConfig } from '../../../hooks/useGetProviderTagsConfig';
import { ProvidersPopup } from '../../ProvidersPopup';

import styles from './index.module.css';

export const ProvidersBatchCarousel = ({ categoryName = '', config }) => {
  const { casinoType } = config;
  const gamesListId = categoryName ? `gamesList-${categoryName}` : '';

  useScrollToPrevGamesPosition(gamesListId, true, casinoType);

  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const { t, language } = useI18n();

  const togglePopup = () => {
    setIsPopupOpen((prev) => !prev);
  };

  const isMainLobby = useGetIsMainLobby();
  const feedName = useGetFeedName(casinoType);
  const { isProvidersLoaded } = useGetLobby(casinoType) || {};
  const providersIds = useGetProvidersIds(feedName, casinoType);
  const { casinoComingSoonProviders = {} } = useOtherSettings();
  const providersData = useProvidersData();
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
  const tagsConfig = useGetProviderTagsConfig();
  const comingSoonProviders = casinoComingSoonProviders[casinoType] || [];

  const onProviderClick = (provider) => {
    logAction(LOG_ACTIONS.CASINO_PROVIDERS, {
      ProviderName: provider
    });

    togglePopup();
  };

  if (!isProvidersLoaded) {
    return null;
  }
  const providers = [...providersIds, ...comingSoonProviders];

  return (
    <>
      <BatchCarousel
        language={language}
        LocalizedLink={LocalizedLink}
        title={t('casinoGames.providersSlider.title')}
        classNames={{
          titleClassName: styles.titleCarousel,
          sliderContainer: styles.sliderContainer,
          sliderClassName: styles.sliderClassName
        }}
        slidesPerView={7}
        spaceBetween={8}
        breakpoints={{
          320: { slidesPerView: 3 },
          542: { slidesPerView: 4 },
          882: { slidesPerView: 5 },
          1330: { slidesPerView: 6 },
          1700: { slidesPerView: 7 }
        }}
        {...(isMainLobby && {
          allButton: {
            title: t('casinogames.carousel.all'),
            onClick: togglePopup
          }
        })}
      >
        {providers.map((provider) => {
          const { id, ...rest } =
            provider instanceof Object ? provider : providersData[provider];

          return (
            <ProviderItem
              key={id}
              id={id}
              {...rest}
              link={`${lobbyPageUrl}/${provider}/all`}
              onClick={onProviderClick}
              tagsConfig={tagsConfig}
              showProvidersTags={true}
            />
          );
        })}
      </BatchCarousel>
      {isMainLobby && (
        <ProvidersPopup
          isOpen={isPopupOpen}
          casinoType={casinoType}
          onClose={togglePopup}
          showProvidersTags={true}
          showProviders={true}
        />
      )}
    </>
  );
};
