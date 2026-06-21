import { ReactElement } from 'react';
import { useOtherSettings } from '@namespace/cms';
import { useGetThemeConfig } from '@namespace/themes';

import styles from './index.module.css';

type LoaderProps = {
  imgSrc?: string;
  className?: string;
};

export const Loader = ({
  imgSrc = '',
  className = ''
}: LoaderProps): ReactElement => {
  const { loader: { isRotate = false } = {} } = useOtherSettings();
  const { imgSrc: themeConfigImgSrc, imgStyle = {} } =
    useGetThemeConfig('Loader');

  const actualImgSrc = imgSrc || themeConfigImgSrc || '/images/loader.svg';

  return (
    <div
      className={`${styles.container} ${className} ${
        isRotate ? styles.spin : ''
      }`}
    >
      <img
        src={actualImgSrc}
        alt="load"
        style={imgStyle}
        className={styles.animation}
      />
    </div>
  );
};
