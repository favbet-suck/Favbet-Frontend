import clsx from 'clsx';
import { useDeviceStore } from '@namespace/device';
import { LoadIcon } from '@namespace/lite-mode';

import styles from './index.module.css';

export const TopLiveEventsSkelet = ({ showLoadIcon, handleLoadIconClick }) => {
  const { isDesktop } = useDeviceStore();
  const items = isDesktop ? 3 : 5;
  const loadIconIndex = isDesktop ? 1 : 0;

  return Array(items)
    .fill(1)
    .map((_, i) => (
      <div
        key={/* eslint-disable-line react/no-array-index-key */ i}
        className={clsx(
          styles.skelet,
          styles.skeletImg,
          isDesktop ? styles.skeletDesktop : styles.skeletMobile
        )}
      >
        {showLoadIcon && i === loadIconIndex && (
          <LoadIcon handleClick={handleLoadIconClick} />
        )}
      </div>
    ));
};
