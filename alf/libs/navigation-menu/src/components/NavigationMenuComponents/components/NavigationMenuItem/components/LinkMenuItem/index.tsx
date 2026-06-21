import { forwardRef } from 'react';
import {
  type LinkNavigationMenuItem,
  type MenuItemClassNames
} from '../../../../../../types';
import { AuthorizedLink } from './components/AuthorizedLink';
import { CommonLink } from './components/CommonLink';

export const LinkMenuItem = forwardRef<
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
  const { isAuthorizationRequired } = item;

  return isAuthorizationRequired ? (
    <AuthorizedLink
      item={item}
      ref={ref}
      classNames={classNames}
      onClick={onClick}
      isMenuCollapsed={isMenuCollapsed}
    />
  ) : (
    <CommonLink
      item={item}
      ref={ref}
      classNames={classNames}
      onClick={onClick}
      isMenuCollapsed={isMenuCollapsed}
    />
  );
});
