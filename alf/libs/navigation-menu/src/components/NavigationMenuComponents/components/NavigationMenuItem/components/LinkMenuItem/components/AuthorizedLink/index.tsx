import { forwardRef, useCallback, useMemo } from 'react';
import { useGeneralRoutes } from '@namespace/cms';
import { REDIRECT_PARAM } from '@namespace/common';
import { useDynamicAuthRouterReplacer } from '@namespace/router';
import { useUserInfoLoaded } from '@namespace/user/src/store';
import {
  type LinkNavigationMenuItem,
  type MenuItemClassNames
} from '../../../../../../../../types';
import { CommonLink } from '../CommonLink';

export const AuthorizedLink = forwardRef<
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
  const { link } = item;
  const { isLoggedIn, userInfoLoaded } = useUserInfoLoaded();
  const { login } = useGeneralRoutes();
  const adjustDynamicAuthRoute = useDynamicAuthRouterReplacer();

  const formattedLink = useMemo(() => {
    if (userInfoLoaded && isLoggedIn) {
      return link;
    }

    const authRoute = adjustDynamicAuthRoute(login);

    return `${authRoute}?${REDIRECT_PARAM}${link}`;
  }, [adjustDynamicAuthRoute, link, login, isLoggedIn, userInfoLoaded]);

  const onLinkClickHandler = useCallback(
    (_item: LinkNavigationMenuItem, e: React.MouseEvent<HTMLElement>) => {
      onClick?.(item, e);
    },
    [onClick, item]
  );

  return (
    <CommonLink
      item={{ ...item, link: formattedLink }}
      ref={ref}
      classNames={classNames}
      onClick={onLinkClickHandler}
      isMenuCollapsed={isMenuCollapsed}
    />
  );
});
