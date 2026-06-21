import React, { ReactEventHandler, useCallback, useState } from 'react';
import { AText, Box, LazyLoadImage } from '@alf/uikit';
import { useGetImage } from '@namespace/themes';
import { IProviderImageProps } from './types';

import styles from './index.module.css';

const ProviderImage: React.FC<IProviderImageProps> = ({
  providerName,
  providerLogo,
  providerColoredLogo,
  classNames = {},
  visibleByDefault
}) => {
  const [isText, setIsText] = useState(false);
  const { providerLogoClassName = '', labelClassName = '' } = classNames;

  const getImg = useGetImage();

  const actualProviderImgUrl = getImg(providerColoredLogo, providerLogo);

  const onLoadError = useCallback<ReactEventHandler<HTMLImageElement>>(
    (e) => {
      e.currentTarget.onerror = null;
      setIsText(true);
    },
    [setIsText, isText]
  );

  const handleLoad = useCallback<ReactEventHandler<HTMLImageElement>>(
    (e) => {
      const img = e.currentTarget;
      const width = img.naturalWidth;
      const height = img.naturalHeight;
      if (width < 10 && height < 10) {
        setIsText(true);
      }
    },
    [setIsText]
  );

  return (
    <Box justify="center" align="center" data-role="provider-logo-wrapper">
      {isText ? (
        <AText
          className={`${styles.label} ${labelClassName}`}
          align="center"
          breed="BU"
          data-role="provider-name"
        >
          {providerName}
        </AText>
      ) : (
        <>
          <LazyLoadImage
            alt={`color-${providerName}`}
            src={actualProviderImgUrl}
            onError={onLoadError}
            onLoad={handleLoad}
            className={`${styles.providerLogo} ${providerLogoClassName}`}
            visibleByDefault={visibleByDefault}
            data-role="provider-image"
          />
        </>
      )}
    </Box>
  );
};

export default ProviderImage;
