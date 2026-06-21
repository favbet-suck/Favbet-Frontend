import { ReactEventHandler, useCallback, useState } from 'react';
import clsx from 'clsx';
import { noop } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { useComponentConfig } from '@namespace/cms';
import { LazyResponsiveImage } from '@namespace/common';
import {
  DEFAULT_JACKPOT_CODE,
  getProviderJackpotIdentifier,
  useGetGameJackpot,
  useProvider
} from '@namespace/games';
import {
  IGameWithPlaceholder,
  SingleJackpotConfigType
} from '@namespace/games/src/types';
import { useGetImage } from '@namespace/themes';
import { CasinoSkelet } from './CasinoSkelet';
import GameJackpot from './GameJackpot';

import styles from './index.module.css';

type GetPlaceholderImgName = (
  isWideGame: boolean | undefined,
  validPath: (light: string, dark: string) => string
) => string;

const getPlaceholderImgName: GetPlaceholderImgName = (
  isWideGame,
  validPath
) => {
  if (isWideGame) {
    return validPath('wideGamePic', 'wideGamePicDark');
  }

  return validPath('gamePic', 'gamePicDark');
};

type GameImageProps = {
  game?: IGameWithPlaceholder;
  onImageLoad?: (success: boolean) => void;
  isWideGame?: boolean;
  className?: string;
  isRenderDefaultImgTag?: boolean;
  isShowJackpotTicker?: boolean;
  isDraggable?: boolean;
  isPlaceholderNameVisible?: boolean;
  sizes?: string;
  sizesRange?: string;
};

export const GameImage: React.FC<GameImageProps> = ({
  game,
  onImageLoad = noop,
  isWideGame,
  className,
  isRenderDefaultImgTag = false,
  isShowJackpotTicker = false,
  isPlaceholderNameVisible = true,
  isDraggable,
  sizes,
  sizesRange
}) => {
  const {
    name,
    image,
    instaImage,
    providerId = '',
    jackpotCode = DEFAULT_JACKPOT_CODE,
    isPlaceholder = false
  } = game || {};
  const {
    jackpots = [],
    showJackpotTickers
  }: {
    jackpots?: SingleJackpotConfigType[];
    showJackpotTickers?: boolean;
  } = useComponentConfig();
  const provider = useProvider(providerId);
  const rawGameImage = isWideGame ? instaImage : image;

  const gameImage =
    typeof rawGameImage === 'string' &&
    rawGameImage.trim() !== '' &&
    Number.isNaN(Number(rawGameImage))
      ? rawGameImage
      : undefined;

  const getImg = useGetImage();
  const [isImageLoadingEnded, setIsImageLoadingEnded] = useState(false);
  const [isImageLoadingError, setIsImageLoadingError] = useState(!gameImage);
  const [isImageSuccessfullyLoaded, setIsImageSuccessfullyLoaded] =
    useState(false);
  const jackpotIdentifier = getProviderJackpotIdentifier(
    provider.serviceId,
    jackpotCode
  );
  const gameJackpot = useGetGameJackpot(jackpotIdentifier);

  const handleLoad = useCallback<ReactEventHandler<HTMLImageElement>>(
    (e) => {
      setIsImageLoadingEnded(true);
      const img = e.target as HTMLImageElement;
      const width = img.naturalWidth;
      const height = img.naturalHeight;

      if (width > 100 && height > 100) {
        onImageLoad(true);
        setIsImageSuccessfullyLoaded(true);
      }
    },
    [onImageLoad]
  );

  const handleError = () => {
    setIsImageLoadingError(true);
  };

  const isShowJackpotTickersFromConfig = !showJackpotTickers
    ? false
    : jackpots.find((jackpot) => jackpot.providerId === provider.serviceId)
        ?.showJackpotTickers;

  const placeholderImgName = getPlaceholderImgName(isWideGame, getImg);

  return (
    <div
      className={clsx([
        styles.wrapper,
        isImageSuccessfullyLoaded && styles.loaded,
        className
      ])}
    >
      {isImageLoadingError && !isPlaceholder ? (
        <>
          <Box
            className={
              isWideGame ? styles.wideGamePlaceholder : styles.placeholder
            }
            justify="center"
          >
            <img
              className={clsx([styles.placeholderImg])}
              src={`/images/casino/common/${placeholderImgName}.svg`}
              alt={`${name} placeholder`}
            />
          </Box>
          {isPlaceholderNameVisible && (
            <AText
              className={styles.placeholderGameName}
              breed="B"
              size="s"
              color="txt_color_1"
              align="center"
            >
              {name}
            </AText>
          )}
        </>
      ) : (
        <>
          <LazyResponsiveImage
            onLoad={handleLoad}
            onError={handleError}
            visibleByDefault={isRenderDefaultImgTag}
            className={clsx([
              styles.lazyLoadImg,
              isImageLoadingEnded ? styles.show : styles.hide
            ])}
            src={gameImage}
            srcSetUnitsType="w"
            sizes={sizes || (isWideGame ? '280px' : '140px')} // avg game img width is 140px from 375 to 1920 device
            sizesRange={sizesRange || (isWideGame ? '256-828' : '128-500')}
            alt={name}
            width="100%"
            height="100%"
            {...(isDraggable !== undefined && { draggable: isDraggable })}
          />
          <CasinoSkelet
            className={isImageLoadingEnded ? styles.hide : styles.show}
          />
        </>
      )}
      {isShowJackpotTickersFromConfig &&
        gameJackpot != null &&
        isShowJackpotTicker && <GameJackpot gameJackpot={gameJackpot} />}
    </div>
  );
};
