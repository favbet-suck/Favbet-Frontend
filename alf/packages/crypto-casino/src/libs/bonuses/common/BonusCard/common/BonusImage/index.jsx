import clsx from 'clsx';
import { BONUS_STATUSES } from '@namespace/bonuses';

import styles from '../../index.module.css';

export const BonusImage = ({ imageUrl, status }) => {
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
    <img
      src={actualImageUrl}
      alt="bonusImage"
      className={clsx([styles.detailsImage, styles[`image_${status}`]])}
    />
  );
};
