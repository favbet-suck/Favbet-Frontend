import { useMemo } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useGetImage } from '@namespace/themes';

import styles from './index.module.css';

export const Placeholder = ({ name, isLoaded, onLoad }) => {
  const getImage = useGetImage();

  const imageName = getImage('gamePic', 'gamePicDark');

  const imageSource = useMemo(() => {
    return `/images/casino/common/${imageName}.svg`;
  }, [imageName]);

  return (
    <>
      <Box
        justify="center"
        className={clsx(styles.wrapper, {
          [styles.loaded]: isLoaded
        })}
      >
        <img
          onLoad={onLoad}
          alt={`${name} placeholder`}
          className={styles.image}
          src={imageSource}
        />
      </Box>
      <AText
        size="s"
        breed="B"
        align="center"
        color="txt_color_1"
        className={styles.description}
      >
        {name}
      </AText>
    </>
  );
};
