import { forwardRef } from 'react';
import { isEmpty } from 'ramda';
import { LocalizedLink } from '@namespace/i18n';
import { useMatchPath } from '@namespace/router';
import { MenuItem } from '../../../../../../../../common/MenuItem';
import {
  type LinkNavigationMenuItem,
  type MenuItemClassNames
} from '../../../../../../../../types';

export const CommonLink = forwardRef<
  HTMLAnchorElement,
  {
    item: LinkNavigationMenuItem;
    classNames?: MenuItemClassNames;
    onClick?: (
      item: LinkNavigationMenuItem,
      e: React.MouseEvent<HTMLElement>
    ) => void;
    isMenuCollapsed?: boolean;
  }
>(({ item, classNames, onClick, isMenuCollapsed }, ref) => {
  const { link, highlightOnPages = [] } = item;

  const matchResult = useMatchPath([link, ...highlightOnPages], {
    isReturnFullMatch: true
  });

  return (
    <LocalizedLink to={link} ref={ref}>
      <MenuItem
        item={{
          ...item,
          isActive: item.isActive ?? !isEmpty(matchResult)
        }}
        classNames={classNames}
        onClick={onClick}
        isMenuCollapsed={isMenuCollapsed}
      />
    </LocalizedLink>
  );
});
