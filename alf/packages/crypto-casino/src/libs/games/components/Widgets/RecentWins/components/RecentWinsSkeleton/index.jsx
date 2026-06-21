import { times } from 'lodash-es';

import styles from './index.module.css';

export const RecentWinsSkeleton = ({ rowsAmount }) => {
  return (
    <div className={styles.skeletBlockWrapper}>
      {times(rowsAmount, () => (
        <div className={styles.skeletBlock} />
      ))}
    </div>
  );
};
