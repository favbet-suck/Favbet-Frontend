import { FC, ReactEventHandler, useCallback, useState } from 'react';
import clsx from 'clsx';
import { Box, LazyLoadImage } from '@alf/uikit';
import { useGetImage } from '@namespace/themes';
import { ISearchItemGameAvatarProps } from './types';

import styles from './index.module.css';

// TODO: some copy past here from GameImage component.
// maybe possible to move smth in reusable logic

export const SearchItemGameAvatar: FC<ISearchItemGameAvatarProps> = ({
  game
}) => {
  const { gameCode, image } = game;
  const getImg = useGetImage();

  const gameImageSrc = image;
  const placeholderImg = `/images/casino/common/${getImg(
    'gamePic',
    'gamePicDark'
  )}.svg`;

  const [imageSrc, setImageSrc] = useState(gameImageSrc);

  const handleLoad = useCallback<ReactEventHandler<HTMLImageElement>>(
    (e) => {
      const img = e.target as HTMLImageElement;
      const width = img.naturalWidth;
      const height = img.naturalHeight;

      if (width < 100 && height < 100) {
        setImageSrc(placeholderImg);
      }
    },
    [placeholderImg]
  );

  const handleError = useCallback(() => {
    setImageSrc(placeholderImg);
  }, [placeholderImg]);

  return (
    <Box className={styles.searchImageWrapper}>
      <LazyLoadImage
        src={imageSrc}
        alt={`search-result-${gameCode}`}
        className={clsx([styles.searchItemGameAvatar])}
        onLoad={handleLoad}
        onError={handleError}
        placeholderSrc={placeholderImg}
      />
    </Box>
  );
};
