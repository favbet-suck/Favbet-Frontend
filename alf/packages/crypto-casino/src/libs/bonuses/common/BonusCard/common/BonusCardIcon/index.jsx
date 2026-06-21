import { useState } from 'react';
import { Box } from '@alf/uikit';
import { BONUS_STATUSES, useBonusImageUrl } from '@namespace/bonuses';

import styles from '../../index.module.css';

const getHistoryImageUrl = (url) => {
  if (url.endsWith('.webp')) {
    return url.replace('.webp', 'History.webp');
  }

  if (url.endsWith('.png')) {
    return url.replace('.png', 'History.png');
  }

  return url;
};

export const BonusCardIcon = ({ bonus, oldImageUrl, status }) => {
  const { accentImageUrl: imageUrl } = useBonusImageUrl(bonus, oldImageUrl);

  const [isError, setIsError] = useState(false);

  const isBonusExpired = [
    BONUS_STATUSES.EXPIRED,
    BONUS_STATUSES.CANCELED
  ].includes(status);

  const actualImageUrl = isBonusExpired
    ? getHistoryImageUrl(imageUrl)
    : imageUrl;

  const actualOldImageUrl = isBonusExpired
    ? getHistoryImageUrl(oldImageUrl)
    : oldImageUrl;

  return (
    <Box className={styles.imageWrapper}>
      <img
        onError={() => setIsError(true)}
        src={isError ? actualOldImageUrl : actualImageUrl}
        alt="bonus icon"
        className={styles.image}
      />
    </Box>
  );
};
