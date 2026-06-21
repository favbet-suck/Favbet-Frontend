import { FC, useMemo, useState } from 'react';
import clsx from 'clsx';
import {
  DoubleNormalizedBsBonusType,
  NormalizedCrmFreeSpinBonusType,
  NormalizedCrmFundsBonusType,
  NormalizedCrmRiskFreeBonusType,
  NormalizedJackpotBonusType,
  useBonusImageUrl
} from '@namespace/bonuses';
import { useGetImage } from '@namespace/themes';

import styles from '../../index.module.css';

type BonusImageType = {
  bonus:
    | NormalizedCrmFundsBonusType
    | NormalizedCrmFreeSpinBonusType
    | NormalizedCrmRiskFreeBonusType
    | DoubleNormalizedBsBonusType
    | NormalizedJackpotBonusType;
  oldImageUrl: string;
  status: string;
};

export const BonusImage: FC<BonusImageType> = ({
  bonus,
  oldImageUrl,
  status
}) => {
  const { accentImageUrl, defaultImageUrl } = useBonusImageUrl(
    bonus,
    oldImageUrl
  );
  const getImg = useGetImage();
  const [isPrimaryError, setIsPrimaryError] = useState(false);
  const [isDefaultError, setIsDefaultError] = useState(false);

  const placeholderImageSrc = `/images/bonuses/${getImg(
    'bonusPlaceholder',
    'bonusPlaceholderDark'
  )}.svg`;

  const currentImageUrl = useMemo(() => {
    if (isDefaultError) {
      return placeholderImageSrc;
    }

    if (isPrimaryError) {
      return defaultImageUrl || placeholderImageSrc;
    }

    return accentImageUrl || defaultImageUrl || placeholderImageSrc;
  }, [
    isPrimaryError,
    isDefaultError,
    accentImageUrl,
    defaultImageUrl,
    placeholderImageSrc
  ]);

  const handleError = () => {
    if (!isPrimaryError) {
      setIsPrimaryError(true);
      return;
    }
    setIsDefaultError(true);
  };

  return (
    <img
      src={currentImageUrl}
      onError={handleError}
      alt="bonusImage"
      className={clsx([styles.image, styles[`image_${status}`]])}
    />
  );
};
