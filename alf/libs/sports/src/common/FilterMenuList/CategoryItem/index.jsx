import { memo, useCallback } from 'react';
import { scrollTo } from '@namespace/helpers';
import { useCategory } from '../../../store';
import { MenuItem } from '../../MenuItem';

export const CategoryItem = memo((props) => {
  const {
    serviceId,
    categoryId = null,
    onToggle,
    onExpandClick,
    isActive,
    expandable,
    isExpanded,
    basePath
  } = props;

  const path = `${basePath}/${categoryId}`;

  const { categoryName, countryId, eventCount } = useCategory(
    categoryId,
    serviceId
  );

  const onClick = useCallback(() => {
    if (!isActive) {
      scrollTo();
    }

    onToggle?.(categoryId);
  }, [categoryId, isActive, onToggle]);

  const toggleMenu = useCallback(() => {
    onExpandClick?.(categoryId);
  }, [categoryId, onExpandClick]);

  return (
    <MenuItem
      name={categoryName}
      to={path}
      count={eventCount}
      countryId={countryId}
      onClick={onClick}
      toggleMenu={toggleMenu}
      isActive={isActive}
      expandable={expandable}
      isExpanded={isExpanded}
      withCounter={!isActive || !expandable}
      withExpandIcon={isActive && expandable}
      dataAttr={{ 'data-role': `category-id-${categoryId}` }}
    />
  );
});

CategoryItem.displayName = 'CategoryItem';
