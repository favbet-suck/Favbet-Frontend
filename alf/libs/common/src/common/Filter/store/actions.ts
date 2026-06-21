import { lensProp, mergeLeft, over } from 'ramda';
import type { BaseStore } from '@namespace/helpers-store';
import { DATE_RANGE_FILTER_VALUE } from '../../../constants';
import { countChanges, hasChanges, wasDateChanged } from '../utils';
import type { FilterData, FiltersState } from './types';

export const actionsCreator = ({ setState }: BaseStore<FiltersState>) => ({
  CHANGE_FILTER: (data: FilterData) =>
    setState(over(lensProp('currentFilterData'), mergeLeft(data))),

  APPLY_FILTER: () =>
    setState(({ currentFilterData }) => ({
      appliedFilterData: currentFilterData
    })),

  // note: I could take these params from store but the hook is dependent on them so it's more clear to leave as is
  COUNT_CHANGES: (
    currentFilterData: FilterData,
    initialFilterData: FilterData,
    appliedFilterData: FilterData,
    forceHasChanges?: boolean
  ) => {
    const baseHasChanges =
      forceHasChanges || hasChanges(currentFilterData, appliedFilterData);

    let isChangedSinceApplied = baseHasChanges;

    const isDateRange =
      currentFilterData?.dateOptionId === DATE_RANGE_FILTER_VALUE;

    if (isDateRange && !isChangedSinceApplied) {
      if (
        wasDateChanged(
          currentFilterData.startDate,
          appliedFilterData.startDate
        ) ||
        wasDateChanged(currentFilterData.endDate, appliedFilterData.endDate)
      ) {
        isChangedSinceApplied = true;
      }
    }

    return setState({
      changesCountFromInitial: countChanges(
        currentFilterData,
        initialFilterData
      ),
      isChangedSinceApplied
    });
  }
});
