import { memo, useMemo } from 'react';
import clsx from 'clsx';
import { BatchCarousel } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { useGetLiveRtpCategory } from '@namespace/games';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { useIsLoggedIn } from '@namespace/user/src/store';
import { useGetGameTagsConfig } from '../../hooks';
import { GameWrapperExternal } from '../GameWrapperExternal';
import { GameWrapperInternal } from '../GameWrapperInternal';

import styles from './index.module.css';

const CarouselGamesList = memo(
  ({
    games = [],
    classNames = {},
    config = {},
    onGameClick,
    isExternal = false,
    isLaunchOnTap = false,
    isWithLiveRtpInfo,
    title,
    sliderContainerClassName = '',
    link,
    showLinkButton,
    displayedItemsCount,
    ...rest
  }) => {
    const { isDesktop } = useDeviceStore();
    const { showTags = true, casinoType, showGameNames } = config;
    const isLoggedIn = useIsLoggedIn();
    const liveRtpCategory = useGetLiveRtpCategory();
    const { t, language } = useI18n();

    const GameWrapperComponent = useMemo(
      () => (isExternal ? GameWrapperExternal : GameWrapperInternal),
      [isExternal]
    );

    const gameTagsConfig = useGetGameTagsConfig();

    const { cardItemClassName = '' } = classNames;

    const baseGameProps = {
      showTags,
      isDesktop,
      casinoType,
      gameTags: gameTagsConfig,
      showGameNames,
      onGameClick,
      isLaunchOnTap
    };

    const displayedGames = displayedItemsCount
      ? games.slice(0, displayedItemsCount)
      : games;

    return (
      <BatchCarousel
        language={language}
        LocalizedLink={LocalizedLink}
        title={t(title)}
        link={link}
        classNames={{
          titleClassName: styles.title,
          sliderContainer: clsx(
            styles.sliderContainer,
            sliderContainerClassName
          )
        }}
        slidesPerView={12}
        spaceBetween={8}
        breakpoints={{
          0: { slidesPerView: 2 },
          320: { slidesPerView: 3 },
          542: { slidesPerView: 4 },
          712: { slidesPerView: 5 },
          882: { slidesPerView: 6 },
          1023: { slidesPerView: 6 },
          1152: { slidesPerView: 7 },
          1280: { slidesPerView: 8 },
          1366: { slidesPerView: 9 },
          1508: { slidesPerView: 10 },
          1700: { slidesPerView: 11 },
          1880: { slidesPerView: 12 }
        }}
        {...(showLinkButton && {
          allButton: { title: t('casinogames.carousel.all') }
        })}
      >
        {displayedGames.map((game, index) => (
          <GameWrapperComponent
            game={game}
            index={index}
            key={game.gameId || `placeholder-${index}`}
            isLoggedInUser={isLoggedIn}
            className={clsx(cardItemClassName, styles.gameItem)}
            {...(isWithLiveRtpInfo && {
              liveRtpInfo: liveRtpCategory?.data?.[game.launchGameId]
            })}
            {...baseGameProps}
            {...rest}
          />
        ))}
      </BatchCarousel>
    );
  }
);

export default CarouselGamesList;
