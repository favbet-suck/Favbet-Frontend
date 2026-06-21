import { useEffect, useState } from 'react';

const getWasFilterChanged = (
  initialSelectedArr: string[],
  newSelectedArr: string[]
) => {
  if (initialSelectedArr.length !== newSelectedArr.length) {
    return true;
  }

  return newSelectedArr.some((value) => !initialSelectedArr.includes(value));
};

export const useLocalSearchFilter = (
  mainFilterSelectedFilterItems: string[]
) => {
  const [filter, setFilter] = useState(mainFilterSelectedFilterItems || []);

  const onFilterItemClick = (filterItem: string) =>
    setFilter((prevFilterItems) => {
      if (prevFilterItems.includes(filterItem)) {
        return prevFilterItems.filter(
          (prevFilterItem) => prevFilterItem !== filterItem
        );
      }
      return [...prevFilterItems, filterItem];
    });

  const onReset = () => setFilter(mainFilterSelectedFilterItems || []);

  useEffect(() => {
    setFilter(mainFilterSelectedFilterItems || []);
  }, [mainFilterSelectedFilterItems]);

  return {
    filter,
    onFilterItemClick,
    onReset,
    wasFilterChanged: getWasFilterChanged(mainFilterSelectedFilterItems, filter)
  };
};
