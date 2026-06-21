import { useCallback, useState } from 'react';
import { AText, Box, LazyLoadImage } from '@alf/uikit';
import { CachedImage } from '@namespace/lite-mode';
import { useGetImage } from '@namespace/themes';

import styles from './index.module.css';

const LabelPlaceholder = ({ label, labelClassName }) => {
  return (
    <AText
      className={`${styles.label} ${labelClassName}`}
      align="center"
      breed="BU"
    >
      {label}
    </AText>
  );
};

const ProviderImage = ({
  label,
  providerLogo,
  providerName,
  providerColoredLogo,
  classNames = {}
}) => {
  const [isText, setIsText] = useState(false);
  const { providerLogoClassName = '', labelClassName = '' } = classNames;

  const getImg = useGetImage();

  const actualProviderImgUrl = getImg(providerColoredLogo, providerLogo);

  const onLoadError = useCallback(
    (e) => {
      e.target.onerror = null;
      setIsText(true);
    },
    [setIsText]
  );

  const handleLoad = useCallback(
    (e) => {
      const width = e?.target.naturalWidth;
      const height = e?.target.naturalHeight;
      if (width < 10 && height < 10) {
        setIsText(true);
      }
    },
    [setIsText]
  );

  return (
    <Box justify="center" align="center">
      {isText ? (
        <LabelPlaceholder
          label={providerName}
          labelClassName={labelClassName}
        />
      ) : (
        <CachedImage
          showLoadIcon={false}
          Component={LazyLoadImage}
          FallbackComponent={
            <LabelPlaceholder
              label={providerName}
              labelClassName={labelClassName}
            />
          }
          alt={label}
          src={actualProviderImgUrl}
          onError={onLoadError}
          onLoad={handleLoad}
          className={`${styles.providerLogo} ${providerLogoClassName}`}
        />
      )}
    </Box>
  );
};

export default ProviderImage;
