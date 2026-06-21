import { BatchCarousel } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useOtherSettings } from '@namespace/cms';
import {
  useGamesFeed,
  useGetFeedName,
  useGetLobbyPageUrl,
  useGetProvidersIds,
  useProvidersData,
  useScrollToPrevGamesPosition
} from '@namespace/games';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import {
  POPUP_TYPE,
  useGameListPopups
} from '../../../../../hooks/useGameListPopups';
import { ProviderItem } from '../../../common/ProviderItem';
import { useGetProviderTagsConfig } from '../../../hooks/useGetProviderTagsConfig';

import styles from './index.module.css';

const ProvidersBatchCarousel = ({ categoryName = '', config }) => {
  const { t } = useI18n();
  const { casinoType } = config;
  const gamesListId = categoryName ? `gamesList-${categoryName}` : '';

  useScrollToPrevGamesPosition(gamesListId, true, casinoType, [], ['/']);

  const feedName = useGetFeedName(casinoType);
  const { isProvidersLoaded } = useGamesFeed(feedName);
  const providersIds = useGetProvidersIds(feedName);
  const { casinoComingSoonProviders = {} } = useOtherSettings();
  const providersData = useProvidersData();
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
  const tagsConfig = useGetProviderTagsConfig();
  const comingSoonProviders = casinoComingSoonProviders[casinoType] || [];

  const onProviderClick = (provider) => {
    logAction(LOG_ACTIONS.CASINO_PROVIDERS, {
      ProviderName: provider
    });
  };
  const { Popups, openPopup } = useGameListPopups(casinoType);

  if (!isProvidersLoaded) {
    return null;
  }
  const providers = [...providersIds, ...comingSoonProviders];

  return (
    <>
      <BatchCarousel
        LocalizedLink={LocalizedLink}
        title={t('casinoGames.providersSlider.title')}
        classNames={{
          titleWrapper: styles.titleWrapper,
          titleClassName: styles.titleCarousel,
          sliderContainer: styles.sliderContainer,
          sliderClassName: styles.sliderClassName,
          allButtonClassName: styles.allButton
        }}
        allButton={{
          title: t('casinogames.carousel.all'),
          onClick: () => openPopup(POPUP_TYPE.PROVIDER_POPUP)
        }}
        slidesPerView={7}
        spaceBetween={8}
        breakpoints={{
          0: { slidesPerView: 2 },
          320: { slidesPerView: 3 },
          542: { slidesPerView: 4 },
          882: { slidesPerView: 5 },
          1330: { slidesPerView: 6 },
          1700: { slidesPerView: 7 }
        }}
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
      <Popups />
    </>
  );
};

export default ProvidersBatchCarousel;
