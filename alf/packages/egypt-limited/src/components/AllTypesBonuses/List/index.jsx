import { AllTypesBonusesList as AllTypesBonusesListCore } from '@namespace/bonuses';
import { EmptyBonusList } from '../../../libs/bonuses/components/EmptyBonusList';
import { Skeleton } from '../common/Skeleton';

import styles from './index.module.css';

export const AllTypesBonusesList = () => {
  return (
    <AllTypesBonusesListCore
      className={styles.allTypesBonusesList}
      contentClassName={styles.allTypesBonusesListContent}
      CustomEmptyState={EmptyBonusList}
      isCustomEmptyStateHistoryButton={true}
      CustomSkeleton={Skeleton}
      buttonsConfig={{
        showMoreButton: {
          size: 'l',
          actionType: 'color3',
          intent: 'quaternary'
        },
        bonusHistoryButton: {
          size: 'l',
          actionType: 'color2',
          intent: 'primary'
        }
      }}
    />
  );
};
