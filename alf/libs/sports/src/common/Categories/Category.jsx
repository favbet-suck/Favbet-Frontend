import { scrollTo } from '@namespace/helpers';
import { useCategory } from '../../store';
import { MenuItem } from '../MenuItem';

const onClick = () => scrollTo();

export const Category = ({
  serviceId,
  categoryId,
  isActive,
  basePath,
  withIcon,
  isPinned,
  className
}) => {
  const { categoryName, countryId, eventCount } = useCategory(
    categoryId,
    serviceId
  );

  return (
    <MenuItem
      key={categoryId}
      to={`${basePath}/${categoryId}`}
      categoryId={categoryId}
      className={className}
      withCounter={true}
      name={categoryName}
      countryId={countryId}
      onClick={onClick}
      count={eventCount}
      isActive={isActive}
      withIcon={withIcon}
      withPinIcon={true}
      isPinned={isPinned}
      dataAttr={{ 'data-role': `category-id-${categoryId}` }}
    />
  );
};
