import { LiveFavoritesButton as BaseLiveFavoritesButton } from '@namespace/sports';

import styles from './index.module.css';

export const LiveFavoritesButton = () => {
  return (
    <BaseLiveFavoritesButton
      classNames={{
        buttonClassName: styles.button
      }}
    />
  );
};
