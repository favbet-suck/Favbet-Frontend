import clsx from 'clsx';
import { LoadIcon } from '@namespace/lite-mode';

import styles from './index.module.css';

const SkeletItem = ({ className }) => (
  <div className={clsx(styles.skelet, styles.skeletBlock, className)} />
);

export const Skelet = ({ showLoadIcon, handleLoadIconClick }) => {
  return (
    <>
      <SkeletItem />
      <SkeletItem />
      <SkeletItem />
      <SkeletItem />
      <SkeletItem />
      <SkeletItem />
      <SkeletItem className={styles.onlyMobile} />
      <SkeletItem className={styles.onlyMobile} />
      {showLoadIcon && <LoadIcon handleClick={handleLoadIconClick} />}
    </>
  );
};
