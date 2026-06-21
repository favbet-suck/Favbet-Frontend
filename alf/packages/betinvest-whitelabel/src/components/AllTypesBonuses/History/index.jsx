import { AllTypesBonusesHistoryList as AllTypesBonusesHistoryListCore } from '@namespace/bonuses';
import { EmptyBonusList } from '../../../libs/bonuses/components/EmptyBonusList';
import { Skeleton } from '../common/Skeleton';

import styles from './index.module.css';

export const AllTypesBonusesHistoryList = () => {
  return (
    <AllTypesBonusesHistoryListCore
      className={styles.allTypesBonusesList}
      contentClassName={styles.allTypesBonusesListContent}
      CustomSkeleton={Skeleton}
      CustomEmptyState={() => <EmptyBonusList isHistory={true} />}
      buttonsConfig={{
        showMoreButton: {
          size: 'l',
          actionType: 'color3',
          intent: 'quaternary'
        }
      }}
    />
  );
};
