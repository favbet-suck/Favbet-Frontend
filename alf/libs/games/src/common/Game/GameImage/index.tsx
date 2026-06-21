import React, { ReactEventHandler, useCallback } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useComponentConfig } from '@namespace/cms';
import { LazyResponsiveImage } from '@namespace/common';
import { useGetImage } from '@namespace/themes';
import { useJackpotTotal, useProvider } from '../../../store';
import {
  GameSizeUnion,
  INormalizedGame,
  SingleJackpotConfigType
} from '../../../types';
import GameJackpot from './GameJackpot';
import { IGameImageProps } from './types';

import styles from './index.module.css';

export const GAME_IMAGE_DATA_ROLE = 'game-image';

const getPlaceholderImgName = (
  {
    gameSizeType,
    isWideGame
  }: { gameSizeType: GameSizeUnion; isWideGame: boolean },
  validPath: (light: string, dark: string) => string
) => {
  if (gameSizeType === 'wide' || isWideGame) {
    return validPath('wideGamePic', 'wideGamePicDark');
  }

  return validPath('gamePic', 'gamePicDark');
};

const getGameImage = (
  game: INormalizedGame,
  isWideGame: boolean,
  showAnimation: boolean
) => {
  if (game?.gameSizeType === 'large') {
    return game?.gamesImages.largeImage;
  }
  if (game?.gameSizeType === 'vertical') {
    return game?.gamesImages.verticalImage;
  }
  if (game?.gameSizeType === 'wide') {
    return game?.gamesImages.wideImage;
  }

  if (isWideGame) {
    return game?.instaImage;
  }
  // for now showAnimation functionality will be disabled, so we dont show vertical images instead accidentally
  // can be turned-on only when cms implements verticalImage separately
  return showAnimation ? game?.image : game?.image;
  // return showAnimation ? game?.animatedImage : game.image;
};

const GameImage: React.FC<IGameImageProps> = ({
  game,
  onImageLoad,
  isWideGame,
  className,
  showAnimation,
  turnOffJackpotTickers = false,
  dontShowGameNameOnPlaceholder,
  isGameCardMinimised,
  visibleByDefault
}) => {
  const {
    name,
    providerId,
    jackpotCode: jackpotIdentifier = '',
    gameId
  } = game;
  const {
    jackpots,
    showJackpotTickers
  }: {
    showJackpotTickers?: boolean;
    jackpots: SingleJackpotConfigType[];
  } = useComponentConfig();
  const provider = useProvider(providerId);
  const { serviceId } = provider;

  const image = getGameImage(game, !!isWideGame, !!showAnimation);
  const getImg = useGetImage();
  const gameTotalJackpotData = useJackpotTotal(jackpotIdentifier);
  const { currentWin, currency } = gameTotalJackpotData ?? {};

  const jackpotValue = currentWin ? Number(currentWin) : null;

  const isShowJackpotTickers =
    !showJackpotTickers || turnOffJackpotTickers
      ? false
      : jackpots.find((jackpot) => jackpot.providerId === serviceId)
          ?.showJackpotTickers;

  const handleLoad = useCallback<ReactEventHandler<HTMLImageElement>>(
    async (e) => {
      const img = e.target as HTMLImageElement;

      if (img.complete) {
        onImageLoad?.(true);
        e.currentTarget.classList.add(styles.imgLoaded);
      }
    },
    [onImageLoad]
  );

  const handleError = useCallback<ReactEventHandler<HTMLImageElement>>(
    (e) => {
      e.currentTarget.classList.add(styles.imgLoadedError);
      console.warn('Image failed to load:', game);
    },
    [game]
  );

  const placeholderImgName = getPlaceholderImgName(
    { gameSizeType: game.gameSizeType ?? 'standard', isWideGame: !!isWideGame },
    getImg
  );

  const isGameJackpotShown = isShowJackpotTickers && jackpotValue != null;

  // Game image sizes range: - 148px - 232px
  // avg - 200px

  return (
    <div
      className={clsx(styles.wrapper, className)}
      data-role={`gameImageWrapper_${gameId}`}
    >
      <Box className={styles.lazyLoadWrapper} data-role="game-image-lazy-load">
        <LazyResponsiveImage
          onLoad={handleLoad}
          onError={handleError}
          className={styles.lazyLoadImg}
          src={image}
          srcSetUnitsType="w"
          sizes={isWideGame ? '400px' : '200px'}
          sizesRange={isWideGame ? '500-1200' : '256-828'}
          alt={name}
          width="100%"
          height="100%"
          data-role={GAME_IMAGE_DATA_ROLE}
          visibleByDefault={visibleByDefault}
        />
      </Box>
      {isGameJackpotShown && (
        <GameJackpot gameJackpot={jackpotValue} jackpotCurrency={currency} />
      )}
      <Box
        className={isWideGame ? styles.wideGamePlaceholder : styles.placeholder}
        data-role="placeholder-image-wrapper"
      >
        <img
          className={styles.placeholderImg}
          src={`/images/casino/common/${placeholderImgName}.svg`}
          alt={`${name} placeholder`}
          width="100%"
          height="100%"
          data-role="placeholder-image"
        />
        {!dontShowGameNameOnPlaceholder && !isGameJackpotShown && (
          <AText
            breed="RU"
            size={isGameCardMinimised ? 'xs' : 'm'}
            color="txt_color_4"
            className={clsx([
              styles.gameNamePlaceholder,
              isGameCardMinimised && styles.gameNamePlaceholderMinimised
            ])}
          >
            {game.gameName}
          </AText>
        )}
      </Box>
    </div>
  );
};
export default GameImage;
