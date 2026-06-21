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
    isLaunchOnTap = true,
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
    const { language } = useI18n();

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
        title={title}
        link={link}
        classNames={{
          titleClassName: styles.title,
          sliderContainer: clsx(
            styles.sliderContainer,
            sliderContainerClassName
          )
        }}
        slidesPerView={5}
        spaceBetween={isDesktop ? 24 : 8}
        breakpoints={{
          0: { slidesPerView: 2 },
          320: { slidesPerView: 3 },
          542: { slidesPerView: 4 },
          712: { slidesPerView: 5 }
        }}
        showArrowsIfNoScroll={false}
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
