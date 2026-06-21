import { useMemo } from 'react';
import { useGetPathParams } from '../../hooks/useGetPathParams';
import { useCategory, useSportsbookStore } from '../../store';
import { getHeadGroupsList } from '../../utils';
import HeadGroups from '../HeadGroups';
import { Sorter } from './Sorter';

const EventsLineHeadGroups = ({
  serviceId,
  sport,
  activeHeadGroups = [],
  isHeadGroupsSortingEnabled = false,
  setActiveHeadGroups,
  isDisplayHeadMarkets = true,
  className = ''
}) => {
  const { sportSlug, categoryId } = useGetPathParams();
  const headGroups = useSportsbookStore('headGroups');
  const { categoryName } = useCategory(categoryId, serviceId);

  const { sportId } = sport || {};
  const selectedGroups = useMemo(
    () => getHeadGroupsList(headGroups, sportId),
    [headGroups, sportId]
  );

  const classNames = useMemo(
    () => ({
      containerClassName: className
    }),
    [className]
  );

  const sorter = useMemo(
    () => (
      <Sorter
        categoryName={categoryName}
        sportName={sportSlug}
        activeHeadGroups={activeHeadGroups}
        selectedGroups={selectedGroups}
        onSelect={setActiveHeadGroups}
      />
    ),
    [
      categoryName,
      sportSlug,
      activeHeadGroups,
      selectedGroups,
      setActiveHeadGroups
    ]
  );

  return (
    isHeadGroupsSortingEnabled &&
    isDisplayHeadMarkets &&
    selectedGroups.length > 0 && (
      <HeadGroups classNames={classNames} items={sorter} />
    )
  );
};

export default EventsLineHeadGroups;
