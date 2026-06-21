import { useState } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { BONUS_STATUSES } from '@namespace/bonuses';
import { useGetImage } from '@namespace/themes';

import styles from '../../index.module.css';

export const BonusImage = ({ imageUrl, status }) => {
  const [isError, setIsError] = useState(false);
  const getImg = useGetImage();
  const placeholderImageSrc = `/images/bonuses/${getImg(
    'bonusPlaceholder',
    'bonusPlaceholderDark'
  )}.svg`;

  const isBonusHistory = [
    BONUS_STATUSES.EXPIRED,
    BONUS_STATUSES.CANCELED,
    BONUS_STATUSES.COMPLETED_BS,
    BONUS_STATUSES.COMPLETED
  ].includes(status);

  const actualImageUrl = isBonusHistory
    ? imageUrl.replace('.png', 'History.png')
    : imageUrl;

  return (
    <>
      <img
        src={isError ? placeholderImageSrc : actualImageUrl}
        onError={() => setIsError(true)}
        alt="bonusImage"
        className={clsx([styles.image, styles[`image_${status}`]])}
      />
      <Box className={styles.shadow} />
    </>
  );
};
