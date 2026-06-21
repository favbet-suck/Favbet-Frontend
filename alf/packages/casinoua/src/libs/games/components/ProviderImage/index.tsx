import { useCallback, useState } from 'react';
import { AText, Box, LazyLoadImage } from '@alf/uikit';
import { useGetImage } from '@namespace/themes';

import styles from './index.module.css';

type ProviderImageProps = {
  label: string;
  providerLogo: string;
  providerColoredLogo: string;
  classNames?: {
    providerLogoClassName?: string;
    labelClassName?: string;
  };
};

const ProviderImage = ({
  label,
  providerLogo,
  providerColoredLogo,
  classNames = {}
}: ProviderImageProps) => {
  const [isText, setIsText] = useState(false);
  const { providerLogoClassName = '', labelClassName = '' } = classNames;

  const getImg = useGetImage();

  const actualProviderImgUrl = getImg(providerColoredLogo, providerLogo);

  const onLoadError = useCallback(
    (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
      e.currentTarget.onerror = null;
      setIsText(true);
    },
    [setIsText, isText]
  );

  const handleLoad = useCallback(
    (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
      const width = e.currentTarget.naturalWidth;
      const height = e.currentTarget.naturalHeight;
      if (width < 10 && height < 10) {
        setIsText(true);
      }
    },
    [setIsText]
  );

  return (
    <Box justify="center" align="center">
      {isText ? (
        <AText
          className={`${styles.label} ${labelClassName}`}
          align="center"
          breed="BU"
        >
          {label}
        </AText>
      ) : (
        <>
          <LazyLoadImage
            alt={`color-${label}`}
            src={actualProviderImgUrl}
            onError={onLoadError}
            onLoad={handleLoad}
            className={`${styles.providerLogo} ${providerLogoClassName}`}
          />
        </>
      )}
    </Box>
  );
};

export default ProviderImage;
