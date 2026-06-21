import { useOtherSettings } from '@namespace/cms';
import { Filter } from '@namespace/common';
import {
  ALL_HISTORY_STATUSES,
  ALL_LIST_STATUSES,
  BET_INSURANCE_BONUS,
  BONUSES_HISTORY_STATUSES_OPTIONS,
  BONUSES_LIST_STATUSES_OPTIONS,
  BONUSES_LIST_TYPES_DEFAULT_OPTIONS,
  FREE_SPIN_BONUS,
  FUNDS_BONUS
} from './constants';

import styles from './index.module.css';

export const BonusesFilter = ({
  onFilterSet,
  isHistoryFilter = false
}: {
  onFilterSet: (args: {
    bonusTypes: string[];
    bonusStatuses: string[];
    isDefault?: boolean;
  }) => void;
  isHistoryFilter?: boolean;
}) => {
  const { bonusListTypesFilterOptions } = useOtherSettings();

  const onSet = ({
    bonusType,
    bonusStatus
  }: {
    bonusType: string;
    bonusStatus: string;
  }) => {
    if (!bonusStatus || !bonusType) {
      return;
    }

    let bonusStatuses = [bonusStatus];

    if (bonusStatus === 'all') {
      if (isHistoryFilter) {
        bonusStatuses = ALL_HISTORY_STATUSES;
      } else {
        bonusStatuses = ALL_LIST_STATUSES;
      }
    }

    const bonusTypes =
      bonusType === 'all'
        ? [FUNDS_BONUS, FREE_SPIN_BONUS, BET_INSURANCE_BONUS]
        : [bonusType];

    onFilterSet({
      bonusTypes,
      bonusStatuses,
      isDefault: bonusType === 'all' && bonusStatus === 'all'
    });
  };

  return (
    <Filter
      onSet={onSet}
      filterConfig={[
        {
          label: 'web.personaloffice.bonuses.filter.type',
          key: 'bonusType',
          options:
            bonusListTypesFilterOptions || BONUSES_LIST_TYPES_DEFAULT_OPTIONS
        },
        {
          label: 'web.personaloffice.bonuses.filter.status',
          key: 'bonusStatus',
          options: isHistoryFilter
            ? BONUSES_HISTORY_STATUSES_OPTIONS
            : BONUSES_LIST_STATUSES_OPTIONS
        }
      ]}
      classNames={{
        filterButtonClassName: styles.mobileFilterButton
      }}
    />
  );
};
