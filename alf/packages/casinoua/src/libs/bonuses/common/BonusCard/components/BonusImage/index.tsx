import { FC, useState } from 'react';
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
  const { accentImageUrl: imageUrl } = useBonusImageUrl(bonus, oldImageUrl);

  const [isError, setIsError] = useState(false);
  const getImg = useGetImage();
  const placeholderImageSrc = `/images/bonuses/${getImg(
    'bonusPlaceholder',
    'bonusPlaceholderDark'
  )}.svg`;

  return (
    <img
      src={isError ? placeholderImageSrc : imageUrl}
      onError={() => setIsError(true)}
      alt="bonusImage"
      className={clsx([styles.image, styles[`image_${status}`]])}
    />
  );
};
