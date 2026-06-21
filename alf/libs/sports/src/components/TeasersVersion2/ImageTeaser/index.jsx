import { forwardRef, useState } from 'react';
import { LazyLoadImage } from '@alf/uikit';
import { getSlideImage } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { CachedImage } from '@namespace/lite-mode';
import { useGetImage } from '@namespace/themes';

import styles from './index.module.css';

const ImageTeaser = forwardRef(
  ({ slide = {}, className = '', handleClickOnMove, currency, gap }, ref) => {
    const { url } = slide;
    const { language } = useI18n();
    const [isLoaded, setIsLoaded] = useState(false);
    const getImg = useGetImage();

    return (
      <LocalizedLink
        to={url}
        ref={ref}
        onClick={handleClickOnMove}
        className={className}
        style={gap && { marginRight: gap }}
      >
        <CachedImage
          Component={LazyLoadImage}
          alt="Teaser image"
          data-role="image-teaser-image"
          src={getSlideImage(slide, language, currency, getImg)}
          className={`${isLoaded ? styles.show : styles.hide}`}
          onLoad={() => setIsLoaded(true)}
        />
        <div
          className={`${!isLoaded ? styles.show : styles.hide} ${
            styles.skelet
          }`}
        />
      </LocalizedLink>
    );
  }
);

export default ImageTeaser;
