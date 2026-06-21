import { useCallback, useState } from 'react';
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
import { useGetImage } from '@namespace/themes';
import { CasinoSkelet } from './CasinoSkelet';
import GameJackpot from './GameJackpot';

import styles from './index.module.css';

const getPlaceholderImgName = (validPath) =>
  validPath('gamePic', 'gamePicDark');

export const GameImage = ({
  game = {},
  onImageLoad = noop,
  hideNameOnPlaceholder = false,
  className
}) => {
  const {
    name,
    image,
    providerId,
    jackpotCode = DEFAULT_JACKPOT_CODE,
    isPlaceholder = false
  } = game;

  const { showJackpotTickers } = useComponentConfig();
  const provider = useProvider(providerId);

  const getImg = useGetImage();
  const [isImageLoadingEnded, setIsImageLoadingEnded] = useState(false);
  const [isImageLoadingError, setIsImageLoadingError] = useState(false);
  const [isImageSuccessfullyLoaded, setIsImageSuccessfullyLoaded] =
    useState(false);

  const jackpotIdentifier = getProviderJackpotIdentifier(
    provider.serviceId,
    jackpotCode
  );

  const gameJackpot = useGetGameJackpot(jackpotIdentifier);

  const handleLoad = useCallback(
    (e) => {
      setIsImageLoadingEnded(true);
      const width = e.target.naturalWidth;
      const height = e.target.naturalHeight;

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

  const placeholderImgName = getPlaceholderImgName(getImg);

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
          <Box className={styles.placeholder} justify="center">
            <img
              className={clsx([styles.placeholderImg])}
              src={`/images/casino/common/${placeholderImgName}.svg`}
              alt={`${name} placeholder`}
            />
          </Box>
          {!hideNameOnPlaceholder ? (
            <AText
              className={styles.placeholderGameName}
              breed="B"
              size="s"
              color="txt_color_1"
              align="center"
            >
              {name}
            </AText>
          ) : null}
        </>
      ) : (
        <>
          {!isPlaceholder && (
            <LazyResponsiveImage
              onLoad={handleLoad}
              onError={handleError}
              className={clsx([
                styles.lazyLoadImg,
                isImageLoadingEnded ? styles.show : styles.hide
              ])}
              src={image}
              srcSetUnitsType="x"
              alt={name}
              width="100%"
              height="100%"
            />
          )}
          <CasinoSkelet
            className={isImageLoadingEnded ? styles.hide : styles.show}
          />
        </>
      )}
      {showJackpotTickers && gameJackpot != null && (
        <GameJackpot gameJackpot={gameJackpot} />
      )}
    </div>
  );
};
