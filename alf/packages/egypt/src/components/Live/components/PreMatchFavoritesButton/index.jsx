import { PreMatchFavoritesButton as BasePreMatchFavoritesButton } from '@namespace/sports';

import styles from './index.module.css';

const PreMatchFavoritesButton = () => {
  return (
    <BasePreMatchFavoritesButton
      classNames={{
        markedClassName: styles.marked,
        buttonClassName: styles.button,
        buttonWrapperClassName: styles.buttonWrapper
      }}
    />
  );
};

export default PreMatchFavoritesButton;
